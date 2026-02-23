'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { listCategories } from '@/lib/firestore/categories';
import { listProducts } from '@/lib/firestore/products';
import { formatCOP } from '@/lib/money';
import { useCart } from '@/store/cart';
import type { Category, Product } from '@/types';

const CATEGORY_ORDER = [
  'Coffee',
  'Bebidas frías',
  'Bebidas calientes',
  'Tortas del día',
  'Comidas'
];

export default function OrderPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { items, subtotalCOP, addProduct, updateQuantity } = useCart();

  useEffect(() => {
    listCategories().then((value) => {
      if (value.length) {
        setCategories(value);
        return;
      }
      setCategories(CATEGORY_ORDER.map((name, index) => ({ id: name, name, order: index }))); 
    });
    listProducts().then(setProducts);
  }, []);

  const visibleProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter((product) => product.categoryId === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold">Menú</h1>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-sm ${selectedCategory === 'all' ? 'bg-coffee-900 text-white' : 'bg-white'}`}
          >
            Todos
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full px-4 py-2 text-sm ${selectedCategory === category.id ? 'bg-coffee-900 text-white' : 'bg-white'}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {visibleProducts.map((product) => {
            const cartItem = items.find((item) => item.productId === product.id);
            return (
              <article
                key={product.id}
                className={`rounded-2xl bg-white p-4 shadow-premium transition ${
                  !product.isAvailable ? 'opacity-60 grayscale' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-semibold">{product.name}</h2>
                    {product.description && (
                      <p className="mt-1 text-sm text-coffee-700">{product.description}</p>
                    )}
                    <p className="mt-2 font-semibold text-coffee-700">{formatCOP(product.priceCOP)}</p>
                  </div>
                  {!product.isAvailable && (
                    <span className="rounded-full bg-coffee-900 px-3 py-1 text-xs text-white">Agotado</span>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    disabled={!product.isAvailable || !cartItem}
                    onClick={() =>
                      cartItem && updateQuantity(product.id, Math.max(0, cartItem.quantity - 1))
                    }
                    className="rounded-lg border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    -
                  </button>
                  <span>{cartItem?.quantity ?? 0}</span>
                  <button
                    disabled={!product.isAvailable}
                    onClick={() => addProduct(product)}
                    className="rounded-lg border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <aside className="sticky top-4 h-fit rounded-2xl bg-white p-5 shadow-premium">
        <h2 className="text-xl font-semibold">Carrito</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {items.length === 0 && <li className="text-coffee-700">Tu carrito está vacío.</li>}
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-2">
              <span>
                {item.name} x{item.quantity}
              </span>
              <strong>{formatCOP(item.unitPriceCOP * item.quantity)}</strong>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t pt-4">
          <p className="flex justify-between font-semibold">
            <span>Subtotal</span>
            <span>{formatCOP(subtotalCOP)}</span>
          </p>
          <Link
            href="/checkout"
            className="mt-4 inline-flex w-full justify-center rounded-xl bg-coffee-900 px-4 py-2 font-semibold text-white"
          >
            Realizar orden
          </Link>
        </div>
      </aside>
    </div>
  );
}
