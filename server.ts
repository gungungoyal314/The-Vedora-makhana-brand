import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Authoritative server-side catalog pricing (INR) to prevent client-side price tampering
const CATALOG_PRICES_INR: Record<string, { name: string; weightLabel: string; mrpInr: number; offerPriceInr: number }> = {
  'peri-peri': { name: 'Peri Peri Makhana', weightLabel: '80g Jar', mrpInr: 300, offerPriceInr: 270 },
  'pink-salt-pepper': { name: 'Pink Salt & Pepper Makhana', weightLabel: '80g Jar', mrpInr: 300, offerPriceInr: 270 },
  'butter-cheese': { name: 'Butter Cheese Makhana', weightLabel: '80g Jar', mrpInr: 300, offerPriceInr: 270 },
  'pudina': { name: 'Pudina Makhana', weightLabel: '80g Jar', mrpInr: 300, offerPriceInr: 270 },
  'barbecue': { name: 'Barbecue Makhana', weightLabel: '80g Jar', mrpInr: 300, offerPriceInr: 270 },
  'cream-onion': { name: 'Cream & Onion Makhana', weightLabel: '80g Jar', mrpInr: 300, offerPriceInr: 270 },
  'duo-spiced-heat': { name: 'Duo Pack: Peri Peri & Barbecue', weightLabel: '2 x 80g Jars', mrpInr: 600, offerPriceInr: 500 },
  'duo-classic-crunch': { name: 'Duo Pack: Pink Salt & Cream & Onion', weightLabel: '2 x 80g Jars', mrpInr: 600, offerPriceInr: 500 },
  'duo-mint-cheese': { name: 'Duo Pack: Pudina & Butter Cheese', weightLabel: '2 x 80g Jars', mrpInr: 600, offerPriceInr: 500 },
  'tasting-quad-combo': { name: 'Signature 4-Flavour Tasting Box', weightLabel: '4 x 80g Jars', mrpInr: 1200, offerPriceInr: 999 },
  'royal-six-combo': { name: 'The Vedora Grand 6-Flavour Collection', weightLabel: '6 x 80g Jars', mrpInr: 1800, offerPriceInr: 1499 },
};

interface OrderLineItemInput {
  id: string;
  qty: number;
}

interface VerifiedOrderRecord {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  city: string;
  state: string;
  pincode: string;
  itemsSummary: string[];
  totalUnits: number;
  subtotalMrpInr: number;
  subtotalOfferInr: number;
  savingsInr: number;
  shippingInr: number;
  grandTotalInr: number;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  paymentStatus: 'paid' | 'cod_pending';
  paymentRef: string;
  orderStatus: 'confirmed' | 'roasting_packing' | 'shipped' | 'delivered';
  createdAtIso: string;
}

const sessionOrdersByNumber = new Map<string, VerifiedOrderRecord>();
const pendingGatewayOrders = new Map<string, {
  gatewayOrderId: string;
  amountPaise: number;
  pricing: {
    itemsSummary: string[];
    totalUnits: number;
    subtotalMrpInr: number;
    subtotalOfferInr: number;
    savingsInr: number;
    shippingInr: number;
    grandTotalInr: number;
  };
}>();

function computeAuthoritativePricing(items: OrderLineItemInput[]) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
    throw new Error('Order must include between 1 and 20 line items.');
  }

  let totalUnits = 0;
  let subtotalMrpInr = 0;
  let subtotalOfferInr = 0;
  const itemsSummary: string[] = [];

  for (const item of items) {
    const product = CATALOG_PRICES_INR[item.id];
    const qty = Math.floor(Number(item.qty));
    if (!product || !Number.isFinite(qty) || qty < 1 || qty > 50) {
      throw new Error(`Invalid product or quantity for item: ${String(item.id)}`);
    }
    totalUnits += qty;
    subtotalMrpInr += product.mrpInr * qty;
    subtotalOfferInr += product.offerPriceInr * qty;
    itemsSummary.push(`${product.name} (${product.weightLabel}) x ${qty} — ₹${product.offerPriceInr * qty}`);
  }

  const savingsInr = subtotalMrpInr - subtotalOfferInr;
  // Free shipping across India on orders ₹499 and above (2+ single jars or any combo)
  const shippingInr = subtotalOfferInr >= 499 ? 0 : 49;
  const grandTotalInr = subtotalOfferInr + shippingInr;

  return {
    itemsSummary,
    totalUnits,
    subtotalMrpInr,
    subtotalOfferInr,
    savingsInr,
    shippingInr,
    grandTotalInr,
  };
}

function generateOrderNumber(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `VED-${digits}`;
}

async function createAppServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Health & gateway capability check
  app.get('/api/payments/config', (_req: Request, res: Response) => {
    const hasRazorpay = Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
    res.json({
      gatewayMode: hasRazorpay ? 'razorpay' : 'vedora_gateway',
      razorpayKeyId: hasRazorpay ? process.env.RAZORPAY_KEY_ID : null,
      currency: 'INR',
      freeShippingThresholdInr: 499,
      shippingFeeInr: 49,
    });
  });

  // Create Payment Order (Live Razorpay if keys present, else Vedora Interactive Gateway Order)
  app.post('/api/payments/create-order', async (req: Request, res: Response) => {
    try {
      const { items } = req.body as { items?: OrderLineItemInput[] };
      const pricing = computeAuthoritativePricing(items || []);
      const amountPaise = pricing.grandTotalInr * 100;
      const receipt = `vedora_${Date.now()}`;

      const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
      const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

      if (razorpayKeyId && razorpayKeySecret) {
        const authToken = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString('base64');
        const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            Authorization: `Basic ${authToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount: amountPaise,
            currency: 'INR',
            receipt,
          }),
        });

        if (!rzpRes.ok) {
          const errText = await rzpRes.text();
          res.status(502).json({ error: `Payment gateway error: ${errText}` });
          return;
        }

        const rzpOrder = (await rzpRes.json()) as { id: string; amount: number; currency: string };
        pendingGatewayOrders.set(rzpOrder.id, {
          gatewayOrderId: rzpOrder.id,
          amountPaise: rzpOrder.amount,
          pricing,
        });

        res.json({
          mode: 'razorpay',
          keyId: razorpayKeyId,
          gatewayOrderId: rzpOrder.id,
          amountPaise: rzpOrder.amount,
          currency: rzpOrder.currency,
          pricing,
        });
        return;
      }

      const gatewayOrderId = `order_ved_${crypto.randomBytes(8).toString('hex')}`;
      pendingGatewayOrders.set(gatewayOrderId, {
        gatewayOrderId,
        amountPaise,
        pricing,
      });

      res.json({
        mode: 'vedora_gateway',
        keyId: null,
        gatewayOrderId,
        amountPaise,
        currency: 'INR',
        pricing,
      });
    } catch (error) {
      res.status(400).json({
        error: error instanceof Error ? error.message : 'Unable to create payment order.',
      });
    }
  });

  // Verify Payment / Finalize COD Order & Issue Receipt
  app.post('/api/payments/verify', (req: Request, res: Response) => {
    try {
      const {
        gatewayOrderId,
        razorpayPaymentId,
        razorpaySignature,
        paymentMethod,
        paymentDetail,
        customer,
        items,
      } = req.body as {
        gatewayOrderId?: string;
        razorpayPaymentId?: string;
        razorpaySignature?: string;
        paymentMethod?: 'upi' | 'card' | 'netbanking' | 'cod';
        paymentDetail?: string;
        customer?: {
          name?: string;
          phone?: string;
          email?: string;
          address?: string;
          city?: string;
          state?: string;
          pincode?: string;
        };
        items?: OrderLineItemInput[];
      };

      if (!customer) {
        res.status(400).json({ error: 'Customer shipping details are required.' });
        return;
      }

      const name = String(customer.name || '').trim();
      const phone = String(customer.phone || '').replace(/\D/g, '');
      const email = String(customer.email || '').trim();
      const address = String(customer.address || '').trim();
      const city = String(customer.city || '').trim();
      const state = String(customer.state || '').trim();
      const pincode = String(customer.pincode || '').replace(/\D/g, '');

      if (name.length < 2 || phone.length !== 10 || !email.includes('@') || address.length < 5 || city.length < 2 || state.length < 2 || pincode.length !== 6) {
        res.status(400).json({ error: 'Please provide valid delivery details (10-digit phone and 6-digit PIN code).' });
        return;
      }

      const method = paymentMethod || 'upi';
      if (!['upi', 'card', 'netbanking', 'cod'].includes(method)) {
        res.status(400).json({ error: 'Unsupported payment method.' });
        return;
      }

      const pricing = gatewayOrderId && pendingGatewayOrders.has(gatewayOrderId)
        ? pendingGatewayOrders.get(gatewayOrderId)!.pricing
        : computeAuthoritativePricing(items || []);

      let paymentStatus: 'paid' | 'cod_pending' = method === 'cod' ? 'cod_pending' : 'paid';
      let paymentRef = '';

      if (method === 'cod') {
        paymentRef = `COD-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      } else if (razorpaySignature && razorpayPaymentId && gatewayOrderId && process.env.RAZORPAY_KEY_SECRET) {
        const expectedSig = crypto
          .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
          .update(`${gatewayOrderId}|${razorpayPaymentId}`)
          .digest('hex');

        if (expectedSig !== razorpaySignature) {
          res.status(400).json({ error: 'Payment signature verification failed.' });
          return;
        }
        paymentRef = razorpayPaymentId;
        paymentStatus = 'paid';
      } else {
        if (!gatewayOrderId || !pendingGatewayOrders.has(gatewayOrderId)) {
          res.status(400).json({ error: 'Invalid or expired payment session. Please retry checkout.' });
          return;
        }
        const suffix = crypto.randomBytes(4).toString('hex').toUpperCase();
        const detailTag = paymentDetail ? ` (${String(paymentDetail).slice(0, 28)})` : '';
        paymentRef = `VEDPAY-${suffix}${detailTag}`;
        paymentStatus = 'paid';
      }

      if (gatewayOrderId) {
        pendingGatewayOrders.delete(gatewayOrderId);
      }

      const orderNumber = generateOrderNumber();
      const record: VerifiedOrderRecord = {
        orderNumber,
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        shippingAddress: address,
        city,
        state,
        pincode,
        itemsSummary: pricing.itemsSummary,
        totalUnits: pricing.totalUnits,
        subtotalMrpInr: pricing.subtotalMrpInr,
        subtotalOfferInr: pricing.subtotalOfferInr,
        savingsInr: pricing.savingsInr,
        shippingInr: pricing.shippingInr,
        grandTotalInr: pricing.grandTotalInr,
        paymentMethod: method,
        paymentStatus,
        paymentRef,
        orderStatus: 'confirmed',
        createdAtIso: new Date().toISOString(),
      };

      sessionOrdersByNumber.set(orderNumber.toUpperCase(), record);
      res.json({ verified: true, order: record });
    } catch (error) {
      res.status(400).json({
        error: error instanceof Error ? error.message : 'Unable to verify payment.',
      });
    }
  });

  // Guest Order Lookup (requires matching Order Number AND 10-digit Phone Number to protect PII)
  app.get('/api/orders/lookup', (req: Request, res: Response) => {
    const orderNumber = String(req.query.orderNumber || '').trim().toUpperCase();
    const phone = String(req.query.phone || '').replace(/\D/g, '');

    if (!/^VED-[0-9]{6}$/.test(orderNumber) || phone.length !== 10) {
      res.status(400).json({ error: 'Enter a valid Order ID (e.g., VED-123456) and 10-digit phone number.' });
      return;
    }

    const match = sessionOrdersByNumber.get(orderNumber);
    if (!match || match.customerPhone !== phone) {
      res.status(404).json({ error: 'No matching order found for those details.' });
      return;
    }

    res.json({ order: match });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`THE VEDORA server running on http://0.0.0.0:${PORT}`);
  });
}

createAppServer();
