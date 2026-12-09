import { DELIVERY_FEE_CLP, SPOT_LOCATION } from '../data/menuData';
import type {
  CartItem,
  DeliveryMethod,
  OrderCalculation,
  OrderTicketPayload,
} from '../models/Order';
import type { ScheduleStatus } from '../models/Schedule';

export function formatCLP(amount: number): string {
  const rounded = Math.round(amount);
  return `$${rounded.toLocaleString('es-CL')}`;
}

export function getStoreOpenStatus(now: Date = new Date()): ScheduleStatus {
  const { openHour, closeHour, formattedRange, timezone } = SPOT_LOCATION.hours;

  let currentHour = now.getHours();
  try {
    const santiagoHourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      hour12: false,
    }).format(now);
    const parsed = Number.parseInt(santiagoHourStr, 10);
    if (!Number.isNaN(parsed)) {
      currentHour = parsed === 24 ? 0 : parsed;
    }
  } catch {
    currentHour = now.getHours();
  }

  // Open between 19:00 and 23:59 OR 00:00 and 01:59 (closes at 02:00)
  const isOpen = currentHour >= openHour || currentHour < closeHour;

  return {
    isOpen,
    label: isOpen ? 'ABIERTO' : 'PRÓXIMA APERTURA',
    hoursLabel: formattedRange,
  };
}

export function calculateItemUnitPrice(item: Pick<CartItem, 'product' | 'selectedExtras'>): number {
  const extrasTotal = item.selectedExtras.reduce((sum, extra) => sum + extra.priceCLP, 0);
  return item.product.priceCLP + extrasTotal;
}

export function calculateItemLineTotal(item: CartItem): number {
  return calculateItemUnitPrice(item) * item.quantity;
}

export function calculateOrderTotals(
  items: CartItem[],
  deliveryMethod: DeliveryMethod
): OrderCalculation {
  const subtotalCLP = items.reduce((sum, item) => sum + calculateItemLineTotal(item), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFeeCLP =
    items.length > 0 && deliveryMethod === 'delivery' ? DELIVERY_FEE_CLP : 0;
  const totalCLP = subtotalCLP + deliveryFeeCLP;

  return {
    subtotalCLP,
    deliveryFeeCLP,
    totalCLP,
    itemCount,
  };
}

export function generateWhatsAppTicket(payload: OrderTicketPayload): string {
  const { items, deliveryMethod, customerAddress, customerName } = payload;
  const totals = calculateOrderTotals(items, deliveryMethod);
  const deliveryLabel =
    deliveryMethod === 'pickup'
      ? `Retiro en Carrito (${SPOT_LOCATION.address}) - Gratis`
      : `Delivery Nocturno (+${formatCLP(DELIVERY_FEE_CLP)} CLP)`;

  const lines: string[] = [
    '*NUEVO PEDIDO — CARRITO 10*',
    '--------------------------------',
  ];

  if (customerName && customerName.trim().length > 0) {
    lines.push(`Cliente: ${customerName.trim()}`);
  }
  lines.push(`Modalidad: ${deliveryLabel}`);
  if (deliveryMethod === 'delivery' && customerAddress && customerAddress.trim().length > 0) {
    lines.push(`Dirección: ${customerAddress.trim()}`);
  }

  lines.push('');
  lines.push('*DETALLE DEL PEDIDO:*');

  items.forEach((item, index) => {
    const lineTotal = calculateItemLineTotal(item);
    lines.push(`${index + 1}. ${item.quantity}x ${item.product.name} — ${formatCLP(lineTotal)} CLP`);

    if (item.selectedExtras.length > 0) {
      const extrasStr = item.selectedExtras
        .map((e) => `${e.name} (+${formatCLP(e.priceCLP)})`)
        .join(', ');
      lines.push(`   + Extras: ${extrasStr}`);
    }

    if (item.removedIngredients.length > 0) {
      lines.push(`   - Sin: ${item.removedIngredients.join(', ')}`);
    }

    if (item.kitchenNotes.trim().length > 0) {
      lines.push(`   * Nota cocina: ${item.kitchenNotes.trim()}`);
    }
  });

  lines.push('');
  lines.push('--------------------------------');
  lines.push(`Subtotal: ${formatCLP(totals.subtotalCLP)} CLP`);
  lines.push(
    `Despacho: ${
      totals.deliveryFeeCLP > 0 ? `${formatCLP(totals.deliveryFeeCLP)} CLP` : 'Gratis'
    }`
  );
  lines.push(`*TOTAL A PAGAR: ${formatCLP(totals.totalCLP)} CLP*`);
  lines.push('--------------------------------');
  lines.push('Enviado desde carrito10.cl');

  return lines.join('\n');
}

export function buildWhatsAppUrl(payload: OrderTicketPayload): string {
  const message = generateWhatsAppTicket(payload);
  return `https://wa.me/${SPOT_LOCATION.whatsappPhone}?text=${encodeURIComponent(message)}`;
}
