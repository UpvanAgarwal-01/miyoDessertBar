import { useState, useEffect } from "react";

export function useImageSequence(frameCount: number, sequencePath: string) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const loadImages = async () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, "0");

        img.onload = () => {
          loadedCount++;
          setProgress(Math.round((loadedCount / frameCount) * 100));
          if (loadedCount === frameCount) {
            setIsLoaded(true);
          }
        };

        img.onerror = () => {
          loadedCount++;
          setProgress(Math.round((loadedCount / frameCount) * 100));
          if (loadedCount === frameCount) {
            setIsLoaded(true);
          }
        };

        img.src = `${sequencePath}/ezgif-frame-${paddedIndex}.jpg`;

        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    loadImages();
  }, [frameCount, sequencePath]);

  return { images, progress, isLoaded };
}
