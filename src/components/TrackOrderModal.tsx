import { User } from 'firebase/auth';
import { CheckCircle2, LogOut, Package, Search, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  cancelFirestoreOrder,
  fetchUserOrders,
  OrderRecord,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';

interface TrackOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  recentOrders: OrderRecord[];
}

export function TrackOrderModal({
  isOpen,
  onClose,
  user,
  recentOrders,
}: TrackOrderModalProps) {
  const [orderNumberInput, setOrderNumberInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [lookupResult, setLookupResult] = useState<OrderRecord | null>(null);
  const [lookupError, setLookupError] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);

  const [cloudOrders, setCloudOrders] = useState<OrderRecord[]>([]);
  const [cloudLoading, setCloudLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !user) {
      setCloudOrders([]);
      return;
    }
    setCloudLoading(true);
    fetchUserOrders(user.uid)
      .then((orders) => setCloudOrders(orders))
      .catch(() => setCloudOrders([]))
      .finally(() => setCloudLoading(false));
  }, [isOpen, user]);

  if (!isOpen) return null;

  async function handleLookup(e: FormEvent) {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);

    const normalizedOrder = orderNumberInput.trim().toUpperCase();
    const cleanPhone = phoneInput.replace(/\D/g, '');
    if (!/^VED-[0-9]{6}$/.test(normalizedOrder) || cleanPhone.length !== 10) {
      setLookupError('Enter a valid Order ID (e.g., VED-123456) and 10-digit phone number.');
      return;
    }

    const localMatch = recentOrders.find(
      (o) => o.orderNumber.toUpperCase() === normalizedOrder && o.customerPhone === cleanPhone,
    );
    if (localMatch) {
      setLookupResult(localMatch);
      return;
    }

    setLookupLoading(true);
    try {
      const res = await fetch(
        `/api/orders/lookup?orderNumber=${encodeURIComponent(normalizedOrder)}&phone=${encodeURIComponent(cleanPhone)}`,
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'No order found.');
      }
      setLookupResult(data.order as OrderRecord);
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : 'Unable to find order.');
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleCancelOrder(orderId: string) {
    await cancelFirestoreOrder(orderId);
    setCloudOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: 'cancelled' } : o)),
    );
  }

  const displayedOrders = cloudOrders.length > 0 ? cloudOrders : recentOrders;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1817]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Track Order and Account"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto vedora-silk-bg border border-[#C59B43]/40 rounded-2xl shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#C59B43]/25">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#1F1412]">
              Track Order & Account
            </h2>
            <p className="text-xs text-[#5E4E48] mt-1">
              Look up any guest order by ID and phone number, or view saved cloud orders.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close track order modal"
            className="w-10 h-10 rounded-full bg-[#FFFCF7] border border-[#C59B43]/35 flex items-center justify-center text-[#1F1412] hover:bg-[#F3EAD8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Account Strip */}
        <div className="mt-5 p-4 rounded-xl vedora-sandstone-bg border border-[#C59B43]/30 flex flex-wrap items-center justify-between gap-3">
          {user ? (
            <>
              <div className="text-xs text-[#1C1817]">
                <span className="block font-semibold">{user.displayName || 'Vedora Member'}</span>
                <span className="text-[#655B56]">{user.email}</span>
              </div>
              <button
                type="button"
                onClick={() => signOutUser()}
                className="px-3.5 py-2 text-xs font-medium bg-white border border-[#1C1817]/15 rounded-lg hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <span className="text-xs text-[#1C1817]">
                Sign in with Google to view orders synced across devices.
              </span>
              <button
                type="button"
                onClick={() => signInWithGoogle().catch(() => {})}
                className="px-4 py-2 text-xs font-semibold bg-[#6B0F1A] text-white rounded-lg hover:bg-[#520A13] transition-colors cursor-pointer"
              >
                Sign In with Google
              </button>
            </>
          )}
        </div>

        {/* Guest Order Lookup Form */}
        <form onSubmit={handleLookup} className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold text-[#1C1817]">Lookup Order Status</h3>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            <input
              type="text"
              value={orderNumberInput}
              onChange={(e) => setOrderNumberInput(e.target.value)}
              placeholder="Order ID (VED-123456)"
              className="sm:col-span-2 px-3 py-2.5 text-sm bg-white border border-[#1C1817]/15 rounded-lg uppercase focus:outline-none focus:border-[#6B0F1A]"
            />
            <input
              type="tel"
              maxLength={10}
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
              placeholder="10-digit Phone"
              className="sm:col-span-2 px-3 py-2.5 text-sm bg-white border border-[#1C1817]/15 rounded-lg tabular-nums focus:outline-none focus:border-[#6B0F1A]"
            />
            <button
              type="submit"
              disabled={lookupLoading}
              className="sm:col-span-1 px-4 py-2.5 bg-[#1C1817] text-white text-xs font-semibold rounded-lg hover:bg-[#332C2A] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              Track
            </button>
          </div>
          {lookupError && <p className="text-xs text-[#6B0F1A]">{lookupError}</p>}
        </form>

        {lookupResult && (
          <div className="mt-4 p-4 rounded-xl bg-white border border-[#1F512E]/25 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-[#1C1817] tabular-nums">
                Order #{lookupResult.orderNumber}
              </span>
              <span className="font-semibold text-[#1F512E] inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {lookupResult.orderStatus.replace('_', ' ')}
              </span>
            </div>
            <p className="text-[#655B56]">
              Delivering to {lookupResult.customerName}, {lookupResult.city} — {lookupResult.pincode}
            </p>
            <div className="pt-2 border-t border-[#1C1817]/10 space-y-1">
              {lookupResult.itemsSummary.map((line) => (
                <p key={line} className="text-[#1C1817] tabular-nums">{line}</p>
              ))}
            </div>
            <p className="font-semibold text-[#1C1817] tabular-nums pt-1">
              Total Paid / Payable: ₹{lookupResult.grandTotalInr} ({lookupResult.paymentMethod.toUpperCase()})
            </p>
          </div>
        )}

        {/* Recent / Cloud Orders */}
        <div className="mt-7 pt-6 border-t border-[#1C1817]/10">
          <h3 className="text-sm font-semibold text-[#1C1817] mb-3">
            {user ? 'Your Saved Orders' : 'Recent Orders on This Device'}
          </h3>

          {cloudLoading ? (
            <p className="text-xs text-[#655B56] py-4">Loading your orders...</p>
          ) : displayedOrders.length === 0 ? (
            <div className="p-6 rounded-xl bg-white border border-[#1C1817]/10 text-center">
              <Package className="w-7 h-7 text-[#655B56] mx-auto mb-2" />
              <p className="text-xs text-[#655B56]">
                No orders placed yet. Add any 80g jar to your bag to place your first order.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedOrders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="p-4 rounded-xl bg-white border border-[#1C1817]/10 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#1C1817] tabular-nums">
                      #{order.orderNumber}
                    </span>
                    <span className="font-medium text-[#6B0F1A] capitalize">
                      {order.orderStatus.replace('_', ' ')} · {order.paymentStatus === 'paid' ? 'Paid' : 'COD'}
                    </span>
                  </div>
                  <div className="text-[#655B56] space-y-0.5">
                    {order.itemsSummary.map((line) => (
                      <p key={line} className="tabular-nums">{line}</p>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#1C1817]/10 flex items-center justify-between">
                    <span className="font-semibold text-[#1C1817] tabular-nums">
                      ₹{order.grandTotalInr}
                    </span>
                    {user && order.id && order.orderStatus === 'confirmed' && (
                      <button
                        type="button"
                        onClick={() => handleCancelOrder(order.id!)}
                        className="text-xs font-medium text-[#6B0F1A] hover:underline cursor-pointer"
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
