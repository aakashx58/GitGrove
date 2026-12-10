import { BIOMES } from '@/src/domain/garden/constants';
import type { BiomeId, GardenPayload } from '@/src/domain/garden/entities';

export async function exportGardenPng(
  svgElement: SVGSVGElement,
  data: GardenPayload,
  biome: BiomeId,
  isDark: boolean
): Promise<void> {
  const theme = BIOMES[biome];
  const clone = svgElement.cloneNode(true) as SVGSVGElement;

  const viewBox = svgElement.viewBox.baseVal;
  const vbWidth = viewBox && viewBox.width > 0 ? viewBox.width : 720;
  const vbHeight = viewBox && viewBox.height > 0 ? viewBox.height : 450;

  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(vbWidth));
  clone.setAttribute('height', String(vbHeight));

  // Ensure SVG text elements carry explicit fill colors when rendered standalone
  const textFill = isDark ? '#A1A1AA' : '#64748B';
  clone.querySelectorAll('text').forEach((el) => {
    el.setAttribute('fill', textFill);
    el.setAttribute(
      'font-family',
      'Plus Jakarta Sans, system-ui, -apple-system, sans-serif'
    );
  });

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], {
    type: 'image/svg+xml;charset=utf-8',
  });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to rasterize garden SVG'));
      image.src = svgUrl;
    });

    const width = 1600;
    const height = 1040;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    // Background
    ctx.fillStyle = isDark ? '#000000' : '#F8FAFC';
    ctx.fillRect(0, 0, width, height);

    // Subtle outer frame
    ctx.strokeStyle = isDark ? '#262626' : '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, width - 96, height - 96);

    // Header text
    ctx.fillStyle = isDark ? '#F4F4F5' : '#0F172A';
    ctx.font =
      '700 42px Plus Jakarta Sans, system-ui, -apple-system, sans-serif';
    ctx.fillText(`${data.profile.name} (@${data.profile.login})`, 88, 124);

    ctx.fillStyle = isDark ? '#A1A1AA' : '#475569';
    ctx.font =
      '500 22px Plus Jakarta Sans, system-ui, -apple-system, sans-serif';
    const periodLabel = data.year === 'last' ? 'Last 12 Months' : data.year;
    ctx.fillText(`GitGrove  ·  ${theme.name}  ·  ${periodLabel}`, 88, 162);

    // Stats strip on right side of header
    ctx.textAlign = 'right';
    ctx.fillStyle = isDark ? '#34D399' : theme.accentHex;
    ctx.font =
      '700 40px Plus Jakarta Sans, system-ui, -apple-system, sans-serif';
    ctx.fillText(
      data.stats.totalContributions.toLocaleString(),
      width - 88,
      124
    );

    ctx.fillStyle = isDark ? '#A1A1AA' : '#64748B';
    ctx.font =
      '500 18px Plus Jakarta Sans, system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `${data.stats.activeDays} active days  ·  ${data.stats.longestStreak}-day longest streak`,
      width - 88,
      158
    );
    ctx.textAlign = 'left';

    // Divider
    ctx.strokeStyle = isDark ? '#262626' : '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(88, 194);
    ctx.lineTo(width - 88, 194);
    ctx.stroke();

    // Draw Garden SVG centered inside main area
    const maxDrawW = width - 176;
    const maxDrawH = height - 300;
    const scale = Math.min(maxDrawW / vbWidth, maxDrawH / vbHeight);
    const drawW = vbWidth * scale;
    const drawH = vbHeight * scale;
    const drawX = (width - drawW) / 2;
    const drawY = 220 + (maxDrawH - drawH) / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    // Footer legend
    ctx.fillStyle = isDark ? '#737373' : '#64748B';
    ctx.font =
      '500 18px Plus Jakarta Sans, system-ui, -apple-system, sans-serif';
    ctx.fillText('gitgrove.app', 88, height - 78);

    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `gitgrove-${data.profile.login}-${data.year}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
