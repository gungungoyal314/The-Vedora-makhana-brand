import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export function subscribeAuthState(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export interface ShippingProfileData {
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderRecord {
  id?: string;
  orderNumber: string;
  userId?: string;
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
  orderStatus: 'confirmed' | 'roasting_packing' | 'shipped' | 'delivered' | 'cancelled';
  createdAtIso: string;
}

export async function saveShippingProfile(
  uid: string,
  profile: ShippingProfileData,
): Promise<void> {
  const path = `users/${uid}/profile/shipping`;
  const cleanPhone = profile.phone.replace(/\D/g, '').slice(0, 10);
  const cleanPin = profile.pincode.replace(/\D/g, '').slice(0, 6);
  if (!/^[0-9]{10}$/.test(cleanPhone) || !/^[0-9]{6}$/.test(cleanPin)) {
    return;
  }

  try {
    await setDoc(doc(db, 'users', uid, 'profile', 'shipping'), {
      uid,
      fullName: profile.fullName.trim().slice(0, 100),
      phone: cleanPhone,
      email: profile.email.trim().slice(0, 120),
      addressLine: profile.addressLine.trim().slice(0, 240),
      city: profile.city.trim().slice(0, 80),
      state: profile.state.trim().slice(0, 80),
      pincode: cleanPin,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadShippingProfile(
  uid: string,
): Promise<ShippingProfileData | null> {
  const path = `users/${uid}/profile/shipping`;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'profile', 'shipping'));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      fullName: String(data.fullName || ''),
      phone: String(data.phone || ''),
      email: String(data.email || ''),
      addressLine: String(data.addressLine || ''),
      city: String(data.city || ''),
      state: String(data.state || ''),
      pincode: String(data.pincode || ''),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveOrderToFirestore(
  uid: string,
  order: OrderRecord,
): Promise<string> {
  const docId = order.orderNumber.replace(/[^a-zA-Z0-9_-]/g, '_');
  const path = `orders/${docId}`;
  try {
    await setDoc(doc(db, 'orders', docId), {
      orderNumber: order.orderNumber.slice(0, 12),
      userId: uid,
      customerName: order.customerName.trim().slice(0, 100),
      customerPhone: order.customerPhone.replace(/\D/g, '').slice(0, 10),
      customerEmail: order.customerEmail.trim().slice(0, 120),
      shippingAddress: order.shippingAddress.trim().slice(0, 240),
      city: order.city.trim().slice(0, 80),
      state: order.state.trim().slice(0, 80),
      pincode: order.pincode.replace(/\D/g, '').slice(0, 6),
      itemsSummary: order.itemsSummary.slice(0, 20).map((s) => s.slice(0, 160)),
      totalUnits: Number(order.totalUnits),
      subtotalMrpInr: Number(order.subtotalMrpInr),
      subtotalOfferInr: Number(order.subtotalOfferInr),
      savingsInr: Number(order.savingsInr),
      shippingInr: Number(order.shippingInr),
      grandTotalInr: Number(order.grandTotalInr),
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      paymentRef: order.paymentRef.slice(0, 100),
      orderStatus: 'confirmed',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserOrders(uid: string): Promise<OrderRecord[]> {
  const path = 'orders';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(25),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const createdTs = data.createdAt as Timestamp | undefined;
      return {
        id: d.id,
        orderNumber: String(data.orderNumber || d.id),
        userId: String(data.userId || uid),
        customerName: String(data.customerName || ''),
        customerPhone: String(data.customerPhone || ''),
        customerEmail: String(data.customerEmail || ''),
        shippingAddress: String(data.shippingAddress || ''),
        city: String(data.city || ''),
        state: String(data.state || ''),
        pincode: String(data.pincode || ''),
        itemsSummary: Array.isArray(data.itemsSummary) ? data.itemsSummary.map(String) : [],
        totalUnits: Number(data.totalUnits || 0),
        subtotalMrpInr: Number(data.subtotalMrpInr || 0),
        subtotalOfferInr: Number(data.subtotalOfferInr || 0),
        savingsInr: Number(data.savingsInr || 0),
        shippingInr: Number(data.shippingInr || 0),
        grandTotalInr: Number(data.grandTotalInr || 0),
        paymentMethod: data.paymentMethod || 'upi',
        paymentStatus: data.paymentStatus || 'paid',
        paymentRef: String(data.paymentRef || ''),
        orderStatus: data.orderStatus || 'confirmed',
        createdAtIso: createdTs ? createdTs.toDate().toISOString() : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function cancelFirestoreOrder(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      orderStatus: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
