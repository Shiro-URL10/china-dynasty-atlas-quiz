import { territories } from "./territories.js";

function loadImage(name) {
  const image = new Image();
  const ready = new Promise((resolve, reject) => {
    image.addEventListener("load", () => resolve(image), { once: true });
    image.addEventListener("error", reject, { once: true });
  });
  image.src = new URL("./assets/" + name, import.meta.url).href;
  return ready;
}

const geography = Promise.all([loadImage("terrain.webp"), loadImage("land-mask.png")]);
const labels = [
  ["ゴビ砂漠", 105.7, 45.7, "land"],
  ["チベット高原", 88.5, 31.8, "land"],
  ["タリム盆地", 81.7, 41, "land"],
  ["ヒマラヤ山脈", 83.7, 27.8, "land"],
  ["バイカル湖", 107.4, 54.6, "land"],
  ["黄海", 124.1, 35.4, "water"],
  ["東シナ海", 128.6, 29.3, "water"],
  ["南シナ海", 115.2, 16.3, "water"],
  ["日本海", 136, 41, "water"],
  ["太平洋", 143.2, 29, "water"],
];

export class HistoryMap {
  constructor(canvas) {
    this.canvas = canvas;
    this.overlay = document.createElement("canvas");
    this.model = null;
    this.assets = null;
    this.observer = new ResizeObserver(() => this.draw());
    this.observer.observe(canvas);
    geography.then((assets) => {
      this.assets = assets;
      this.draw();
    }).catch(() => {
      const context = this.canvas.getContext("2d");
      context.fillStyle = "#f8f2e9";
      context.font = "15px sans-serif";
      context.fillText("地図画像を読み込めませんでした。", 12, 28);
    });
  }

  show(dynasty, territoryVisible, identified) {
    this.model = { dynasty, territoryVisible, identified };
    const territoryLabel = identified ? `${dynasty.realm}の最盛期（${dynasty.peak}）` : "出題中の王朝の最盛期";
    const details = territoryVisible ? `。朱色は${territoryLabel}の版図` : "。版図は非表示";
    this.canvas.setAttribute("aria-label", "中国と周辺地域の歴史地図" + details);
    this.draw();
  }

  draw() {
    const { width, height } = this.canvas.getBoundingClientRect();
    if (!width || !height || !this.model || !this.assets) return;

    const density = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    for (const canvas of [this.canvas, this.overlay]) {
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
    }

    const { dynasty, territoryVisible, identified } = this.model;
    const { rings, capital } = territories[dynasty.id];
    const [terrain, landMask] = this.assets;
    const context = this.canvas.getContext("2d");
    context.setTransform(density, 0, 0, density, 0, 0);
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#13222e";
    context.fillRect(0, 0, width, height);

    const scale = Math.min(width / 73, height / 49);
    const longitudeScale = scale * 0.81;
    const x = (longitude) => width / 2 + (longitude - 105.9) * longitudeScale;
    const y = (latitude) => height / 2 + (35.4 - latitude) * scale;
    const rasterArea = [x(44), y(73), x(164) - x(44), y(-2) - y(73)];
    context.drawImage(terrain, ...rasterArea);

    const narrow = width < 490;
    const fontFamily = '"Noto Sans CJK JP", "Hiragino Sans", system-ui, sans-serif';
    context.lineWidth = 0.75;
    context.strokeStyle = "#a7b6bf29";
    context.beginPath();
    for (let longitude = 50; longitude <= 160; longitude += 10) {
      context.moveTo(x(longitude), 0);
      context.lineTo(x(longitude), height);
    }
    for (let latitude = 0; latitude <= 70; latitude += 10) {
      context.moveTo(0, y(latitude));
      context.lineTo(width, y(latitude));
    }
    context.stroke();

    if (territoryVisible) {
      const overlayContext = this.overlay.getContext("2d");
      overlayContext.setTransform(density, 0, 0, density, 0, 0);
      overlayContext.clearRect(0, 0, width, height);
      overlayContext.beginPath();
      for (const ring of rings) {
        ring.forEach(([longitude, latitude], index) => {
          if (index === 0) overlayContext.moveTo(x(longitude), y(latitude));
          else overlayContext.lineTo(x(longitude), y(latitude));
        });
        overlayContext.closePath();
      }
      overlayContext.fillStyle = "#bc5a3acb";
      overlayContext.fill();
      overlayContext.strokeStyle = "#ffa376";
      overlayContext.lineWidth = narrow ? 1 : 1.45;
      overlayContext.lineJoin = "round";
      overlayContext.stroke();
      overlayContext.globalCompositeOperation = "destination-in";
      overlayContext.drawImage(landMask, ...rasterArea);
      overlayContext.globalCompositeOperation = "source-over";
      context.drawImage(this.overlay, 0, 0, width, height);
    }

    context.textAlign = "center";
    context.textBaseline = "middle";
    context.lineJoin = "round";
    for (const [text, longitude, latitude, type] of labels) {
      if (narrow && ["ヒマラヤ山脈", "バイカル湖", "黄海", "太平洋"].includes(text)) continue;
      const fontSize = narrow ? 10 : 12;
      context.font = `550 ${fontSize}px ${fontFamily}`;
      context.strokeStyle = "#14202ba8";
      context.lineWidth = 2.4;
      context.strokeText(text, x(longitude), y(latitude));
      context.fillStyle = type === "water" ? "#9bb7c5" : "#ded2bd";
      context.fillText(text, x(longitude), y(latitude));
    }

    context.textAlign = "left";
    context.textBaseline = "alphabetic";
    context.fillStyle = "#a5adb2";
    context.font = `500 ${narrow ? 9 : 11}px system-ui`;
    for (const longitude of [70, 90, 110, 130]) {
      context.fillText(`${longitude}°E`, x(longitude) + 4, height - 8);
    }
    if (identified && territoryVisible) {
      const [name, longitude, latitude] = capital;
      const cx = x(longitude);
      const cy = y(latitude);
      context.beginPath();
      context.arc(cx, cy, 4, 0, Math.PI * 2);
      context.fillStyle = "#fff2d4";
      context.fill();
      context.strokeStyle = "#3b2926";
      context.lineWidth = 1.5;
      context.stroke();
      context.font = `720 ${narrow ? 11 : 13}px ${fontFamily}`;
      context.lineWidth = 3;
      context.strokeText(name, cx + 8, cy - 6);
      context.fillText(name, cx + 8, cy - 6);
    }
  }
}
