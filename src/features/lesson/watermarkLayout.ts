/**
 * Layout des Video-Wasserzeichens (ProtectedPlayerViewController.layoutWatermark), ohne React Native,
 * damit es sich testen lässt.
 */
export type Corner = 'topTrailing' | 'bottomLeading' | 'bottomTrailing';

export interface WatermarkPosition {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

/** Sichtbare Videofläche: 16:9 eingepasst (alle Lernvideos sind 16:9). */
export function videoRect(width: number, height: number) {
  const scale = Math.min(width / 16, height / 9);
  const w = 16 * scale;
  const h = 9 * scale;
  return { x: (width - w) / 2, y: (height - h) / 2, w, h };
}

/** Position je Ecke, gemessen an der Videofläche (layoutWatermark). */
export function watermarkPlacement(
  corner: Corner,
  screen: { width: number; height: number },
  insets: { top: number; bottom: number; left: number; right: number },
): WatermarkPosition {
  const v = videoRect(screen.width, screen.height);
  const horizontal = Math.max(v.w * 0.02, 10);
  const topMargin = Math.max(v.h * 0.08, 32);
  const bottomMargin = Math.max(v.h * 0.16, 60);
  const minX = Math.max(v.x + horizontal, insets.left + 12);
  const maxX = Math.min(v.x + v.w - horizontal, screen.width - insets.right - 12);
  const topY = Math.max(v.y + topMargin, insets.top + 8);
  const bottomEdge = Math.min(v.y + v.h - bottomMargin, screen.height - insets.bottom - 8);
  const right = Math.round(screen.width - maxX);
  const bottom = Math.round(screen.height - bottomEdge);
  switch (corner) {
    case 'topTrailing':
      return { top: Math.round(topY), right };
    case 'bottomLeading':
      return { bottom, left: Math.round(minX) };
    case 'bottomTrailing':
      return { bottom, right };
  }
}

