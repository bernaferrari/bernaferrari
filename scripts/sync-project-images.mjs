import { mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const directory = fileURLToPath(new URL("../public/work/", import.meta.url));
const raw = "https://raw.githubusercontent.com/bernaferrari/";
const from = (repo, path) => `${raw}${repo}/HEAD/${path}`;

// The hero isolates the phone and the raised key from Calcula's portrait store art.
async function calculaKeypad(image) {
  const card = await image.resize(720, 1280).png().toBuffer();
  const keypad = await sharp(card).extract({ left: 0, top: 390, width: 720, height: 890 }).png().toBuffer();
  const silhouette = Buffer.from(`<svg width="720" height="890" viewBox="0 0 340 420" preserveAspectRatio="none">
    <rect x="48" y="25" width="244" height="430" rx="19" fill="white"/>
    <rect x="12" y="225" width="100" height="93" rx="13" transform="rotate(-5 62 271)" fill="white"/>
  </svg>`);
  return sharp(keypad).composite([{ input: silhouette, blend: "dest-in" }]).webp({ quality: 94 }).toBuffer();
}

// Each entry points to the publisher's artwork on its default branch.
const images = [
  ...["calcula", "wordkeep", "keepout", "quietguard", "changedetection", "sdkmonitor", "wifi-weakspot", "lumina"].map((slug) => [
    "reforge-icons", `${slug}-icon.png`, from("kotlin-reforge", `public/${slug}/icon.png`),
    (image) => image.resize({ width: 128, withoutEnlargement: true }).png().toBuffer(),
  ]),
  ["multi-diff", "multidiff.png", from("multi-diff", "assets/header.png")],
  ["figma-to-code", "figmatocode.png", from("FigmaToCode", "assets/git_preview.png")],
  ["emoji-slider", "emojislider.png", from("EmojiSlider", "assets/header.png")],
  ["rport", "rport-dark.png", from("R-rust", "website/public/examples/loess-dark.png")],
  ["screenshot-studio", "screenshot-studio-before-after.jpg", from("screenshot-studio", "docs/images/before-after.jpg")],
  ["sdk-monitor", "sdkmonitor.jpg", from("SDKMonitor", "store-listing/en-US/readme/header.jpg")],
  ["change-detection", "changedetection.jpg", from("ChangeDetection", "store-listing/en-US/readme/banner.jpg")],
  ["kotlin-reforge", "kotlin-reforge-before-after.webp", from("kotlin-reforge", "public/keepout/before-after.webp")],
  ["wordkeep-preview", "wordkeep-preview.webp", from("kotlin-reforge", "public/wordkeep/hero.webp")],
  ["quietguard-comparison", "quietguard-comparison.webp", from("kotlin-reforge", "public/quietguard/before-after.webp")],
  ["sdk-monitor-comparison", "sdk-monitor-comparison.webp", from("kotlin-reforge", "public/sdkmonitor/before-after.webp")],
  ["change-detection-detail", "change-detection-detail.webp", from("kotlin-reforge", "public/changedetection/what-changed.webp")],
  ["lumina-detail", "lumina-detail.webp", from("kotlin-reforge", "public/lumina/big-screen.webp")],
  ["quietguard", "quietguard.webp", from("kotlin-reforge", "public/quietguard/hero.webp")],
  ["wifi-weakspot", "wifi-weakspot.webp", from("kotlin-reforge", "public/wifi-weakspot/channels.webp")],
  ["lumina", "lumina.webp", from("kotlin-reforge", "public/lumina/hero.webp")],
  ["tone-desk", "tone-desk.webp", from("bernaferrari.github.io", "showcase/tone-desk/studio-preview.webp")],
  ["diagonal-wipe-icon", "diagonal-wipe-icon.webp", from("diagonal-wipe-icon", "assets/animated-icons.webp")],
  ["gradle", "gradle-web.jpg", from("GradleKotlinConverter", "assets/web-screenshot.png"),
    (image) => image.jpeg({ quality: 90 }).toBuffer()],
  ["pngsmith", "pngsmith-app.webp", from("PNGSmith", "docs/assets/compression-preview-dark.png"),
    (image) => image.webp({ quality: 90 }).toBuffer()],
  ["cash-balancer", "cash-balancer.webp", from("bernaferrari.github.io", "showcase/cash-balancer/preview.png"),
    (image) => image.resize({ width: 900, withoutEnlargement: true }).webp({ quality: 87 }).toBuffer()],
  ["wordkeep", "wordkeep-comparison.webp", from("kotlin-reforge", "public/wordkeep/before-after.webp"),
    (image) => image.extract({ left: 1210, top: 230, width: 1090, height: 1030 }).webp({ quality: 89 }).toBuffer()],
  ["calcula", "calcula-keypad.webp", from("calcula", "store-listing/en-US/phone/phone-01-every-key.jpg"), calculaKeypad],
];

async function getUpdate([name, file, url, render]) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(45_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
    const original = Buffer.from(await response.arrayBuffer());
    const image = sharp(original, { failOn: "warning" });
    const bytes = render ? await render(image) : original;
    const output = sharp(bytes, { failOn: "warning" });
    const { format } = await output.metadata();
    const extension = format === "jpeg" ? "jpg" : format;
    if (!file.endsWith(`.${extension}`)) throw new Error(`Unexpected image format: ${format}`);
    await output.stats(); // Decode before replacing a working image.
    const existing = await readFile(join(directory, file)).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    });
    return existing?.equals(bytes) ? null : { file, bytes };
  } catch (error) {
    throw new Error(`${name}: ${error.message}`, { cause: error });
  }
}

const args = process.argv.slice(2);
const names = args.filter((arg) => arg !== "--check");
if (args.includes("--help")) {
  console.log("pnpm images:sync [--check] [project ...]\nProjects:", [...new Set(images.map(([name]) => name))].join(", "));
} else {
  for (const name of names) {
    if (!images.some(([id]) => id === name)) throw new Error(`Unknown project: ${name}. See --help.`);
  }
  const selected = images.filter(([name]) => !names.length || names.includes(name));
  const updates = (await Promise.all(selected.map(getUpdate))).filter(Boolean);
  if (updates.length === 0) {
    console.log("Project images are current.");
  } else if (args.includes("--check")) {
    console.log("Updates available:", updates.map(({ file }) => file).join(", "));
    process.exitCode = 1;
  } else {
    const temporary = await mkdtemp(join(directory, ".sync-"));
    try {
      for (const { file, bytes } of updates) {
        await writeFile(join(temporary, file), bytes);
        await rename(join(temporary, file), join(directory, file));
        console.log("Updated", file);
      }
    } finally {
      await rm(temporary, { recursive: true, force: true });
    }
  }
}
