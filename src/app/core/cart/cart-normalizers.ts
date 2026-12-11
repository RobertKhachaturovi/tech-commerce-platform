export function normalizeCartItems(payload: unknown): unknown[] {
  if (!payload) return [];

  const record = payload as Record<string, unknown>;
  const candidates = [
    payload,
    record['products'],
    record['cart'],
    (record['cart'] as Record<string, unknown> | undefined)?.['products'],
    (record['cart'] as Record<string, unknown> | undefined)?.['items'],
    record['items'],
    record['data'],
    (record['data'] as Record<string, unknown> | undefined)?.['products'],
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      return candidate;
    }
  }

  return [];
}

export function calculateCartCount(payload: unknown): number {
  const items = Array.isArray(payload)
    ? payload
    : normalizeCartItems(payload);
  if (!items.length) return 0;

  return items.reduce((sum, item) => {
    const row = item as Record<string, unknown>;
    const rawQty =
      row['quantity'] ?? row['qty'] ?? row['count'] ?? row['amount'] ?? 1;
    const qty = Number(rawQty);
    const safeQty = Number.isFinite(qty) ? Math.max(0, Math.floor(qty)) : 1;
    return sum + safeQty;
  }, 0);
}