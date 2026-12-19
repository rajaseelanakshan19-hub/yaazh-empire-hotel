import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  limit,
  getDocs,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const facebookProvider = new FacebookAuthProvider();
facebookProvider.addScope('email');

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
  path: string | null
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

export interface ReservationDoc {
  id: string;
  userId: string;
  referenceCode: string;
  bookingType: 'stay' | 'dining' | 'transfer' | 'tour';
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  estimatedTotalUsd: number;
  status: 'requested' | 'cancelled';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface GuestReviewDoc {
  id: string;
  userId: string;
  guestName: string;
  guestLocation: string;
  stayType: string;
  rating: number;
  comment: string;
  status: 'published';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export async function syncUserProfile(user: User): Promise<void> {
  if (!user.uid || !user.emailVerified || !user.email) return;

  const userPath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const rawProvider = user.providerData?.[0]?.providerId;
  const provider: 'google.com' | 'facebook.com' | 'password' =
    rawProvider === 'google.com' || rawProvider === 'facebook.com'
      ? rawProvider
      : 'password';

  const displayName = clampString(
    user.displayName || user.email.split('@')[0] || 'Yaazh Guest',
    100
  );
  const email = clampString(user.email, 160);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        displayName,
        email,
        provider,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: user.uid,
        displayName,
        email,
        provider,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function createReservationRecord(input: {
  referenceCode: string;
  bookingType: 'stay' | 'dining' | 'transfer' | 'tour';
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  estimatedTotalUsd: number;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;

  const bookingId = `${user.uid}_${Date.now()}`;
  const path = `bookings/${bookingId}`;
  const ref = doc(db, 'bookings', bookingId);

  try {
    await setDoc(ref, {
      userId: user.uid,
      referenceCode: clampString(input.referenceCode, 24),
      bookingType: input.bookingType,
      roomId: clampString(input.roomId, 64),
      roomName: clampString(input.roomName, 80),
      checkIn: clampString(input.checkIn, 20),
      checkOut: clampString(input.checkOut, 20),
      guests: clampString(input.guests, 60),
      guestName: clampString(input.guestName, 100),
      guestEmail: clampString(input.guestEmail, 160),
      guestPhone: clampString(input.guestPhone, 32),
      specialRequests: clampString(input.specialRequests || '', 400),
      estimatedTotalUsd: Math.max(0, Math.min(100000, Number(input.estimatedTotalUsd) || 0)),
      status: 'requested',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserReservations(uid: string): Promise<ReservationDoc[]> {
  if (!uid || !auth.currentUser?.emailVerified) return [];
  const path = 'bookings';

  try {
    const q = query(
      collection(db, path),
      where('userId', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ReservationDoc, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function cancelReservationRecord(bookingId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const path = `bookings/${bookingId}`;
  const ref = doc(db, 'bookings', bookingId);

  try {
    await updateDoc(ref, {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchPublishedReviews(): Promise<GuestReviewDoc[]> {
  if (!auth.currentUser) return [];
  const path = 'reviews';

  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(30)
    );
    const snap = await getDocs(q);
    const docs = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<GuestReviewDoc, 'id'>),
    }));
    return docs.sort((a, b) => {
      const aTime = a.createdAt?.toMillis?.() ?? 0;
      const bTime = b.createdAt?.toMillis?.() ?? 0;
      return bTime - aTime;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createGuestReview(input: {
  guestName: string;
  guestLocation: string;
  stayType: string;
  rating: number;
  comment: string;
}): Promise<GuestReviewDoc | null> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return null;

  const reviewId = `rev_${user.uid}_${Date.now()}`;
  const path = `reviews/${reviewId}`;
  const ref = doc(db, 'reviews', reviewId);
  const clampedRating = Math.max(1, Math.min(5, Math.round(input.rating)));
  const guestName = clampString(input.guestName, 80) || 'Yaazh Guest';
  const guestLocation = clampString(input.guestLocation || 'Jaffna Guest', 80);
  const stayType = clampString(input.stayType || 'Yaazh Empire Stay', 80);
  const comment = clampString(input.comment, 600);

  if (comment.length < 5) {
    throw new Error('Review comment must be at least 5 characters.');
  }

  try {
    await setDoc(ref, {
      userId: user.uid,
      guestName,
      guestLocation,
      stayType,
      rating: clampedRating,
      comment,
      status: 'published',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: reviewId,
      userId: user.uid,
      guestName,
      guestLocation,
      stayType,
      rating: clampedRating,
      comment,
      status: 'published',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteGuestReview(reviewId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const path = `reviews/${reviewId}`;
  const ref = doc(db, 'reviews', reviewId);

  try {
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
