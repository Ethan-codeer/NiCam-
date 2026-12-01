import { useState } from "react";
import { Aperture } from "lucide-react";
import type { Equipment } from "./data";
import photos from "./photos.json";
import lensPhotos from "./lens-photos.json";

type Photo = {
  src: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  width: number;
  height: number;
  note?: string;
};
const photoMap: Record<string, Photo> = { ...photos, ...lensPhotos };

export function CameraArt({ camera, large = false }: { camera?: Equipment; large?: boolean }) {
  if (camera && "mount" in camera && !photoMap[camera.id]) {
    return <figure className={"camera-art lens-art " + (large ? "large" : "")}>
      <Aperture size={large ? 112 : 66} aria-hidden="true" />
      <figcaption>{camera.mount} · {camera.focalLength} · 镜头示意</figcaption>
    </figure>;
  }
  const id = camera?.id || "nikon-z8";
  const name = camera?.name || "Nikon Z 8";
  const photo = photoMap[id];
  // Keying the inner component resets loading state when a comparison slot changes model.
  return <CameraPhoto key={id} photo={photo} name={name} large={large} />;
}

function CameraPhoto({ photo, name, large }: { photo?: Photo; name: string; large: boolean }) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  return (
    <figure className={"camera-art camera-photo " + (large ? "large" : "")}>
      <div className="camera-photo-frame">
        {photo && state !== "error" ? (
          <>
            <img
              src={photo.src}
              alt={name}
              width={photo.width}
              height={photo.height}
              loading={large ? "eager" : "lazy"}
              decoding="async"
              onLoad={() => setState("loaded")}
              onError={() => setState("error")}
            />
            {state === "loading" && <span className="photo-status" role="status">正在加载 {name} 实物照片…</span>}
          </>
        ) : (
          <span className="photo-status photo-failure" role="status">{name} 实物照片暂时无法显示</span>
        )}
      </div>
      {photo && (
        <figcaption className="photo-credit">
          <a href={photo.sourceUrl} target="_blank" rel="noreferrer">照片：{photo.author}</a>
          <span aria-hidden="true"> · </span>
          <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>
          <span> · 尺寸适配 / WebP</span>
          {photo.note && <span className="photo-edition"> · {photo.note}</span>}
        </figcaption>
      )}
    </figure>
  );
}
