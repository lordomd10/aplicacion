import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product } from '@/types';

export async function listProducts(): Promise<Product[]> {
  const snapshot = await getDocs(query(collection(db, 'products'), orderBy('name', 'asc')));
  return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }));
}

export async function setProductAvailability(productId: string, isAvailable: boolean) {
  await updateDoc(doc(db, 'products', productId), {
    isAvailable,
    updatedAt: serverTimestamp()
  });
}
