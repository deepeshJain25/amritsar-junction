// Online ordering settings, shared by the site and the ordering Worker (worker/index.ts), so the
// checkout page and the server always agree on times, fees and the delivery area.
// Money is in cents. Times are minutes after midnight, Sydney time.

export interface Suburb {
  name: string;
  postcode: string;
}

export const ordering = {
  timeZone: 'Australia/Sydney',
  /**
   * Online ordering hours by weekday, 0 = Sunday: [open, close], set by the restaurant (30 Nov 2026; Thursday changed 15 Dec 2026).
   * Outside these hours the Add buttons, basket and checkout say we're closed and when we open next.
   * Sunday's closing time was written as "10:00 to PM"; 11pm is assumed, like the other days.
   */
  hours: {
    0: [10 * 60, 23 * 60],
    1: [15 * 60, 23 * 60],
    2: [15 * 60, 23 * 60],
    3: [15 * 60, 23 * 60],
    4: [15 * 60, 23 * 60],
    5: [12 * 60, 23 * 60],
    6: [10 * 60, 23 * 60],
  } as Record<number, [number, number]>,
  /** The earliest pickup is this long after the order is placed. */
  prepMinutes: 20,
  /** Pickup and delivery times are offered in steps of this many minutes. */
  slotMinutes: 15,
  /** The last pickup slot of the day is this long before ordering closes. */
  lastSlotBeforeClose: 0,
  /** How many days ahead, today included, a customer can choose a time. Orders are taken only while open, for today. */
  daysAhead: 1,
  maxQtyPerLine: 20,
  /** Carts left untouched this long are emptied. */
  cartExpiryDays: 7,
  delivery: {
    /**
     * Delivery is switched off: the restaurant doesn't deliver yet, so checkout is pickup only. Turn this on to bring
     * back the Pickup / Delivery choice, the address fields and the fee. The rest of these settings are kept for that.
     */
    enabled: false,
    /** The POS adds this for delivery when it prices the order, and the POS's total is what the card is charged. */
    feeCents: 500,
    /** Smallest food subtotal we deliver, before the delivery fee. */
    minCents: 3500,
    /** Added on top of prep time for the drive. */
    extraMinutes: 25,
    suburbs: [
      { name: 'Harris Park', postcode: '2150' },
      { name: 'Parramatta', postcode: '2150' },
      { name: 'Rosehill', postcode: '2142' },
      { name: 'Granville', postcode: '2142' },
      { name: 'Clyde', postcode: '2142' },
      { name: 'Holroyd', postcode: '2142' },
      { name: 'North Parramatta', postcode: '2151' },
      { name: 'Westmead', postcode: '2145' },
      { name: 'Wentworthville', postcode: '2145' },
      { name: 'Merrylands', postcode: '2160' },
    ] as Suburb[],
  },
};

export type FulfilmentType = 'pickup' | 'delivery';
