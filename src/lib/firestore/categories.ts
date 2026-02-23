import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Category } from '@/types';

export async function listCategories(): Promise<Category[]> {
  const snapshot = await getDocs(query(collection(db, 'categories'), orderBy('order', 'asc')));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as Omit<Category, 'id'>) }));
}
