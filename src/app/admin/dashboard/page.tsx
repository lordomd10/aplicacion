'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { listOrdersByDate, setOrderStatus } from '@/lib/firestore/orders';
import { formatCOP } from '@/lib/money';
import type { OrderDoc, OrderStatus } from '@/types';

const statuses: OrderStatus[] = ['PENDING', 'IN_PREPARATION', 'READY'];

function bogotaToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
}

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<OrderDoc[]>([]);
  const [date, setDate] = useState(bogotaToday());
  const [selected, setSelected] = useState<OrderDoc | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) router.push('/admin/login');
    });
    return () => unsub();
  }, [router]);

  useEffect(() => {
    listOrdersByDate(date).then(setOrders);
  }, [date]);

  const refresh = async () => {
    setOrders(await listOrdersByDate(date));
  };

  const updateStatus = async (id: string, status: OrderStatus) => {
    await setOrderStatus(id, status);
    await refresh();
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Órdenes del día</h1>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-xl border bg-white px-3 py-2"
        />
      </div>

      <div className="space-y-3">
        {orders.map((order) => (
          <article key={order.id} className="rounded-xl bg-white p-4 shadow-premium">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">#{order.id.slice(0, 6)} · {order.customerName}</p>
                <p className="text-sm text-coffee-700">{order.status}</p>
              </div>
              <p className="font-semibold">{formatCOP(order.subtotalCOP)}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => updateStatus(order.id, status)}
                  className="rounded-lg border px-3 py-1 text-sm"
                >
                  {status}
                </button>
              ))}
              <button
                onClick={() => setSelected(order)}
                className="rounded-lg bg-coffee-900 px-3 py-1 text-sm text-white"
              >
                Cobrar
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5">
            <h2 className="text-xl font-semibold">Cobrar orden #{selected.id.slice(0, 6)}</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {selected.items.map((item) => (
                <li key={item.productId} className="flex justify-between">
                  <span>{item.nameSnapshot} x{item.quantity}</span>
                  <span>{formatCOP(item.lineTotalCOP)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex justify-between font-semibold">
              <span>Subtotal</span>
              <span>{formatCOP(selected.subtotalCOP)}</span>
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={async () => {
                  await updateStatus(selected.id, 'CANCELED');
                  setSelected(null);
                }}
                className="rounded-lg border border-red-300 px-3 py-2 text-red-700"
              >
                Cancelar orden
              </button>
              <button
                onClick={async () => {
                  await updateStatus(selected.id, 'PAID');
                  setSelected(null);
                }}
                className="rounded-lg bg-coffee-900 px-3 py-2 text-white"
              >
                Marcar como pagado
              </button>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg border px-3 py-2"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
