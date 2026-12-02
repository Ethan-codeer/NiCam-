import { Bookmark } from "lucide-react";
import { equipmentUrl, type Equipment } from "./data";
import { referencePrice } from "./referencePrice";
import LensLabels from "./LensLabels";
import { CameraArt } from "./CameraArt";
const val = (v: number | null, unit = "") => (v === null ? "—" : `${v}${unit}`);
export default function EquipmentCard({
  c,
  saved,
  selection,
  toggleSaved,
  toggleCompare,
}: {
  c: Equipment;
  saved: string[];
  selection: string[];
  toggleSaved: (id: string) => void;
  toggleCompare: (id: string) => void;
}) {
  const price = referencePrice(c.id);
  return (
    <article className="equipment-card">
      <div className="object-image">
        <button
          className={"save " + (saved.includes(c.id) ? "active" : "")}
          aria-label={`收藏 ${c.name}`}
          onClick={() => toggleSaved(c.id)}
        >
          <Bookmark
            size={17}
            fill={saved.includes(c.id) ? "currentColor" : "none"}
          />
        </button>
        <CameraArt camera={c} />
        <a className="art-link" href={equipmentUrl(c)} aria-label={`查看 ${c.name} 器材档案`} />
      </div>
      <div className="card-copy">
        {c.verification === "pending" && (
          <span className="verification-badge">资料待核验</span>
        )}
        <span className="eyebrow">
          {c.brand} <span> / {c.year ?? "—"}</span>
        </span>
        <h3>
          <a href={equipmentUrl(c)}>{c.name}</a>
        </h3>
        <p>{c.description}</p>
        <div className="spec-chips">
          <span>{c.format}</span>
          {"mount" in c
            ? <><span>{c.mount}</span><span>{c.aperture}</span></>
            : c.digital === false ? <span>胶片相机</span> : <span>{val(c.megapixels, " MP")}</span>}
        </div>
        {"mount" in c && <LensLabels lens={c} />}
        <div className="equipment-price" title={price.detail || undefined}>人民币参考价 <strong>{price.label}</strong></div>
        <button
          className={
            "compare-add " + (selection.includes(c.id) ? "active" : "")
          }
          disabled={!selection.includes(c.id) && selection.length >= 3}
          onClick={() => toggleCompare(c.id)}
        >
          {selection.includes(c.id) ? "✓ 已加入对比" : selection.length >= 3 ? "对比已满（最多 3 件）" : "+ 加入对比"}
        </button>
      </div>
    </article>
  );
}
