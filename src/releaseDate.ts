import type { Equipment } from "./data";

export type ReleaseDate = {
  date: string;
  kind: "release" | "announcement";
  sourceUrl: string;
  region?: string;
};

export function formatReleaseDate(camera: Equipment): string {
  if (!camera.releaseDate) return camera.year === null ? "待核实" : `${camera.year}年`;
  const [year, month, day] = camera.releaseDate.date.split("-");
  return `${year}年${month ? `${Number(month)}月` : ""}${day ? `${Number(day)}日` : ""}`;
}

export function releaseDateLabel(camera: Equipment): string {
  return camera.releaseDate?.kind === "announcement" ? "公布日期" : "发行日期";
}

export function compareReleaseDates(a: Equipment, b: Equipment, oldestFirst: boolean): number {
  const left = a.releaseDate?.date ?? a.year?.toString();
  const right = b.releaseDate?.date ?? b.year?.toString();
  if (!left) return right ? 1 : 0;
  if (!right) return -1;
  const order = left.localeCompare(right);
  return oldestFirst ? order : -order;
}
