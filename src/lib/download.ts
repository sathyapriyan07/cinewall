import JSZip from "jszip";
import { saveAs } from "file-saver";

export type Resolution = "1080p" | "4k" | "720p";

export const getImageByResolution = (path: string, resolution: Resolution) => {
  const base = "https://image.tmdb.org/t/p/";

  switch (resolution) {
    case "1080p":
      return `${base}w1280${path}`;
    case "4k":
      return `${base}original${path}`;
    default:
      return `${base}w780${path}`;
  }
};

export const generateFileName = (title: string, img: any, index: number) => {
  const cleanTitle = title.replace(/[^a-z0-9]/gi, "-").toLowerCase();
  const resolution = img.width && img.height ? `${img.width}x${img.height}` : "original";
  const type = img.type || "wallpaper";
  const extension = type === 'logo' ? 'png' : 'jpg';

  return `${cleanTitle}-${type}-${resolution}-${index + 1}.${extension}`;
};

export const generateLogoFileName = (title: string, logo: any) => {
  const cleanTitle = title.replace(/[^a-z0-9]/gi, "-").toLowerCase();
  const resolution = logo.width && logo.height ? `${logo.width}x${logo.height}` : "original";
  return `${cleanTitle}-logo-${resolution}.png`;
};

export const downloadImage = async (url: string, filename: string) => {
  try {
    // Use our proxy to avoid CORS issues
    const proxyUrl = `/api/download?url=${encodeURIComponent(url)}`;
    const response = await fetch(proxyUrl);
    if (!response.ok) throw new Error("Download failed");
    
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = blobUrl;
    link.download = filename;

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    window.URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error("Download failed:", error);
  }
};

export const downloadZip = async (images: any[], mediaTitle: string, onProgress?: (current: number, total: number) => void) => {
  const zip = new JSZip();
  const folder = zip.folder(mediaTitle.replace(/\s+/g, "-"));

  if (!folder) return;

  let completed = 0;
  const total = images.length;

  await Promise.allSettled(
    images.map(async (img, index) => {
      try {
        const proxyUrl = `/api/download?url=${encodeURIComponent(img.url)}`;
        const res = await fetch(proxyUrl);
        if (!res.ok) throw new Error(`Failed to fetch image ${index}`);
        
        const blob = await res.blob();
        const filename = generateFileName(mediaTitle, img, index);
        folder.file(filename, blob);
        
        completed++;
        if (onProgress) onProgress(completed, total);
      } catch (err) {
        console.error(`Error downloading image ${index}:`, err);
      }
    })
  );

  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, `${mediaTitle.replace(/\s+/g, "-")}-wallpapers.zip`);
};
