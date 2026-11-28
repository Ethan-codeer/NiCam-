import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { articles } from "./data";
import LessonContent, { artwork, lessons } from "./LessonContent";

describe("illustrated photography lessons", () => {
  it("provides every article with expanded sections and locally served, attributed photos", () => {
    expect([...lessons.keys()].sort()).toEqual(articles.map(article => article.id).sort());
    for (const article of articles) {
      const lesson = lessons.get(article.id)!;
      expect(lesson.sections.length, article.id).toBeGreaterThanOrEqual(5);
      expect(lesson.sections.flatMap(section => section.paragraphs).join("").length, article.id).toBeGreaterThan(900);
      const illustration = artwork[article.id];
      expect(illustration.panels.length, article.id).toBeGreaterThan(0);
      expect(illustration.panels.length, article.id).toBe(lesson.figure.labels.length);
      for (const panel of illustration.panels) {
        expect(existsSync(new URL("../public" + panel.src, import.meta.url)), panel.src).toBe(true);
        expect(panel.credit.author.length).toBeGreaterThan(0);
        expect(new URL(panel.credit.sourceUrl).protocol).toBe("https:");
        expect(new URL(panel.credit.licenseUrl).protocol).toBe("https:");
      }
    }
  });

  it("renders the three white-balance panels, article navigation and photo credits", () => {
    const article = articles.find(entry => entry.id === "white-balance")!;
    const html = renderToStaticMarkup(<LessonContent article={article} />);
    expect(html).toContain("文章目录");
    expect(html.match(/<img /g)).toHaveLength(3);
    expect(html).toContain("色温效果为示意");
    expect(html).toContain("creativecommons.org");
  });
});
