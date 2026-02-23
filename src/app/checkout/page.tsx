'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createOrder } from '@/lib/firestore/orders';
import { formatCOP } from '@/lib/money';
import { useCart } from '@/store/cart';

export default function CheckoutPage() {
  const { items, subtotalCOP, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!items.length || !customerName.trim()) return;
    setLoading(true);
    try {
      const orderId = await createOrder(customerName.trim(), items);
      clearCart();
      router.push(`/menu?success=${orderId}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-premium">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="mt-2 text-sm text-coffee-700">Pago en caja</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Nombre del cliente</span>
          <input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
            className="w-full rounded-xl border border-coffee-100 px-3 py-2"
          />
        </label>

        <div className="rounded-xl bg-coffee-50 p-4">
          <p className="font-semibold">Resumen</p>
          <ul className="mt-2 space-y-1 text-sm">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between">
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span>{formatCOP(item.unitPriceCOP * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between font-semibold">
            <span>Subtotal</span>
            <span>{formatCOP(subtotalCOP)}</span>
          </p>
        </div>

        <button
          disabled={loading || !items.length}
          className="w-full rounded-xl bg-coffee-900 px-4 py-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Enviando...' : 'Enviar orden'}
        </button>
      </form>
    </section>
  );
}
