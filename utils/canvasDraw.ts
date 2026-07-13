export const drawImageOnCanvas = (
  context: CanvasRenderingContext2D,
  img: HTMLImageElement
) => {
  const canvas = context.canvas;
  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;

  const imgWidth = img.width;
  const imgHeight = img.height;

  // We want to "cover" the canvas while maintaining aspect ratio (like background-size: cover)
  const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);

  const newWidth = imgWidth * ratio;
  const newHeight = imgHeight * ratio;

  // Center horizontally & vertically
  const offsetX = (canvasWidth - newWidth) / 2;
  const offsetY = (canvasHeight - newHeight) / 2;

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';

  context.clearRect(0, 0, canvasWidth, canvasHeight);
  context.drawImage(img, offsetX, offsetY, newWidth, newHeight);
};
