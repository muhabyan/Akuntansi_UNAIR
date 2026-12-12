const decimal = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 3 })
export const fmt = (n: number) => decimal.format(Math.abs(n) < 0.0005 ? 0 : n)
