import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/store/cart';
import { Header } from '@/components/header';

export const metadata: Metadata = {
  title: 'Coffee Boutique',
  description: 'Experiencia premium de café'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <CartProvider>
          <Header />
          <main className="container-shell py-8">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
