'use client';

import { useEffect, useMemo, useState } from 'react';
import { listCategories } from '@/lib/firestore/categories';
import { listProducts, setProductAvailability } from '@/lib/firestore/products';
import type { Category, Product } from '@/types';

export default function AdminProductsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const load = async () => {
    setCategories(await listCategories());
    setProducts(await listProducts());
  };

  useEffect(() => {
    load();
  }, []);

  const grouped = useMemo(() => {
    return categories.map((category) => ({
      category,
      products: products.filter((product) => product.categoryId === category.id)
    }));
  }, [categories, products]);

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Productos</h1>
      {grouped.map(({ category, products: rows }) => (
        <article key={category.id} className="rounded-2xl bg-white p-5 shadow-premium">
          <h2 className="text-xl font-semibold">{category.name}</h2>
          <ul className="mt-3 space-y-2">
            {rows.map((product) => (
              <li key={product.id} className="flex items-center justify-between gap-3 rounded-xl border p-3">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-coffee-700">{product.isAvailable ? 'Disponible' : 'Agotado'}</p>
                </div>
                <button
                  onClick={async () => {
                    await setProductAvailability(product.id, !product.isAvailable);
                    await load();
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium text-white ${product.isAvailable ? 'bg-red-500' : 'bg-green-600'}`}
                >
                  {product.isAvailable ? 'Marcar agotado' : 'Marcar disponible'}
                </button>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
