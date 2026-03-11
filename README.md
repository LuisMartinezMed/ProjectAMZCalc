# Amazon Store Manager

> Control estricto de ganancias, ventas e inventario para tiendas de Amazon.

---

## Stack Tecnológico

| Layer          | Technology                    | Purpose                                    |
| -------------- | ----------------------------- | ------------------------------------------ |
| **Framework**  | Next.js 14 (App Router)       | Full-stack React, SSR, API routes          |
| **Language**   | TypeScript                    | End-to-end type safety                     |
| **ORM**        | Prisma                        | Type-safe DB access, migrations, seeding   |
| **Database**   | PostgreSQL                    | JSONB for flexible attributes, robust math |
| **Styling**    | Tailwind CSS                  | Rapid UI development                       |
| **Validation** | Zod                           | Runtime schema validation                  |

---

## Arquitectura de Directorios

```
├── prisma/
│   ├── schema.prisma          # Database schema (Categories, Products, Inventory, Sales, Expenses)
│   └── seed.ts                # Initial data: category, product, inventory, sample sales
│
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   ├── globals.css        # Global styles + Tailwind
│   │   │
│   │   ├── api/               # REST API Routes
│   │   │   ├── categories/    # CRUD categories
│   │   │   ├── products/      # CRUD products
│   │   │   ├── inventory/     # Inventory movements
│   │   │   ├── sales/         # Sales records
│   │   │   ├── expenses/      # Expense tracking
│   │   │   └── profit/        # Profit calculations
│   │   │
│   │   └── dashboard/         # Dashboard UI pages
│   │       ├── layout.tsx     # Dashboard shell (sidebar + content)
│   │       ├── page.tsx       # Overview / KPIs
│   │       ├── products/      # Product catalog
│   │       ├── inventory/     # Stock management
│   │       ├── sales/         # Sales history
│   │       ├── expenses/      # Expense tracker
│   │       └── profit/        # Profit analysis
│   │
│   ├── components/            # Reusable UI components
│   │   ├── layout/            # Sidebar, Header
│   │   └── ui/                # Card, Table, Form components
│   │
│   ├── lib/                   # Shared utilities
│   │   ├── db.ts              # Prisma client singleton
│   │   ├── utils.ts           # Formatting, helpers
│   │   └── constants.ts       # Enums, fee defaults, config
│   │
│   ├── services/              # Business logic layer (server-side)
│   │   ├── category.service   # Category CRUD + hierarchy
│   │   ├── product.service    # Product CRUD + search
│   │   ├── inventory.service  # Stock movements + summary
│   │   ├── sales.service      # Sale recording + status
│   │   ├── expense.service    # Expense tracking
│   │   └── profit.service     # Profit/margin calculations
│   │
│   └── types/                 # TypeScript type definitions
│       └── index.ts           # DTOs, API types, enums
│
├── .env.example               # Environment variable template
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── README.md
```

---

## Diseño de Base de Datos

### Entidades principales

```
┌──────────────┐     ┌──────────────────┐     ┌─────────────────────┐
│  Categories  │────<│    Products       │────<│ InventoryMovements  │
│              │     │                   │     │                     │
│ - name       │     │ - sku (unique)    │     │ - type (IN/OUT/ADJ) │
│ - slug       │     │ - asin (unique)   │     │ - quantity          │
│ - parentId ──│──┐  │ - title           │     │ - unitCost (COGS)   │
│ (hierarchy)  │  │  │ - basePrice       │     │ - reference         │
└──────────────┘  │  │ - salePrice       │     └─────────────────────┘
                  │  │ - attributes JSON │
                  └──│ - stockOnHand     │────<┌──────────────────┐
                     │ - categoryId (FK) │     │     Sales        │
                     └──────────────────┘     │                  │
                              │               │ - orderId        │
                              │               │ - quantity        │
                              │               │ - salePrice      │
                              │               │ - cogs           │
                              │               │ - amazonFees     │
                              │               │ - shippingCost   │
                              │               │ - profit         │
                              │               │ - channel (FBA)  │
                              │               │ - feeBreakdown   │
                              │               └──────────────────┘
                              │
                              └────────────<┌──────────────────┐
                                            │    Expenses      │
                                            │                  │
                                            │ - category       │
                                            │ - amount         │
                                            │ - description    │
                                            │ - date           │
                                            └──────────────────┘
```

### Principio de Escalabilidad Radical

- **`attributes` (JSONB)** en Products permite agregar campos específicos por categoría sin alterar el esquema:
  - Cosméticos: `{ "size": "2.25 oz", "scent": "Unscented" }`
  - Electrónica: `{ "voltage": "110V", "color": "Black", "warranty_months": 12 }`
  - Ropa: `{ "size": "L", "color": "Blue", "material": "Cotton" }`

- **Categories** soportan jerarquías infinitas via `parentId` (self-reference).

- **Sales.feeBreakdown** (JSONB) permite detallar tarifas Amazon que varían por categoría.

---

## Inicio Rápido

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar base de datos

```bash
# Copiar template de variables de entorno
cp .env.example .env

# Editar .env con tu conexión PostgreSQL
# DATABASE_URL="postgresql://user:password@localhost:5432/amazon_store_manager"
```

### 3. Ejecutar migraciones

```bash
# Crear la base de datos y aplicar el esquema
npx prisma migrate dev --name init

# Generar el cliente Prisma
npx prisma generate
```

### 4. Sembrar datos iniciales

```bash
npm run db:seed
```

Esto insertará:
- **2 categorías**: "Health & Personal Care" → "Deodorants & Antiperspirants"
- **1 producto**: Mitchum Men Gel Antiperspirant Unscented 2.25 Oz
- **100 unidades** de inventario inicial
- **2 ventas** de prueba (3 unidades, $6.93 profit total)
- **1 gasto** ($12.50 shipping to FBA)

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

---

## API Endpoints

| Method | Endpoint           | Description                      |
| ------ | ------------------ | -------------------------------- |
| GET    | `/api/categories`  | List all categories              |
| POST   | `/api/categories`  | Create category                  |
| GET    | `/api/products`    | List products (filter by search) |
| POST   | `/api/products`    | Create product                   |
| GET    | `/api/inventory`   | Inventory summary                |
| POST   | `/api/inventory`   | Record stock movement            |
| GET    | `/api/sales`       | List sales (filter by date)      |
| POST   | `/api/sales`       | Record sale with fees            |
| GET    | `/api/expenses`    | List expenses                    |
| POST   | `/api/expenses`    | Add expense                      |
| GET    | `/api/profit`      | Profit summary + margins         |

---

## Comandos Útiles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run db:migrate   # Ejecutar migraciones
npm run db:seed      # Sembrar datos iniciales
npm run db:studio    # Prisma Studio (GUI de BD)
npm run db:reset     # Reset completo de BD
```

---

## Roadmap

- [ ] Integración con Amazon SP-API (sincronización automática de ventas/inventario)
- [ ] Gráficas de profit trend / ROI por producto
- [ ] Multi-marketplace support
- [ ] Exportación de reportes (CSV/PDF)
- [ ] Alertas de stock bajo
- [ ] Calculadora de precios con simulación de fees
