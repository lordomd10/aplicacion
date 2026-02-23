# Coffee Boutique · Next.js 14 + Firebase

Web app de cafetería con App Router, Tailwind, Firebase Auth y Firestore.

## 1) Configurar variables de entorno

Crea `.env.local`:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## 2) Instalar y ejecutar

```bash
npm install
npm run dev
```

## 3) Estructura Firestore

- `categories`: `{ name, order }`
- `products`: `{ name, description?, priceCOP, categoryId, isAvailable, imageUrl?, updatedAt }`
- `orders`: `{ customerName, status, subtotalCOP, createdAt, orderDate, items[] }`
- `config/coffee_boutique`: info del negocio para `/menu`

## 4) Índices de Firestore

Para `/admin/dashboard`, crea índice compuesto en `orders`:

- `orderDate` (ASC)
- `createdAt` (DESC)

Firestore normalmente te mostrará un enlace directo para crearlo al primer query fallido.

## 5) Crear usuario admin (Firebase Auth)

Desde Firebase Console > Authentication > Users > Add user:

- Email
- Password

Luego inicia sesión en `/admin/login`.

## 6) Reglas de seguridad (opcional recomendado)

Puedes usar reglas que limiten lectura/escritura admin con custom claims, por ejemplo:

```txt
match /orders/{id} {
  allow create: if true;
  allow read, update: if request.auth != null && request.auth.token.admin == true;
}
```

Ajusta según tu flujo de autorización.
