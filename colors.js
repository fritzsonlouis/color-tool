"use strict";

function normalize(value) {
  const match = /^#?([a-f0-9]{3}|[a-f0-9]{6})$/i.exec(value.trim());
  if (!match) return null;
  const hex = match[1].toUpperCase();
  return "#" + (hex.length === 3 ? hex.replace(/./g, "$&$&") : hex);
}

function channels(hex) {
  const color = normalize(hex);
  if (!color) throw new TypeError("Invalid hex color");
  return color.slice(1).match(/../g).map(pair => parseInt(pair, 16));
}

function adjust(hex, percent) {
  if (!Number.isFinite(percent) || Math.abs(percent) > 100) {
    throw new RangeError("Use a percentage from -100 to 100");
  }
  const offset = Math.sign(percent) * Math.round(Math.abs(percent) * 255 / 100);
  return "#" + channels(hex).map(channel =>
    Math.max(0, Math.min(255, channel + offset)).toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}

function luminance(hex) {
  const [r, g, b] = channels(hex).map(channel => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(background, text) {
  const a = luminance(background);
  const b = luminance(text);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return {ratio, passes: ratio >= 4.5};
}

if (typeof module !== "undefined") module.exports = {normalize, adjust, contrast};
