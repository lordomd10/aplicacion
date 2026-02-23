'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getBusinessConfig } from '@/lib/firestore/config';
import type { BusinessConfig } from '@/types';

const fallback: BusinessConfig = {
  name: 'Coffee Boutique',
  address: 'Cra. 12 # 93-45, Bogotá',
  hours: 'Lunes a Domingo · 7:00 AM - 9:00 PM',
  socials: ['Instagram @coffeeboutique', 'TikTok @coffeeboutique']
};

export default function MenuLandingPage() {
  const [config, setConfig] = useState<BusinessConfig>(fallback);
  const params = useSearchParams();

  useEffect(() => {
    getBusinessConfig().then((value) => {
      if (value) setConfig(value);
    });
  }, []);

  return (
    <section className="space-y-8">
      {params.get('success') && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
          ¡Orden enviada con éxito! ID: <strong>{params.get('success')}</strong>
        </div>
      )}
      <div className="rounded-3xl bg-gradient-to-br from-coffee-900 to-coffee-700 p-8 text-white shadow-premium md:p-12">
        <p className="text-sm uppercase tracking-[0.3em] text-coffee-100">Especialidad artesanal</p>
        <h1 className="mt-2 text-4xl font-bold md:text-6xl">Coffee Boutique</h1>
        <p className="mt-4 max-w-2xl text-coffee-50 md:text-lg">
          Sabores de origen, repostería del día y una experiencia premium en cada taza.
        </p>
        <Link
          href="/order"
          className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-coffee-900 transition hover:bg-coffee-100"
        >
          Realizar una orden
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl bg-white p-5 shadow-premium">
          <h2 className="font-semibold">Horarios</h2>
          <p className="mt-2 text-sm text-coffee-700">{config.hours}</p>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-premium">
          <h2 className="font-semibold">Dirección</h2>
          <p className="mt-2 text-sm text-coffee-700">{config.address}</p>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-premium">
          <h2 className="font-semibold">Redes</h2>
          <ul className="mt-2 space-y-1 text-sm text-coffee-700">
            {config.socials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
