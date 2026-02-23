import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { CartItem, OrderDoc, OrderStatus } from '@/types';

export async function createOrder(customerName: string, items: CartItem[]) {
  const subtotalCOP = items.reduce((acc, item) => acc + item.unitPriceCOP * item.quantity, 0);
  const bogotaDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Bogota'
  }).format(new Date());

  const payload = {
    customerName,
    status: 'PENDING' as const,
    subtotalCOP,
    createdAt: serverTimestamp(),
    orderDate: bogotaDate,
    items: items.map((item) => ({
      productId: item.productId,
      nameSnapshot: item.name,
      unitPriceCOPSnapshot: item.unitPriceCOP,
      quantity: item.quantity,
      lineTotalCOP: item.unitPriceCOP * item.quantity
    }))
  };

  const ref = await addDoc(collection(db, 'orders'), payload);
  return ref.id;
}

export async function listOrdersByDate(orderDate: string): Promise<OrderDoc[]> {
  const q = query(
    collection(db, 'orders'),
    where('orderDate', '==', orderDate),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OrderDoc, 'id'>) }));
}

export async function setOrderStatus(orderId: string, status: OrderStatus) {
  const patch: Record<string, unknown> = { status };
  if (status === 'CANCELED') patch.canceledAt = serverTimestamp();
  if (status === 'PAID') patch.paidAt = serverTimestamp();
  await updateDoc(doc(db, 'orders', orderId), patch);
}
