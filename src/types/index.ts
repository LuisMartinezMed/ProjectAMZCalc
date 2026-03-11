import type {
  Category,
  Product,
  InventoryMovement,
  Sale,
  Expense,
  MovementType,
  FulfillmentChannel,
  SaleStatus,
} from "@prisma/client";

// ──────────────────────────────────────────────
// Re-exports from Prisma (single source of truth)
// ──────────────────────────────────────────────
export type {
  Category,
  Product,
  InventoryMovement,
  Sale,
  Expense,
  MovementType,
  FulfillmentChannel,
  SaleStatus,
};

// ──────────────────────────────────────────────
// Product with relations
// ──────────────────────────────────────────────
export type ProductWithCategory = Product & {
  category: Category;
};

export type ProductFull = Product & {
  category: Category;
  inventoryMovements: InventoryMovement[];
  sales: Sale[];
  expenses: Expense[];
};

// ──────────────────────────────────────────────
// Flexible product attributes (JSONB)
// ──────────────────────────────────────────────
export type ProductAttributes = Record<string, string | number | boolean>;

// ──────────────────────────────────────────────
// Amazon fee breakdown (JSONB in Sale)
// ──────────────────────────────────────────────
export interface AmazonFeeBreakdown {
  referralFee?: number;
  fbaFee?: number;
  storageFee?: number;
  closingFee?: number;
  [key: string]: number | undefined;
}

// ──────────────────────────────────────────────
// API Request/Response DTOs
// ──────────────────────────────────────────────
export interface CreateProductInput {
  sku: string;
  asin: string;
  title: string;
  description?: string;
  basePrice: number;
  salePrice: number;
  categoryId: number;
  attributes?: ProductAttributes;
  imageUrl?: string;
}

export interface CreateSaleInput {
  productId: number;
  orderId: string;
  quantity: number;
  salePrice: number;
  channel: FulfillmentChannel;
  cogs: number;
  amazonFees: number;
  shippingCost?: number;
  otherCosts?: number;
  feeBreakdown?: AmazonFeeBreakdown;
  soldAt?: Date;
}

export interface CreateInventoryMovementInput {
  productId: number;
  type: MovementType;
  quantity: number;
  unitCost: number;
  notes?: string;
  reference?: string;
}

export interface CreateExpenseInput {
  productId?: number;
  category: string;
  amount: number;
  description?: string;
  date: Date;
}

// ──────────────────────────────────────────────
// Dashboard / Analytics
// ──────────────────────────────────────────────
export interface ProfitSummary {
  totalRevenue: number;
  totalCogs: number;
  totalAmazonFees: number;
  totalShipping: number;
  totalOtherCosts: number;
  totalExpenses: number;
  grossProfit: number;
  netProfit: number;
  marginPercent: number;
  unitsSold: number;
}

export interface InventorySummary {
  productId: number;
  productTitle: string;
  sku: string;
  stockOnHand: number;
  totalInbound: number;
  totalOutbound: number;
  averageCost: number;
  inventoryValue: number;
}
