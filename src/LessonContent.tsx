import exposure from "./lessons/exposure.json";
import optics from "./lessons/optics.json";
import editing from "./lessons/editing.json";
import field from "./lessons/field.json";
import illustrations from "./lessons/illustrations.json";
import type { Article } from "./data";
import "./lessons.css";

type Lesson = {
  id: string;
  sections: { title: string; paragraphs: string[] }[];
  figure: { caption: string; alt: string; labels: string[] };
};
type Credit = { author: string; license: string; licenseUrl: string; sourceUrl: string };
type Panel = { src: string; credit: Credit };
type Illustration = { panels: Panel[]; method: string };

export const lessons = new Map<string, Lesson>(
  [...exposure, ...optics, ...editing, ...field].map(lesson => [lesson.id, lesson]),
);
export const artwork = illustrations as Record<string, Illustration>;

const categories: Record<string, string> = {
  exposure: "摄影基础", aperture: "光学原理", shutter: "摄影基础", iso: "摄影基础",
  "focal-length": "光学原理", "crop-factor": "光学原理", "raw-jpeg": "器材指南",
  "white-balance": "摄影基础", histogram: "摄影基础", metering: "摄影基础",
  autofocus: "器材指南", stabilization: "器材指南", composition: "拍摄实践",
  street: "拍摄实践", portrait: "拍摄实践", landscape: "拍摄实践", color: "拍摄实践",
  "dynamic-range": "摄影基础", "contact-sheet": "拍摄实践", "camera-choice": "器材指南",
};

export function articleCategory(id: string) {
  return categories[id] ?? "摄影基础";
}

export function readingMinutes(article: Article) {
  const paragraphs = lessons.get(article.id)?.sections.flatMap(section => section.paragraphs) ?? article.body;
  return Math.max(1, Math.ceil(paragraphs.join("").length / 330));
}

export default function LessonContent({ article }: { article: Article }) {
  const lesson = lessons.get(article.id);
  const illustration = artwork[article.id];
  if (!lesson || !illustration) return <>{article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>;

  const sectionId = (index: number) => `lesson-${article.id}-${index + 1}`;
  const credits = [...new Map(illustration.panels.map(panel => [panel.credit.sourceUrl, panel.credit])).values()];

  return <>
    <nav className="lesson-toc" aria-label="文章目录">
      <strong>文章目录</strong>
      <ul>{lesson.sections.map((section, index) => (
        <li key={sectionId(index)}>
          <a href={`#${sectionId(index)}`} onClick={event => {
            event.preventDefault();
            document.getElementById(sectionId(index))?.scrollIntoView({ block: "start" });
            document.getElementById(sectionId(index))?.focus({ preventScroll: true });
          }}>{section.title}</a>
        </li>
      ))}</ul>
    </nav>
    <figure className="lesson-figure">
      <div className={`lesson-panels lesson-panels-${illustration.panels.length}`}>
        {illustration.panels.map((panel, index) => (
          <div className="lesson-panel" key={panel.src}>
            <a href={panel.src} target="_blank" rel="noreferrer" aria-label={`查看大图：${lesson.figure.labels[index]}`}>
              <img src={panel.src} alt={`${lesson.figure.alt}，${lesson.figure.labels[index]}`} decoding="async" />
            </a>
            <span>{lesson.figure.labels[index]}</span>
          </div>
        ))}
      </div>
      <figcaption>
        <p>{lesson.figure.caption}</p>
        <small>{illustration.method}。{credits.map((credit, index) => (
          <span key={credit.sourceUrl}>
            {index > 0 ? "；" : "　"}
            <a href={credit.sourceUrl} target="_blank" rel="noreferrer">{credit.author} · 原图</a>
            {" / "}
            <a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a>
          </span>
        ))}</small>
      </figcaption>
    </figure>
    <div className="lesson-prose">
      {lesson.sections.map((section, index) => (
        <section aria-labelledby={sectionId(index)} key={sectionId(index)}>
          <h2 id={sectionId(index)} tabIndex={-1}>{section.title}</h2>
          {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
        </section>
      ))}
    </div>
  </>;
}
