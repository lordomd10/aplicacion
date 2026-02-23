import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { BusinessConfig } from '@/types';

export async function getBusinessConfig(): Promise<BusinessConfig | null> {
  const snapshot = await getDoc(doc(db, 'config', 'coffee_boutique'));
  if (!snapshot.exists()) return null;
  return snapshot.data() as BusinessConfig;
}
