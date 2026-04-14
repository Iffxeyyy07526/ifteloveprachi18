export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function getDaysRemaining(endDate: string | Date): number {
  const end = new Date(endDate);
  const now = new Date();
  const diffTime = end.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

export function getProgressPercentage(
  startDate: string | Date,
  endDate: string | Date,
): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const now = new Date();

  const totalDuration = end.getTime() - start.getTime();
  const elapsed = now.getTime() - start.getTime();

  return Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
}

export function isExpired(endDate: string | Date): boolean {
  return new Date(endDate) < new Date();
}

export function isExpiringSoon(
  endDate: string | Date,
  days: number = 7,
): boolean {
  return getDaysRemaining(endDate) <= days && !isExpired(endDate);
}

export function getNextMonday(): Date {
  const today = new Date();
  const currentDay = today.getDay();
  const daysUntilMonday = (1 - currentDay + 7) % 7 || 7;
  const nextMonday = new Date(today);
  nextMonday.setDate(nextMonday.getDate() + daysUntilMonday);
  return nextMonday;
}

export function getTimeUntilExpiry(endDate: string | Date): string {
  const daysRemaining = getDaysRemaining(endDate);

  if (daysRemaining <= 0) {
    return "Expired";
  }

  if (daysRemaining === 1) {
    return "Expires tomorrow";
  }

  if (daysRemaining <= 7) {
    return `Expires in ${daysRemaining} days`;
  }

  if (daysRemaining <= 30) {
    const weeks = Math.floor(daysRemaining / 7);
    return `Expires in ${weeks} ${weeks === 1 ? "week" : "weeks"}`;
  }

  const months = Math.floor(daysRemaining / 30);
  return `Expires in ${months} ${months === 1 ? "month" : "months"}`;
}
