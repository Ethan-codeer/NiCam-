import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cameras, equipment, equipmentMatches, equipmentUrl, lenses } from "./data";
import rawPrices from "./equipment-prices.json";
import lensPhotos from "./lens-photos.json";
import lensSourcePhotos from "./lens-source-photos.json";
import { normalizeCompareIds } from "./compareSelection";
import { referencePrice, type ReferencePrice } from "./referencePrice";
import SpecificationSheet from "./SpecificationSheet";
import { lensLabels } from "./LensLabels";

describe("lens catalog", () => {
  it("resolves real models and equivalent model-code spellings throughout the catalog", () => {
    expect(new Set(equipment.map(item => item.id)).size).toBe(equipment.length);
    const lens = lenses.find(item => item.model === "SEL-2470GM2")!;
    expect(lens).toBeDefined();
    expect(equipmentMatches(lens, "SEL2470GM2")).toBe(true);
    expect(equipmentMatches(lens, "24–70 mm F/2.8")).toBe(true);
    expect(equipmentUrl(lens)).toBe(`#/lens/${lens.id}`);
    expect(normalizeCompareIds([lens.id, cameras[0].id])).toEqual([lens.id, cameras[0].id]);
    const markup = renderToStaticMarkup(<SpecificationSheet camera={lens} />);
    expect(markup).toContain("镜头卡口");
    expect(markup).toContain("最大光圈");
    expect(markup).toContain(lens.sourceUrl);
    expect(markup).not.toContain("有效像素");
  });

  it("labels manufacturer series and established zoom sets on matching lenses", () => {
    const labels = (id: string) => lensLabels(lenses.find(lens => lens.id === id)!);
    expect(labels("canon-lens-ef424")).toEqual(["L 系列", "大三元"]);
    expect(labels("canon-lens-rf509")).toEqual(["L 系列", "小三元"]);
    expect(labels("nikon-lens-z-nikkor-z-14-24mm-f-2-8-s")).toEqual(["NIKKOR S-Line", "大三元"]);
    expect(labels("nikon-lens-z-nikkor-z-17-28mm-f-2-8")).toEqual(["中三元"]);
    expect(labels("sony-lens-sel-2470gm2")).toEqual(["G 大师（GM）", "大三元"]);
    expect(labels("sony-lens-sal1635z2")).toEqual(["蔡司 ZA", "大三元"]);
    expect(labels("sony-lens-sel2070g")).toEqual(["G 镜头", "小三元"]);
    expect(labels("sony-lens-sel-70200g2")).toEqual(["G 镜头", "小三元"]);
    expect(labels("sony-lens-sel-p18105g")).toEqual(["G 镜头"]);
    expect(labels("canon-lens-rf490")).toEqual([]);
  });

  it("provides linked, attributed data for each listed lens", () => {
    const ids = new Set(lenses.map(lens => lens.id));
    expect(new Set(lenses.map(lens => lens.brand))).toEqual(new Set(["canon", "nikon", "sony"]));
    for (const lens of lenses) {
      expect(lens.specGroups?.[0].rows.map(row => row.label), lens.id).toContain("镜头卡口");
      expect(lens.sourceUrl).toMatch(/^https:\/\//);
    }
    const imageUrls = new Set<string>();
    for (const [id, photo] of Object.entries(lensSourcePhotos)) {
      expect(ids.has(id), id).toBe(true);
      expect(photo.src, id).toMatch(/^https:\/\//);
      expect(photo.sourceUrl, id).toMatch(/^https:\/\//);
      expect(photo.author, id).toBeTruthy();
      expect(imageUrls.has(photo.src), id).toBe(false);
      imageUrls.add(photo.src);
    }
    for (const [id, photo] of Object.entries(lensPhotos)) {
      expect(ids.has(id), id).toBe(true);
      expect(existsSync(`public${photo.src}`), id).toBe(true);
      expect(photo.author, id).toBeTruthy();
      expect(photo.licenseUrl, id).toMatch(/^https:\/\//);
    }
  });

  it("formats sourced CNY prices and conversion ranges without inventing missing amounts", () => {
    const ids = new Set(equipment.map(item => item.id));
    const prices: Record<string, ReferencePrice> = rawPrices as Record<string, ReferencePrice>;
    for (const [id, price] of Object.entries(prices)) {
      expect(ids.has(id), id).toBe(true);
      expect(price.amount, id).toBeGreaterThan(0);
      expect(referencePrice(id).sourceUrl, id).toMatch(/^https:\/\//);
      if (price.maxAmount) expect(price.maxAmount, id).toBeGreaterThan(price.amount);
    }
    expect(cameras.every(camera => prices[camera.id])).toBe(true);
    expect(referencePrice("hasselblad-x2d").label).toContain("54,900");
    expect(referencePrice("hasselblad-x2d").converted).toBe(false);
    const rangeId = Object.keys(prices).find(id => prices[id].currency === "USD" && prices[id].maxAmount)!;
    expect(referencePrice(rangeId).label).toMatch(/^约 .+–.+/);
    expect(referencePrice(rangeId).detail).toContain("中间价");
    expect(referencePrice("missing").label).toBe("暂无可核实价格");
  });
});
