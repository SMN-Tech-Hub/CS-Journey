export function formatPostDate(date: string): string {
  const value = new Date(date);
  return Number.isNaN(value.getTime()) ? date : value.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
