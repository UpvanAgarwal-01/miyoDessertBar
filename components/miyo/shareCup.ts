import { display, hand, sans, serif } from "@/components/fonts";
import { TOPPING_SPOTS, toppingById } from "@/components/miyo/cup";

export type ShareCup = {
  flavor: string;
  flavorImage: string;
  /** The flavour's colour as "r,g,b", the way the flavour list stores it */
  tint: string;
  toppings: readonly string[];
  grams: number;
};

// Story size, so it drops straight into an Instagram or WhatsApp story
const W = 1080;
const H = 1920;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/** Split text into lines that fit `max` pixels wide */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > max && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Draws the visitor's cup as a story-sized JPEG they can share or save */
export async function makeShareImage(cup: ShareCup): Promise<Blob> {
  const fam = (f: { style: { fontFamily: string } }) => f.style.fontFamily;
  await Promise.all(
    [`120px ${fam(serif)}`, `italic 120px ${fam(serif)}`, `90px ${fam(display)}`, `700 40px ${fam(sans)}`, `700 60px ${fam(hand)}`].map((f) =>
      document.fonts.load(f).catch(() => undefined)
    )
  );
  const picked = cup.toppings.map(toppingById).filter((t): t is NonNullable<typeof t> => Boolean(t)).slice(0, TOPPING_SPOTS.length);
  const [logo, base, ...icons] = await Promise.all([
    loadImage("/brand/miyo-logo-white.webp"),
    loadImage(cup.flavorImage),
    ...picked.map((t) => loadImage(t.icon)),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Night-black card with the flavour's colour glowing up from behind the cup
  ctx.fillStyle = "#0b0b0b";
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, 1250, 40, W / 2, 1250, 900);
  glow.addColorStop(0, `rgb(${cup.tint})`);
  glow.addColorStop(1, "rgba(11,11,11,0)");
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;

  // Logo
  const logoW = 340;
  ctx.drawImage(logo, (W - logoW) / 2, 110, logoW, (logo.height / logo.width) * logoW);

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // "my cup" note and the flavour's name
  ctx.fillStyle = "#f9a8d4";
  ctx.font = `700 60px ${fam(hand)}`;
  ctx.fillText("built my own cup of", W / 2, 400);
  ctx.fillStyle = "#ffffff";
  ctx.font = `italic 128px ${fam(serif)}`;
  const titleLines = wrap(ctx, cup.flavor, W - 140);
  titleLines.forEach((l, i) => ctx.fillText(l, W / 2, 520 + i * 120));
  let y = 520 + (titleLines.length - 1) * 120 + 70;

  // What's on it
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = `700 34px ${fam(sans)}`;
  const list = picked.length ? `Loaded with ${picked.map((t) => t.name).join("\u00a0· ")}` : "Just the base, no toppings";
  const listLines = wrap(ctx, list.toUpperCase(), W - 180).slice(0, 3);
  listLines.forEach((l, i) => ctx.fillText(l, W / 2, y + i * 48));
  y += listLines.length * 48;

  // The cup, with the toppings where the builder put them
  const boxW = 620;
  const boxH = boxW * (4 / 3);
  const boxX = (W - boxW) / 2;
  const boxY = Math.max(y + 30, 1640 - boxH - 40);
  const scale = Math.min(boxW / base.width, boxH / base.height);
  const bw = base.width * scale;
  const bh = base.height * scale;
  ctx.drawImage(base, boxX + (boxW - bw) / 2, boxY + boxH - bh, bw, bh);
  icons.forEach((icon, i) => {
    const [l, t] = TOPPING_SPOTS[i];
    const size = boxW * 0.16;
    ctx.save();
    ctx.translate(boxX + (l / 100) * boxW, boxY + (t / 100) * boxH + size / 2);
    ctx.rotate(((i % 2 ? 1 : -1) * 12 * Math.PI) / 180);
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 6;
    ctx.drawImage(icon, -size / 2, -size / 2, size, size);
    ctx.restore();
  });

  // The scale
  ctx.fillStyle = "#fde047";
  ctx.font = `92px ${fam(display)}`;
  ctx.fillText(`${cup.grams}G ON THE SCALE`, W / 2, 1745);

  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = `700 32px ${fam(sans)}`;
  ctx.fillText("@MIYODESSERTBAR  ·  BANDRA WEST, MUMBAI", W / 2, 1830);

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Couldn't draw the cup"))), "image/jpeg", 0.9)
  );
}

export const shareFileName = (flavor: string) => `my-miyo-${flavor.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;
