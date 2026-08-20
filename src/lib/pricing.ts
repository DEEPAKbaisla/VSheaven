export interface RoomPricing {
  roomType: "AC" | "NON_AC";
  dayBasePrice: number;
  dayExtraHourPrice: number;
  nightBasePrice: number;
  nightExtraHourPrice: number;
}

export const DEFAULT_PRICING: Record<"AC" | "NON_AC", RoomPricing> = {
  AC: {
    roomType: "AC",
    dayBasePrice: 1200,
    dayExtraHourPrice: 100,
    nightBasePrice: 1800,
    nightExtraHourPrice: 100,
  },
  NON_AC: {
    roomType: "NON_AC",
    dayBasePrice: 800,
    dayExtraHourPrice: 50,
    nightBasePrice: 1400,
    nightExtraHourPrice: 50,
  },
};

export function getDefaultPricing(roomType: "AC" | "NON_AC"): RoomPricing {
  return DEFAULT_PRICING[roomType];
}

export function calculateDayPrice(pricing: RoomPricing, hours: number): number {
  if (hours <= 8) {
    return pricing.dayBasePrice;
  }
  const extraHours = hours - 8;
  return pricing.dayBasePrice + extraHours * pricing.dayExtraHourPrice;
}

export function calculateNightPrice(pricing: RoomPricing, hours: number): number {
  if (hours <= 12) {
    return pricing.nightBasePrice;
  }
  const extraHours = hours - 12;
  return pricing.nightBasePrice + extraHours * pricing.nightExtraHourPrice;
}

export function calculateTotalPrice(
  pricing: RoomPricing,
  checkIn: Date,
  checkOut: Date
): number {
  const diffMs = checkOut.getTime() - checkIn.getTime();
  const totalHours = Math.ceil(diffMs / (1000 * 60 * 60));

  if (totalHours <= 0) return 0;

  const checkInHour = checkIn.getHours();
  const checkOutHour = checkOut.getHours();

  const isDayStart = checkInHour >= 8 && checkInHour < 20;
  const isDayEnd = checkOutHour >= 8 && checkOutHour < 20;

  if (isDayStart && isDayEnd && totalHours <= 8) {
    return calculateDayPrice(pricing, totalHours);
  }

  if (!isDayStart && !isDayEnd && totalHours <= 12) {
    return calculateNightPrice(pricing, totalHours);
  }

  let remainingHours = totalHours;
  let currentTime = new Date(checkIn);
  let totalPrice = 0;

  while (remainingHours > 0) {
    const currentHour = currentTime.getHours();
    const isDay = currentHour >= 8 && currentHour < 20;

    if (isDay) {
      const dayEndHour = 20;
      const hoursUntilDayEnd = dayEndHour - currentHour;
      const hoursToUse = Math.min(remainingHours, hoursUntilDayEnd);
      totalPrice += calculateDayPrice(pricing, hoursToUse);
      remainingHours -= hoursToUse;
      currentTime.setHours(currentTime.getHours() + hoursToUse);
    } else {
      const nightEndHour = 8;
      const hoursUntilNightEnd = currentHour < 8
        ? nightEndHour - currentHour
        : 24 - currentHour + nightEndHour;
      const hoursToUse = Math.min(remainingHours, hoursUntilNightEnd);
      totalPrice += calculateNightPrice(pricing, hoursToUse);
      remainingHours -= hoursToUse;
      currentTime.setHours(currentTime.getHours() + hoursToUse);
    }
  }

  return totalPrice;
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString()}`;
}

export function getPricingDisplay(pricing: RoomPricing): {
  day: string;
  night: string;
} {
  return {
    day: `${formatPrice(pricing.dayBasePrice)} for 6-8 hrs, ${formatPrice(pricing.dayExtraHourPrice)}/hr extra`,
    night: `${formatPrice(pricing.nightBasePrice)} for 12 hrs, ${formatPrice(pricing.nightExtraHourPrice)}/hr extra`,
  };
}