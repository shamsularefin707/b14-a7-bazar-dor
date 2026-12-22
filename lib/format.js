export const bn = (n, digits = 0) =>
  Number(n).toLocaleString("bn-BD", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
export const unit = (u) =>
  ({ kg: "কেজি", litre: "লিটার", piece: "পিস", dozen: "ডজন" })[u] || u;
export const change = (x) =>
  ({ up: "▲", down: "▼", flat: "—" })[x.dir] +
  " " +
  bn(Math.abs(x.pct), 1) +
  "%";
