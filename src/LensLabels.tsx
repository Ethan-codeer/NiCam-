import type { Lens } from "./data";

const zoomSets: Record<string, { nickname: string; aperture: string; focalLengths: string[] }[]> = {
  "canon:RF": [
    { nickname: "大三元", aperture: "f/2.8", focalLengths: ["15-35", "24-70", "70-200"] },
    { nickname: "小三元", aperture: "f/4", focalLengths: ["14-35", "24-105", "70-200"] },
  ],
  "canon:EF": [
    { nickname: "大三元", aperture: "f/2.8", focalLengths: ["16-35", "17-35", "24-70", "28-70", "70-200"] },
    { nickname: "小三元", aperture: "f/4", focalLengths: ["16-35", "17-40", "24-70", "24-105", "70-200"] },
  ],
  "nikon:Z": [
    { nickname: "大三元", aperture: "f/2.8", focalLengths: ["14-24", "24-70", "70-200"] },
    { nickname: "中三元", aperture: "f/2.8", focalLengths: ["17-28", "28-75", "70-180"] },
  ],
  "nikon:F": [
    { nickname: "大三元", aperture: "f/2.8", focalLengths: ["14-24", "17-35", "24-70", "28-70", "70-200", "80-200"] },
    { nickname: "小三元", aperture: "f/4", focalLengths: ["16-35", "24-120", "70-200"] },
  ],
  "sony:A": [
    { nickname: "大三元", aperture: "f/2.8", focalLengths: ["16-35", "24-70", "70-200"] },
  ],
  "sony:E": [
    { nickname: "大三元", aperture: "f/2.8", focalLengths: ["16-35", "24-70", "70-200"] },
    { nickname: "小三元", aperture: "f/4", focalLengths: ["16-35", "20-70", "24-70", "24-105", "70-200"] },
  ],
};

export function lensLabels(lens: Lens) {
  const { name, brand, mount } = lens;
  const labels: string[] = [];
  if (brand === "canon" && /(?:f\/?|t)\s*\d+(?:\.\d+)?(?:[-–]\d+(?:\.\d+)?)?\s*L\b/i.test(name)) {
    labels.push("L 系列");
  }
  if (brand === "nikon" && mount === "Z" && /\bS\b/.test(name)) {
    labels.push("NIKKOR S-Line");
  }
  if (brand === "sony") {
    if (/\b(?:GM|G Master)\b/.test(name)) labels.push("G 大师（GM）");
    else if (/\bG\b/.test(name)) labels.push("G 镜头");
    else if (/\bZA\b/.test(name)) labels.push("蔡司 ZA");
  }

  if (lens.format === "全画幅" && (brand !== "nikon" || mount !== "F" || /\bAF-S\b/.test(name))) {
    const focal = lens.focalLength.replace(/\s|mm/g, "").replace(/[–—]/g, "-");
    const set = zoomSets[`${brand}:${mount}`]?.find(entry =>
      lens.aperture === entry.aperture && entry.focalLengths.includes(focal),
    );
    if (set) labels.push(set.nickname);
  }
  return labels;
}

export default function LensLabels({ lens }: { lens: Lens }) {
  const labels = lensLabels(lens);
  if (!labels.length) return null;
  return <div className="lens-labels">{labels.join(" · ")}</div>;
}
