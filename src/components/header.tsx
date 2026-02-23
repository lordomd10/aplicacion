import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-coffee-100 bg-white/80 backdrop-blur">
      <div className="container-shell flex items-center justify-between py-4">
        <Link href="/menu" className="text-xl font-semibold tracking-tight text-coffee-900">
          Coffee Boutique
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-coffee-700">
          <Link href="/menu">Inicio</Link>
          <Link href="/order">Ordenar</Link>
          <Link href="/admin/login">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
