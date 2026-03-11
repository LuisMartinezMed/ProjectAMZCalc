export const APP_NAME = "Amazon Store Manager";

export const FULFILLMENT_CHANNELS = {
  FBA: "Fulfilled by Amazon",
  FBM: "Fulfilled by Merchant",
} as const;

export const SALE_STATUSES = {
  PENDING: "Pending",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  RETURNED: "Returned",
  CANCELLED: "Cancelled",
} as const;

export const MOVEMENT_TYPES = {
  INBOUND: "Inbound (Restock)",
  OUTBOUND: "Outbound (Sale)",
  ADJUSTMENT: "Manual Adjustment",
  RETURN: "Customer Return",
} as const;

export const EXPENSE_CATEGORIES = [
  "advertising",
  "storage",
  "packaging",
  "shipping_to_fba",
  "tools_and_subscriptions",
  "returns_processing",
  "photography",
  "other",
] as const;

/** Default Amazon FBA fee structure (US marketplace) */
export const AMAZON_FEE_DEFAULTS = {
  referralFeePercent: 0.15, // 15% typical referral fee
  fbaBaseFee: 3.22, // Base FBA fulfillment fee (small standard)
} as const;
