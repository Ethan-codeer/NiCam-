import prices from "./equipment-prices.json";

export type ReferencePrice = {
  amount: number;
  maxAmount?: number;
  currency: "CNY" | "USD" | "JPY" | "EUR";
  basis: string;
  sourceUrl: string;
  observedOn?: string;
};

const referencePrices: Record<string, ReferencePrice> = prices as Record<string, ReferencePrice>;
const rates = { CNY: 1, USD: 6.7069, JPY: 0.041921, EUR: 7.276 };
export const exchangeRateDate = "2026-12-01";
export const exchangeRateSource = "https://www.chinamoney.com.cn/chinese/bkccpr/index.html?tab=2";
const yuan = new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY", maximumFractionDigits: 0 });

export function referencePrice(id: string) {
  const price = referencePrices[id];
  if (!price) return { label: "暂无可核实价格", detail: "", sourceUrl: undefined, converted: false };
  const { amount, maxAmount, currency, basis, sourceUrl, observedOn } = price;
  const formatOriginal = new Intl.NumberFormat("zh-CN", { style: "currency", currency });
  const formatRange = (format: (value: number) => string) =>
    maxAmount ? `${format(amount)}–${format(maxAmount)}` : format(amount);
  const converted = currency !== "CNY";
  const detail = [
    basis,
    observedOn && `采集于 ${observedOn}`,
    converted && `原价 ${formatRange(value => formatOriginal.format(value))}`,
    converted && `按 ${exchangeRateDate} 中间价折算（1 ${currency} = ${rates[currency]} 元）`,
  ].filter(Boolean).join(" · ");
  return {
    label: (converted ? "约 " : "") + formatRange(value => yuan.format(value * rates[currency])),
    detail, sourceUrl, converted,
  };
}
