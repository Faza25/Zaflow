export const formatMoney = (value, currency = "IDR") =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "IDR" ? 0 : 2,
  }).format(Number(value) || 0);

export const formatDate = (value) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));

export const formatMonth = (value) =>
  new Intl.DateTimeFormat("id-ID", { month: "short" }).format(
    new Date(`${value}-01T00:00:00`),
  );
