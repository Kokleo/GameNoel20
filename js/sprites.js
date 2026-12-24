import {
  S2_SLEIGH_STYLES,
  S2_SANTA_COATS,
  S2_SANTA_HATS,
  S2_SANTA_FACES,
  S2_SANTA_SCARVES,
  S2_DEER_FURS,
  S2_ANTLERS,
  S2_DEER_EYES,
} from './catalog.js';
// Canvas drawing routines for GameNoel 4

function drawStarPolygon(ctx, cx, cy, spikes, outerR, innerR, fill, stroke = null) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

export function drawSnowflake(ctx, size, color = '#ffffff', outlineColor = null, outlineExtra = 2.2) {
  ctx.save();
  const r = size * 0.5;
  const lw = Math.max(1.2, size * 0.09);
  ctx.lineCap = 'round';
  if (outlineColor) {
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = lw + outlineExtra;
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, -r); ctx.lineTo(0, r);
      ctx.moveTo(-r * 0.35, -r * 0.52); ctx.lineTo(0, -r * 0.25); ctx.lineTo(r * 0.35, -r * 0.52);
      ctx.moveTo(-r * 0.35, r * 0.52); ctx.lineTo(0, r * 0.25); ctx.lineTo(r * 0.35, r * 0.52);
      ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.lineCap = 'round';
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(0, r);
    ctx.moveTo(-r * 0.35, -r * 0.52); ctx.lineTo(0, -r * 0.25); ctx.lineTo(r * 0.35, -r * 0.52);
    ctx.moveTo(-r * 0.35, r * 0.52); ctx.lineTo(0, r * 0.25); ctx.lineTo(r * 0.35, r * 0.52);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPrize(ctx, prizeId) {
  ctx.save();
  if (prizeId === 'robot') {
    ctx.fillStyle = '#cfd8dc'; ctx.strokeStyle = '#455a64'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-24, -18, 48, 42, 8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, -30); ctx.stroke();
    ctx.fillStyle = '#ef5350'; ctx.beginPath(); ctx.arc(0, -32, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00e5ff'; ctx.fillRect(-14, -8, 10, 8); ctx.fillRect(4, -8, 10, 8);
    ctx.fillStyle = '#ffd54f'; ctx.fillRect(-14, 8, 28, 7);
  } else if (prizeId === 'ipad') {
    ctx.fillStyle = '#263238'; ctx.beginPath(); ctx.roundRect(-26, -34, 52, 68, 7); ctx.fill();
    ctx.fillStyle = '#4fc3f7'; ctx.fillRect(-21, -26, 42, 52);
    drawStarPolygon(ctx, 0, 0, 5, 11, 5, '#ffd54f');
  } else if (prizeId === 'iphone') {
    ctx.fillStyle = '#1c252c'; ctx.beginPath(); ctx.roundRect(-18, -34, 36, 68, 8); ctx.fill();
    ctx.fillStyle = '#e8f5e9'; ctx.fillRect(-14, -25, 28, 50);
    ctx.fillStyle = '#c62828'; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd54f'; ctx.fillRect(-14, -3, 28, 6);
  } else {
    ctx.fillStyle = '#37474f'; ctx.beginPath(); ctx.roundRect(-30, -15, 60, 30, 14); ctx.fill();
    ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(-16, 0, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ef5350'; ctx.beginPath(); ctx.arc(15, -4, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4fc3f7'; ctx.beginPath(); ctx.arc(21, 3, 3.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawStage1BgProps(ctx, w, h) {
  const drawMiniHouse = (x, y, wall, roof) => {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = wall; ctx.fillRect(-16, -12, 32, 20);
    ctx.fillStyle = roof;
    ctx.beginPath(); ctx.moveTo(-22, -10); ctx.lineTo(0, -26); ctx.lineTo(22, -10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff8e1';
    ctx.beginPath(); ctx.moveTo(-18, -12); ctx.lineTo(0, -24); ctx.lineTo(18, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe082'; ctx.fillRect(-10, -5, 6, 6); ctx.fillRect(4, -5, 6, 6);
    ctx.fillStyle = '#5d4037'; ctx.fillRect(-3, -1, 6, 9);
    ctx.restore();
  };

  const drawMiniTree = (x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * 2.0, s * 2.0);
    ctx.fillStyle = '#a1887f'; ctx.fillRect(-3, 8, 6, 10);
    ctx.fillStyle = '#66bb6a';
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(-16, 0); ctx.lineTo(16, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(-20, 10); ctx.lineTo(20, 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8f5e9';
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(-8, -12); ctx.lineTo(8, -12); ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  drawMiniTree(92, h * 0.64, 0.92);
  drawMiniTree(136, h * 0.67, 0.72);
  drawMiniTree(w - 96, h * 0.66, 0.88);
  drawMiniTree(w - 46, h * 0.64, 0.76);
  drawMiniHouse(48, h * 0.635, '#fff8e1', '#d32f2f');
  drawMiniHouse(w - 142, h * 0.66, '#e3f2fd', '#1565c0');
}

export function drawStage1SimpleSnowman(ctx, x, y, scale = 1.1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(20, 45, 72, 0.18)';
  ctx.beginPath(); ctx.ellipse(0, 30, 22, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#b9d4ea'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, 14, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -10, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e53935';
  ctx.beginPath(); ctx.roundRect(-12, -1, 24, 5, 2.5); ctx.fill();
  ctx.beginPath(); ctx.roundRect(4, 1, 5, 11, 2); ctx.fill();
  ctx.fillStyle = '#263238';
  ctx.beginPath(); ctx.arc(-4.5, -13, 1.8, 0, Math.PI * 2); ctx.arc(4.5, -13, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fb8c00';
  ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(10, -9); ctx.lineTo(0, -7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#263238'; ctx.fillRect(-13, -23, 26, 3.5); ctx.fillRect(-8, -36, 16, 14);
  ctx.fillStyle = '#e53935'; ctx.fillRect(-8, -26, 16, 3);
  ctx.restore();
}

function drawCandyItem(ctx, v) {
  ctx.save();
  if (v.kind === 'snowflake') {
    drawSnowflake(ctx, v.size * 1.9, v.accent, '#f48fb1');
    ctx.fillStyle = v.color; ctx.strokeStyle = '#f48fb1'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (v.kind === 'cane') {
    ctx.lineCap = 'round';
    // Clear light-pink outline so white candy cane pops against sky & snow
    ctx.strokeStyle = '#f06292'; ctx.lineWidth = 9.5;
    ctx.beginPath(); ctx.moveTo(-4, 16); ctx.lineTo(-4, -5); ctx.arc(4, -5, 8, Math.PI, 0, false); ctx.stroke();
    ctx.strokeStyle = v.color; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(-4, 16); ctx.lineTo(-4, -5); ctx.arc(4, -5, 8, Math.PI, 0, false); ctx.stroke();
    ctx.strokeStyle = v.accent; ctx.lineWidth = 2.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(-4, 16); ctx.lineTo(-4, -5); ctx.arc(4, -5, 8, Math.PI, 0, false); ctx.stroke();
    ctx.setLineDash([]);
  } else if (v.kind === 'lollipop' || v.kind === 'cotton') {
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#558b2f'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, 20); ctx.stroke();
    ctx.strokeStyle = '#f5f5f5'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, 20); ctx.stroke();
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.arc(0, -3, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = v.kind === 'cotton' ? '#d81b60' : '#b71c1c'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = v.accent; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -3, 6.5, 0, Math.PI * 2); ctx.stroke();
  } else if (v.kind === 'choco') {
    // Rectangular chocolate bar with thick, crisp square divider lines
    ctx.rotate(-0.22);
    ctx.fillStyle = '#5d4037'; ctx.strokeStyle = '#3e2723'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-14, -7, 28, 14, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8d6e63';
    for (let col = 0; col < 4; col++) {
      const bx = -12.2 + col * 6.4;
      ctx.fillRect(bx, -5.2, 4.4, 4.0);
      ctx.fillRect(bx, 1.2, 4.4, 4.0);
    }
    // Thick dark grid dividers between scored squares (2x clearer)
    ctx.strokeStyle = '#2d1a14'; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-13.2, 0); ctx.lineTo(7.2, 0);
    ctx.moveTo(-6.8, -6.5); ctx.lineTo(-6.8, 6.5);
    ctx.moveTo(-0.4, -6.5); ctx.lineTo(-0.4, 6.5);
    ctx.moveTo(6.0, -6.5); ctx.lineTo(6.0, 6.5);
    ctx.stroke();
    // Small gold foil wrapper accent on right end
    ctx.fillStyle = v.accent; ctx.strokeStyle = '#c68400'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(7, -7.6, 8, 15.2, 2); ctx.fill(); ctx.stroke();
  } else if (v.kind === 'starCandy') {
    // +10% larger than original (15 -> 16.5, 7 -> 7.7)
    drawStarPolygon(ctx, 0, 0, 5, 16.5, 7.7, v.color, v.accent || '#e65100');
  } else {
    ctx.fillStyle = v.color; ctx.strokeStyle = '#00695c'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = v.accent; ctx.strokeStyle = '#558b2f'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-20, -8); ctx.lineTo(-20, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(20, -8); ctx.lineTo(20, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

function drawOrnamentItem(ctx, v) {
  ctx.save();
  ctx.fillStyle = '#ffd54f'; ctx.fillRect(-4, -18, 8, 6);
  ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -21, 3.5, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = v.color; ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 2, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 2, 15, 0, Math.PI * 2); ctx.clip();
  ctx.strokeStyle = v.accent; ctx.fillStyle = v.accent;
  if (v.pattern === 'stripe') {
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-16, -3); ctx.lineTo(16, 7); ctx.stroke();
  } else if (v.pattern === 'dots') {
    ctx.beginPath(); ctx.arc(-6, -2, 2.2, 0, Math.PI * 2); ctx.arc(6, 5, 2.2, 0, Math.PI * 2); ctx.fill();
  } else if (v.pattern === 'snowflake') {
    ctx.save(); ctx.translate(0, 2); drawSnowflake(ctx, 16, v.accent); ctx.restore();
  } else {
    drawStarPolygon(ctx, -4, -3, 4, 6, 2, '#ffffff');
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.ellipse(-5, -5, 4, 7, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawToyItem(ctx, v) {
  ctx.save();
  if (v.kind === 'bear') {
    const isLight = v.id === 't_bear2' || v.color.toLowerCase() === '#eceff1' || v.color.toLowerCase() === '#ffffff';
    ctx.fillStyle = v.color;
    ctx.strokeStyle = isLight ? '#558b2f' : 'rgba(93,64,55,0.45)';
    ctx.lineWidth = isLight ? 1.8 : 1.1;
    ctx.beginPath(); ctx.arc(-10, -11, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(10, -11, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 10, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -4, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = isLight ? '#ffffff' : '#fff3e0';
    ctx.beginPath(); ctx.ellipse(0, -1, 4.8, 3.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4e342e'; ctx.beginPath(); ctx.arc(0, -2, 1.6, 0, Math.PI * 2); ctx.fill();
    // Cute bow positioned right below chin line (head center y=-4, r=12 -> chin y=8)
    ctx.fillStyle = v.accent;
    ctx.beginPath();
    ctx.moveTo(0, 8.5); ctx.lineTo(-7.5, 5); ctx.lineTo(-7.5, 12); ctx.closePath();
    ctx.moveTo(0, 8.5); ctx.lineTo(7.5, 5); ctx.lineTo(7.5, 12); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath(); ctx.arc(0, 8.5, 2.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#263238'; ctx.beginPath(); ctx.arc(-4, -6.5, 1.8, 0, Math.PI * 2); ctx.arc(4, -6.5, 1.8, 0, Math.PI * 2); ctx.fill();
    if (v.id === 't_bear3') {
      ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.roundRect(-11, 6.5, 22, 4.5, 2.2); ctx.fill();
      ctx.fillStyle = '#ffe082'; ctx.beginPath(); ctx.arc(0, 14, 5.5, 0, Math.PI * 2); ctx.fill();
    } else if (v.id === 't_bear4') {
      ctx.fillStyle = '#fce4ec'; ctx.beginPath(); ctx.ellipse(0, 12.5, 7, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e91e63'; ctx.beginPath(); ctx.arc(0, 12.5, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#26a69a'; ctx.beginPath(); ctx.roundRect(-8, -14.5, 16, 4.2, 2); ctx.fill();
    }
  } else if (v.kind === 'doll') {
    const isElf = v.id === 't_doll2';
    // Little arms & mittens
    ctx.strokeStyle = v.color; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, 1); ctx.lineTo(-13, 6);
    ctx.moveTo(6, 1); ctx.lineTo(13, 6);
    ctx.stroke();
    ctx.fillStyle = isElf ? '#c62828' : '#ffffff';
    ctx.beginPath(); ctx.arc(-13.5, 6.5, 2.7, 0, Math.PI * 2); ctx.arc(13.5, 6.5, 2.7, 0, Math.PI * 2); ctx.fill();

    // Boots / Elf shoes
    if (isElf) {
      ctx.fillStyle = '#4e342e';
      ctx.beginPath(); ctx.ellipse(-5, 18.2, 4.2, 2.3, -0.15, 0, Math.PI * 2);
      ctx.ellipse(5, 18.2, 4.2, 2.3, 0.15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath(); ctx.arc(-8.5, 17, 1.3, 0, Math.PI * 2); ctx.arc(8.5, 17, 1.3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#880e4f';
      ctx.beginPath(); ctx.ellipse(-4.5, 18.2, 3.6, 2.2, 0, 0, Math.PI * 2);
      ctx.ellipse(4.5, 18.2, 3.6, 2.2, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Dress / Tunic body
    ctx.fillStyle = v.color;
    ctx.strokeStyle = isElf ? '#5c6830' : '#ad1457'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-5, -2.5);
    ctx.quadraticCurveTo(-11, 5, -13.5, 16.5);
    ctx.quadraticCurveTo(0, 19, 13.5, 16.5);
    ctx.quadraticCurveTo(11, 5, 5, -2.5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    if (isElf) {
      // Scalloped red collar
      ctx.fillStyle = '#ef5350';
      ctx.beginPath();
      ctx.moveTo(-7.5, -2); ctx.lineTo(-4, 3); ctx.lineTo(0, -1); ctx.lineTo(4, 3); ctx.lineTo(7.5, -2);
      ctx.closePath(); ctx.fill();
      // Belt + gold buckle
      ctx.fillStyle = '#263238'; ctx.fillRect(-10.5, 7.2, 21, 3.4);
      ctx.fillStyle = '#ffd54f'; ctx.fillRect(-3, 6.7, 6, 4.4);
      ctx.fillStyle = '#263238'; ctx.fillRect(-1.5, 7.9, 3, 2);
      // Pointed ears
      ctx.fillStyle = '#ffdbac';
      ctx.beginPath(); ctx.moveTo(-7.2, -10.5); ctx.lineTo(-11.5, -12.5); ctx.lineTo(-7.2, -8); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(7.2, -10.5); ctx.lineTo(11.5, -12.5); ctx.lineTo(7.2, -8); ctx.closePath(); ctx.fill();
    } else {
      // Fluffy white fur hem & vertical trim
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.roundRect(-13.8, 13.8, 27.6, 4, 2); ctx.fill();
      ctx.fillRect(-1.7, -1, 3.4, 15.5);
      // Gold belt ribbon
      ctx.fillStyle = v.accent;
      ctx.fillRect(-10.2, 6.2, 20.4, 2.8);
      ctx.beginPath(); ctx.arc(0, 7.6, 2.5, 0, Math.PI * 2); ctx.fill();
    }

    // Head
    ctx.fillStyle = '#ffdbac';
    ctx.strokeStyle = 'rgba(93,64,55,0.28)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, -10, 7.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Hair / Hood / Hat
    if (isElf) {
      ctx.fillStyle = '#8f9e52';
      ctx.strokeStyle = '#5c6830'; ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-8.5, -13); ctx.quadraticCurveTo(-2, -28, 10, -21);
      ctx.quadraticCurveTo(6, -15, 8.5, -13); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef5350';
      ctx.beginPath(); ctx.roundRect(-8.8, -14.8, 17.6, 3.6, 1.8); ctx.fill();
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath(); ctx.arc(10.5, -20.8, 2.4, 0, Math.PI * 2); ctx.fill();
    } else {
      // Cozy hair bangs & winter hood bow
      ctx.fillStyle = '#6d4c41';
      ctx.beginPath(); ctx.arc(0, -11.5, 8.1, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill();
      ctx.fillStyle = v.color;
      ctx.beginPath(); ctx.arc(0, -11, 8.5, Math.PI * 1.12, Math.PI * 1.88); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.roundRect(-8.5, -16.5, 17, 3.2, 1.6); ctx.fill();
      // Cute gold bow/pom-pom on top
      ctx.fillStyle = v.accent;
      ctx.beginPath(); ctx.arc(-3.5, -18.5, 2.4, 0, Math.PI * 2); ctx.arc(3.5, -18.5, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef5350';
      ctx.beginPath(); ctx.arc(0, -18.5, 1.8, 0, Math.PI * 2); ctx.fill();
    }

    // Lively eyes with catchlights, rosy cheeks & smile
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-2.8, -10.2, 1.25, 0, Math.PI * 2); ctx.arc(2.8, -10.2, 1.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-2.4, -10.6, 0.45, 0, Math.PI * 2); ctx.arc(3.2, -10.6, 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(244, 143, 177, 0.72)';
    ctx.beginPath(); ctx.ellipse(-4.8, -8, 1.8, 1.1, 0, 0, Math.PI * 2); ctx.ellipse(4.8, -8, 1.8, 1.1, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6d4c41'; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -8.3, 2.3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else if (v.kind === 'car') {
    // Sleek detailed toy car with cabin windows, lights, accent stripe & alloy wheels
    ctx.fillStyle = v.color; ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 1.2;
    // Lower body
    ctx.beginPath();
    ctx.moveTo(-18, 9);
    ctx.lineTo(-18, 1);
    ctx.quadraticCurveTo(-18, -3, -13, -3.5);
    ctx.lineTo(-8, -12);
    ctx.quadraticCurveTo(-6, -14, 0, -14);
    ctx.lineTo(5, -14);
    ctx.quadraticCurveTo(9, -14, 11, -9.5);
    ctx.lineTo(13, -3);
    ctx.quadraticCurveTo(19, -2, 19, 3);
    ctx.lineTo(19, 8);
    ctx.quadraticCurveTo(19, 10, 16, 10);
    ctx.lineTo(-16, 10);
    ctx.quadraticCurveTo(-18, 10, -18, 9);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Side accent stripe & door handle
    ctx.fillStyle = v.accent;
    ctx.fillRect(-16, 2.5, 33, 2.4);
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillRect(-3, -0.5, 4, 1.3);

    // Front & rear cabin windows
    ctx.fillStyle = '#b3e5fc';
    ctx.strokeStyle = 'rgba(13,71,161,0.35)'; ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-9, -3.5); ctx.lineTo(-6, -11); ctx.lineTo(-0.5, -11); ctx.lineTo(-0.5, -3.5); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1.2, -3.5); ctx.lineTo(1.2, -11); ctx.lineTo(6.5, -11); ctx.lineTo(9.5, -3.5); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Window glare highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-5, -9.8); ctx.lineTo(-7, -5); ctx.moveTo(2.5, -9.8); ctx.lineTo(4.2, -5); ctx.stroke();

    // Headlight (front right) & taillight (rear left)
    ctx.fillStyle = '#fff59d'; ctx.beginPath(); ctx.ellipse(17.6, 1.2, 2.2, 2.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff5252'; ctx.beginPath(); ctx.roundRect(-18.5, 0.2, 2.8, 4.2, 1); ctx.fill();

    // Detailed bumpers
    ctx.fillStyle = '#cfd8dc';
    ctx.beginPath(); ctx.roundRect(14, 7.5, 6, 2.6, 1.2); ctx.roundRect(-19.5, 7.5, 5, 2.6, 1.2); ctx.fill();

    // Tires with alloy rims & hubcaps
    [-10.5, 10.5].forEach(wx => {
      ctx.fillStyle = '#263238';
      ctx.beginPath(); ctx.arc(wx, 10.5, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#eceff1';
      ctx.beginPath(); ctx.arc(wx, 10.5, 3.0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = v.accent;
      ctx.beginPath(); ctx.arc(wx, 10.5, 1.2, 0, Math.PI * 2); ctx.fill();
    });
  } else if (v.kind === 'miniTree') {
    ctx.fillStyle = '#5d4037'; ctx.fillRect(-3.2, 10, 6.4, 7.5);
    // Bottom tier
    ctx.fillStyle = '#1b5e20';
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(-16, 11.5); ctx.lineTo(16, 11.5); ctx.closePath(); ctx.fill();
    // Top tier
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.moveTo(0, -18.5); ctx.lineTo(-12, -1.5); ctx.lineTo(12, -1.5); ctx.closePath(); ctx.fill();
    drawStarPolygon(ctx, 0, -19.5, 5, 5.8, 2.4, v.accent);
  } else if (v.kind === 'lantern') {
    ctx.fillStyle = v.accent; ctx.fillRect(-8, -15, 16, 4);
    ctx.fillStyle = v.color; ctx.beginPath(); ctx.roundRect(-11, -11, 22, 24, 6); ctx.fill();
    ctx.fillStyle = '#fff59d'; ctx.beginPath(); ctx.arc(0, 1, 5.5, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'drum') {
    // Drum body with crisp thin outline
    ctx.fillStyle = v.color;
    ctx.strokeStyle = 'rgba(18, 42, 68, 0.72)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-13, -10.5, 26, 21, 3.5); ctx.fill(); ctx.stroke();
    // Diagonal cords ending cleanly into center diamond emblem
    ctx.strokeStyle = v.accent; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-11.5, -8.5); ctx.lineTo(-3.6, -2.6);
    ctx.moveTo(3.6, 2.6); ctx.lineTo(11.5, 8.5);
    ctx.moveTo(11.5, -8.5); ctx.lineTo(3.6, -2.6);
    ctx.moveTo(-3.6, 2.6); ctx.lineTo(-11.5, 8.5);
    ctx.stroke();
    // Center diamond badge covering intersection
    ctx.fillStyle = v.accent;
    ctx.strokeStyle = 'rgba(18, 42, 68, 0.65)'; ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, -4.8); ctx.lineTo(4.8, 0); ctx.lineTo(0, 4.8); ctx.lineTo(-4.8, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Top & bottom rims with thin outline
    ctx.fillStyle = '#fff8e1';
    ctx.strokeStyle = 'rgba(18, 42, 68, 0.65)'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(-14.2, -13, 28.4, 4.2, 1.8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-14.2, 8.8, 28.4, 4.2, 1.8); ctx.fill(); ctx.stroke();
  } else {
    // Bell body (width = 30, from -15 to +15)
    ctx.fillStyle = v.color;
    ctx.strokeStyle = 'rgba(62, 39, 35, 0.45)'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.quadraticCurveTo(-13, -11, -15, 9);
    ctx.lineTo(15, 9);
    ctx.quadraticCurveTo(13, -11, 0, -14);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Clapper
    ctx.fillStyle = v.accent;
    ctx.beginPath(); ctx.arc(0, 11.2, 4, 0, Math.PI * 2); ctx.fill();
    // Contrasting bow at top, width = 2/3 of bell width (20px: -10 to +10)
    const isRedBell = v.id === 't_bell2' || v.color.toLowerCase() === '#d32f2f';
    const bowFill = isRedBell ? '#ffd54f' : '#2e7d32';
    const bowKnot = isRedBell ? '#ff8f00' : '#ef5350';
    ctx.fillStyle = bowFill;
    ctx.strokeStyle = 'rgba(20, 40, 20, 0.35)'; ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, -14.2); ctx.quadraticCurveTo(-7.5, -20.5, -10, -14.5);
    ctx.quadraticCurveTo(-7.5, -9.2, 0, -13.2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -14.2); ctx.quadraticCurveTo(7.5, -20.5, 10, -14.5);
    ctx.quadraticCurveTo(7.5, -9.2, 0, -13.2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bowKnot;
    ctx.beginPath(); ctx.arc(0, -14, 2.7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawMiniCharItem(ctx, v) {
  ctx.save();
  if (v.kind === 'snowman') {
    const thinOutline = v.id === 'mc_snow_r' || v.id === 'mc_snow_b';
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#558b2f'; ctx.lineWidth = thinOutline ? 0.9 : 1.8;
    ctx.beginPath(); ctx.arc(0, 8, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -8, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = v.hat; ctx.fillRect(-10, -18, 20, 3); ctx.fillRect(-6, -26, 12, 9);
    ctx.fillStyle = v.scarf; ctx.beginPath(); ctx.roundRect(-9, -1, 18, 4, 2); ctx.fill();
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-3.2, -10, 1.3, 0, Math.PI * 2); ctx.arc(3.2, -10, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fb8c00'; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(8, -6); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill();
  } else {
    // Reindeer with branched antlers & two lively eyes
    const isLightFur = v.fur.toLowerCase() === '#cfd8dc' || v.fur.toLowerCase() === '#eceff1';
    ctx.strokeStyle = isLightFur ? '#558b2f' : 'rgba(93,64,55,0.45)';
    ctx.lineWidth = isLightFur ? 1.6 : 1;
    ctx.fillStyle = v.fur;
    ctx.beginPath(); ctx.arc(0, 2, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -10, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Branched antlers
    ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath();
    // Left antler main + 2 branches
    ctx.moveTo(-4, -17); ctx.lineTo(-10, -27);
    ctx.moveTo(-7, -22); ctx.lineTo(-13, -24);
    ctx.moveTo(-8.5, -24.5); ctx.lineTo(-5, -28);
    // Right antler main + 2 branches
    ctx.moveTo(4, -17); ctx.lineTo(10, -27);
    ctx.moveTo(7, -22); ctx.lineTo(13, -24);
    ctx.moveTo(8.5, -24.5); ctx.lineTo(5, -28);
    ctx.stroke();

    // Two expressive eyes
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-3.5, -12, 1.5, 0, Math.PI * 2); ctx.arc(3.5, -12, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-3.1, -12.5, 0.55, 0, Math.PI * 2); ctx.arc(3.9, -12.5, 0.55, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = v.nose; ctx.beginPath(); ctx.arc(0, -8, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawGiftBoxItem(ctx, v) {
  ctx.save();
  ctx.fillStyle = v.boxColor; ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.roundRect(-15, -11, 30, 26, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = v.ribbon;
  ctx.fillRect(-3, -11, 6, 26);
  ctx.fillRect(-15, -0.5, 30, 5.5);
  ctx.restore();
}

function drawSantaDecorItem(ctx, v) {
  ctx.save();
  if (v.kind === 'wreath') {
    ctx.strokeStyle = v.color; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.arc(0, -12, 4, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'stockingDecor') {
    ctx.fillStyle = v.color; ctx.beginPath(); ctx.roundRect(-7, -14, 14, 20, 4); ctx.roundRect(-13, 1, 20, 13, 6); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#f06292'; ctx.lineWidth = 1.4; ctx.fillRect(-9, -16, 18, 5); ctx.strokeRect(-9, -16, 18, 5);
  } else if (v.kind === 'starTop') {
    drawStarPolygon(ctx, 0, 0, 5, 16, 7, v.color, '#d87a00');
  } else if (v.kind === 'bow') {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-15, -9); ctx.lineTo(-15, 9); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(15, -9); ctx.lineTo(15, 9); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'sleighMini') {
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.moveTo(-18, -8); ctx.quadraticCurveTo(-18, 8, -8, 10); ctx.lineTo(14, 10);
    ctx.quadraticCurveTo(22, 9, 23, -6); ctx.lineTo(18, -5); ctx.quadraticCurveTo(15, 2, 8, 2);
    ctx.lineTo(-12, 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-14, 5); ctx.lineTo(15, 5); ctx.stroke();
    ctx.strokeStyle = '#cfd8dc'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-18, 14); ctx.lineTo(18, 14); ctx.quadraticCurveTo(24, 14, 25, 8); ctx.stroke();
  } else {
    ctx.fillStyle = v.color; ctx.beginPath(); ctx.arc(0, 4, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffdbac'; ctx.beginPath(); ctx.arc(0, -8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(-6.5, -6); ctx.quadraticCurveTo(0, 4, 6.5, -6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-2.8, -10, 1.3, 0, Math.PI * 2); ctx.arc(2.8, -10, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d32f2f';
    ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(0, -25); ctx.lineTo(9, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(-10, -14, 20, 4, 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -25, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawStage1Item(ctx, g) {
  if (g.category === 'powerup') {
    ctx.save();
    const isX3 = g.mult === 3;
    ctx.fillStyle = isX3 ? '#ff4081' : '#ffd54f';
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = isX3 ? '#ffffff' : '#4a1408';
    ctx.font = '800 15px "Fredoka", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`x${g.mult}`, 0, 1);
    ctx.restore();
    return;
  }
  if (g.category === 'graySnowflake') {
    ctx.save();
    drawSnowflake(ctx, 42, '#455a64');
    ctx.fillStyle = '#37474f'; ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#eceff1'; ctx.font = '800 11px "Fredoka", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`-${g.seq}`, 0, 0.5);
    ctx.restore();
    return;
  }
  if (g.category === 'candy') drawCandyItem(ctx, g.variant);
  else if (g.category === 'ornament') drawOrnamentItem(ctx, g.variant);
  else if (g.category === 'toy') drawToyItem(ctx, g.variant);
  else if (g.category === 'miniChar') drawMiniCharItem(ctx, g.variant);
  else if (g.category === 'giftBox') drawGiftBoxItem(ctx, g.variant);
  else drawSantaDecorItem(ctx, g.variant);
}

export function drawStockingPair(ctx, x, y, width, mult = 1, phase = 0, activeOutline = false) {
  ctx.save(); ctx.translate(x, y); ctx.translate(0, Math.sin(phase) * 2.5); ctx.scale(1.21, 1.21);
  const half = (width / 1.21) * 0.5;
  ctx.fillStyle = mult === 3 ? 'rgba(255,64,129,0.22)' : mult === 2 ? 'rgba(255,213,79,0.26)' : 'rgba(255,255,255,0.16)';
  ctx.beginPath(); ctx.roundRect(-half, -18, width / 1.21, 44, 16); ctx.fill();
  const drawOneStocking = (sx, flipX) => {
    ctx.save(); ctx.translate(sx, 0); ctx.scale(flipX, 1);
    if (activeOutline) {
      ctx.save();
      ctx.strokeStyle = '#ffea00';
      ctx.shadowColor = '#ffd600';
      ctx.shadowBlur = 15;
      ctx.lineWidth = 7.0;
      ctx.beginPath();
      ctx.roundRect(-12, -16, 24, 28, 6);
      ctx.roundRect(-12, 4, 34, 18, 9);
      ctx.roundRect(-15, -20, 30, 9, 4);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = mult === 3 ? '#ad1457' : '#d32f2f'; ctx.strokeStyle = '#7f1010'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-12, -16, 24, 28, 6); ctx.roundRect(-12, 4, 34, 18, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mult >= 2 ? '#ffd54f' : '#ffffff';
    ctx.beginPath(); ctx.roundRect(-15, -20, 30, 9, 4); ctx.fill();
    if (activeOutline) {
      ctx.strokeStyle = '#fff59d';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-15, -20, 30, 9, 4); ctx.stroke();
    }
    ctx.restore();
  };
  drawOneStocking(-half + 18, 1);
  if (width >= 76) drawOneStocking(half - 18, -1);
  if (mult > 1) {
    ctx.fillStyle = '#ffd54f'; ctx.strokeStyle = '#4a1408'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-22, -36, 44, 20, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4a1408'; ctx.font = '800 12px "Fredoka", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`x${mult}`, 0, -25);
  }
  ctx.restore();
}

export function drawReindeer(ctx, x, y, scale = 1, furColor = '#f4a261', antlerStyle = 'classic', eyeStyle = 'sparkle', phase = 0, faceRight = true, showBodySnowflake = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * (faceRight ? 1 : -1), scale);
  const legSwing = Math.sin(phase) * 7;
  const shadeHex = (hex, f) => {
    const clean = (hex || '#f4a261').replace('#', '');
    if (clean.length !== 6) return hex;
    const r = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * f)));
    const g = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * f)));
    const b = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * f)));
    return `rgb(${r},${g},${b})`;
  };
  const farLegColor = shadeHex(furColor, 0.72);
  const nearLegColor = shadeHex(furColor, 0.85);
  const backHoof = shadeHex(furColor, 0.56);

  // Far legs (slightly darker shade of furColor)
  ctx.strokeStyle = farLegColor; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-16, 10); ctx.quadraticCurveTo(-20 - legSwing * 0.4, 20, -21 - legSwing, 28);
  ctx.moveTo(15, 10); ctx.quadraticCurveTo(18 + legSwing * 0.4, 20, 21 + legSwing, 28);
  ctx.stroke();

  // Fluffy tail
  ctx.fillStyle = '#fff8e1';
  ctx.beginPath();
  ctx.ellipse(-26, -1, 6.5, 4.5, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = furColor;
  ctx.beginPath();
  ctx.ellipse(-24, -2, 5, 3.2, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // Near legs (matched closely to furColor)
  ctx.strokeStyle = nearLegColor; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 10); ctx.quadraticCurveTo(-11 + legSwing * 0.4, 20, -9 + legSwing, 28);
  ctx.moveTo(19, 10); ctx.quadraticCurveTo(22 - legSwing * 0.4, 20, 24 - legSwing, 28);
  ctx.stroke();
  // Hooves
  ctx.fillStyle = backHoof;
  ctx.beginPath();
  ctx.arc(-21 - legSwing, 28.5, 2.7, 0, Math.PI * 2);
  ctx.arc(-9 + legSwing, 28.5, 2.8, 0, Math.PI * 2);
  ctx.arc(21 + legSwing, 28.5, 2.7, 0, Math.PI * 2);
  ctx.arc(24 - legSwing, 28.5, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Torso (natural arched back & rounded chest)
  ctx.fillStyle = furColor;
  ctx.beginPath();
  ctx.moveTo(-24, 1);
  ctx.quadraticCurveTo(-24, -12, -8, -11);
  ctx.quadraticCurveTo(8, -10, 18, -12);
  ctx.quadraticCurveTo(28, -12, 29, 2);
  ctx.quadraticCurveTo(28, 15, 10, 16);
  ctx.quadraticCurveTo(-10, 17, -21, 12);
  ctx.quadraticCurveTo(-26, 9, -24, 1);
  ctx.closePath();
  ctx.fill();

  // Warm cream belly highlight
  ctx.fillStyle = 'rgba(255, 248, 225, 0.42)';
  ctx.beginPath();
  ctx.ellipse(3, 10.5, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (showBodySnowflake) {
    ctx.save(); ctx.translate(2, 3); drawSnowflake(ctx, 14.4, '#ffffff', '#1976d2', 0.9); ctx.restore();
  }

  // Natural arched neck & shoulder mane
  ctx.fillStyle = furColor;
  ctx.beginPath();
  ctx.moveTo(15, -5);
  ctx.quadraticCurveTo(24, -16, 32, -26);
  ctx.lineTo(42, -20);
  ctx.quadraticCurveTo(36, -6, 26, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 248, 225, 0.5)';
  ctx.beginPath();
  ctx.ellipse(29, -4, 4.5, 10, 0.55, 0, Math.PI * 2);
  ctx.fill();

  // Ear
  ctx.fillStyle = furColor;
  ctx.beginPath();
  ctx.moveTo(31, -26);
  ctx.quadraticCurveTo(25, -36, 30, -34);
  ctx.quadraticCurveTo(35, -32, 35, -24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(244, 143, 177, 0.55)';
  ctx.beginPath();
  ctx.ellipse(31, -29.5, 1.8, 3.2, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Head + tapered snout
  ctx.fillStyle = furColor;
  ctx.beginPath();
  ctx.ellipse(39, -23, 11.5, 8.8, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(49, -19.5, 6.5, 5.2, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 248, 225, 0.45)';
  ctx.beginPath();
  ctx.ellipse(49, -17.5, 5.5, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Antlers (natural branched silhouette)
  const antlerCol = antlerStyle === 'sparkle' ? '#ffd54f' : antlerStyle === 'royal' ? '#8d6e63' : '#6d4c41';
  const hMul = antlerStyle === 'short' ? 0.65 : antlerStyle === 'royal' ? 1.25 : 1;
  ctx.strokeStyle = antlerCol;
  ctx.lineWidth = antlerStyle === 'wide' ? 3.4 : 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(36, -29);
  ctx.quadraticCurveTo(31, -38 * hMul, 26, -45 * hMul);
  ctx.moveTo(33, -36 * hMul);
  ctx.lineTo(25, -38 * hMul);
  ctx.moveTo(31, -40 * hMul);
  ctx.lineTo(35, -46 * hMul);
  ctx.moveTo(39, -29);
  ctx.quadraticCurveTo(42, -37 * hMul, 46, -43 * hMul);
  ctx.moveTo(41, -35 * hMul);
  ctx.lineTo(48, -36 * hMul);
  ctx.stroke();

  // Glowing red nose
  ctx.fillStyle = '#e53935';
  ctx.beginPath(); ctx.arc(54.5, -20.5, 4.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath(); ctx.arc(55.5, -21.8, 1.3, 0, Math.PI * 2); ctx.fill();

  // Cute mouth smile
  ctx.strokeStyle = '#4e342e'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(50, -17, 3, 0.2, Math.PI * 0.78); ctx.stroke();

  // Eyes (distinct styles matching Stage 2)
  ctx.fillStyle = '#263238';
  if (eyeStyle === 'happy') {
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.arc(41.5, -23, 3.1, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  } else if (eyeStyle === 'wink') {
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(38.5, -23.5); ctx.lineTo(44, -22.5); ctx.lineTo(39, -20.8);
    ctx.stroke();
  } else if (eyeStyle === 'star') {
    drawStarPolygon(ctx, 41.5, -23, 5, 4.5, 2, '#ffd54f', '#e65100');
  } else {
    ctx.beginPath(); ctx.arc(41.5, -23, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(42.5, -24.1, 1.2, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

export function drawCustomSleighSet(ctx, x, y, scale, cfg, phase = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  const sleighPalette = S2_SLEIGH_STYLES;
  const coats = S2_SANTA_COATS;
  const hats = S2_SANTA_HATS;
  const faces = S2_SANTA_FACES;
  const santaScarves = S2_SANTA_SCARVES;
  const furs = S2_DEER_FURS.map(f => f.color);
  const antlers = S2_ANTLERS.map(a => a.style);
  const deerEyes = S2_DEER_EYES.map(e => e.style);

  const sl = sleighPalette[cfg.sleighIdx % sleighPalette.length];
  const ct = coats[cfg.coatIdx % coats.length];
  const ht = hats[cfg.hatIdx % hats.length];
  const fc = faces[cfg.faceIdx % faces.length];
  const sc = santaScarves[(cfg.santaScarfIdx || 0) % santaScarves.length];
  const fur = furs[cfg.furIdx % furs.length];
  const antler = antlers[cfg.antlerIdx % antlers.length];
  const deerEye = deerEyes[cfg.deerEyeIdx % deerEyes.length];

  drawReindeer(ctx, 118, 2 + Math.sin(phase + 1.2) * 2.5, 0.72, fur, antler, deerEye, phase + 1.2, true);
  drawReindeer(ctx, 168, 8 + Math.sin(phase) * 2.5, 0.76, fur, antler, deerEye, phase, true);

  ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, -14); ctx.quadraticCurveTo(82, -2, 126, -10);
  ctx.moveTo(40, -14); ctx.quadraticCurveTo(106, -4, 176, -6);
  ctx.stroke();

  // Bright yellow-orange gift sack behind Santa
  ctx.fillStyle = '#ffa726'; ctx.strokeStyle = '#e65100'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(-28, -22, 22, 26, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9575cd'; ctx.strokeStyle = '#4a148c'; ctx.lineWidth = 1.2;
  ctx.fillRect(-38, -50, 12, 12); ctx.strokeRect(-38, -50, 12, 12);
  ctx.fillStyle = '#f3e5f5'; ctx.fillRect(-33.5, -50, 3, 12); ctx.fillRect(-38, -45.5, 12, 3);
  ctx.fillStyle = '#1e88e5'; ctx.fillRect(-24, -48, 12, 11);
  ctx.fillStyle = '#fff'; ctx.fillRect(-19, -48, 3, 11);
  // Decorative snowflake on gift sack (+50% larger, shifted down slightly)
  ctx.save(); ctx.translate(-24.5, -18); drawSnowflake(ctx, 20.25, '#ffffff', '#1976d2', 0.9); ctx.restore();

  ctx.fillStyle = ct.color; ctx.beginPath(); ctx.roundRect(-2, -28, 34, 32, 12); ctx.fill();
  ctx.fillStyle = ct.trim; ctx.fillRect(10, -28, 6, 30);

  ctx.strokeStyle = ct.color; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(22, -20); ctx.lineTo(40, -14); ctx.stroke();
  ctx.fillStyle = '#263238'; ctx.beginPath(); ctx.arc(41, -14, 4.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = sc.color; ctx.strokeStyle = sc.trim; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(0, -31, 28, 8, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(1, -26, 7, 15, 3); ctx.fill(); ctx.stroke();

  ctx.fillStyle = fc.skin; ctx.beginPath(); ctx.arc(16, -42, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(6, -39); ctx.quadraticCurveTo(16, -24, 27, -39); ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#263238';
  if (fc.expr === 'wink') {
    ctx.beginPath(); ctx.arc(13, -44, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(19, -44); ctx.lineTo(23, -44); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(13, -44, 1.8, 0, Math.PI * 2); ctx.arc(21, -44, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  if (fc.expr === 'glasses') {
    ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(13, -44, 3.5, 0, Math.PI * 2); ctx.arc(21, -44, 3.5, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#ef9a9a'; ctx.beginPath(); ctx.arc(18, -41, 2.2, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = ht.color;
  ctx.beginPath(); ctx.moveTo(4, -48); ctx.quadraticCurveTo(14, -68, 2, -62); ctx.lineTo(26, -48); ctx.closePath(); ctx.fill();
  ctx.fillStyle = ht.trim;
  ctx.beginPath(); ctx.roundRect(3, -51, 25, 6, 3); ctx.fill();
  ctx.beginPath(); ctx.arc(1, -61, 4.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = sl.body;
  ctx.beginPath();
  ctx.moveTo(-60, -24); ctx.quadraticCurveTo(-58, 22, -30, 24);
  ctx.lineTo(44, 24); ctx.quadraticCurveTo(64, 22, 68, -16);
  ctx.lineTo(54, -14); ctx.quadraticCurveTo(46, 0, 28, 0);
  ctx.lineTo(-42, 0); ctx.closePath(); ctx.fill();

  ctx.strokeStyle = sl.trim; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-30, 12); ctx.lineTo(-18, 12);
  ctx.moveTo(-11, 12); ctx.lineTo(13, 12);
  ctx.moveTo(20, 12); ctx.lineTo(32, 12);
  ctx.stroke();
  ctx.strokeStyle = sl.runner; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(-56, 30); ctx.lineTo(58, 30); ctx.quadraticCurveTo(72, 30, 76, 16); ctx.stroke();
  ctx.restore();
}

export function drawBlankSnowman(ctx, x, y, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(20, 45, 72, 0.22)';
  ctx.beginPath(); ctx.ellipse(0, 126, 80, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#b9d4ea'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 56, 70, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -34, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawPineTreeBase(ctx, x, y, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(15, 40, 62, 0.18)';
  ctx.beginPath(); ctx.ellipse(0, 134, 92, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f0f8ff';
  ctx.beginPath(); ctx.ellipse(0, 128, 48, 10, 0, 0, Math.PI * 2); ctx.fill();

  const trunkGrad = ctx.createLinearGradient(-16, 0, 16, 0);
  trunkGrad.addColorStop(0, '#6d4c41');
  trunkGrad.addColorStop(0.5, '#8d6e63');
  trunkGrad.addColorStop(1, '#5d4037');
  ctx.fillStyle = trunkGrad;
  ctx.beginPath();
  ctx.moveTo(-14, 82); ctx.lineTo(14, 82); ctx.lineTo(18, 129); ctx.lineTo(-18, 129);
  ctx.closePath(); ctx.fill();

  // Four fresh, bright natural spruce tiers
  const tiers = [
    { yTop: 22, yBot: 102, w: 122, c1: '#43a047', c2: '#2e7d32' },
    { yTop: -28, yBot: 52, w: 102, c1: '#4caf50', c2: '#2e7d32' },
    { yTop: -78, yBot: 4, w: 80, c1: '#66bb6a', c2: '#388e3c' },
    { yTop: -128, yBot: -42, w: 54, c1: '#81c784', c2: '#43a047' },
  ];
  tiers.forEach((t, idx) => {
    const grad = ctx.createLinearGradient(-t.w * 0.7, t.yTop, t.w * 0.5, t.yBot);
    grad.addColorStop(0, t.c1);
    grad.addColorStop(1, t.c2);

    if (idx > 0) {
      ctx.fillStyle = 'rgba(27, 94, 32, 0.18)';
      ctx.beginPath();
      ctx.moveTo(0, t.yTop + 7); ctx.lineTo(-t.w * 0.94, t.yBot + 7);
      ctx.quadraticCurveTo(0, t.yBot + 15, t.w * 0.94, t.yBot + 7);
      ctx.closePath(); ctx.fill();
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, t.yTop);
    ctx.quadraticCurveTo(-t.w * 0.5, t.yBot - 18, -t.w, t.yBot);
    ctx.quadraticCurveTo(-t.w * 0.68, t.yBot + 10, -t.w * 0.42, t.yBot - 1);
    ctx.quadraticCurveTo(-t.w * 0.18, t.yBot + 11, 0, t.yBot + 2);
    ctx.quadraticCurveTo(t.w * 0.18, t.yBot + 11, t.w * 0.42, t.yBot - 1);
    ctx.quadraticCurveTo(t.w * 0.68, t.yBot + 10, t.w, t.yBot);
    ctx.quadraticCurveTo(t.w * 0.5, t.yBot - 18, 0, t.yTop);
    ctx.closePath();
    ctx.fill();

    // Fresh sunlit leaf highlight
    ctx.fillStyle = 'rgba(200, 230, 201, 0.28)';
    ctx.beginPath();
    ctx.moveTo(0, t.yTop + 4);
    ctx.lineTo(-t.w * 0.54, t.yBot - 8);
    ctx.lineTo(-t.w * 0.08, t.yBot - 10);
    ctx.closePath(); ctx.fill();

    // Delicate snow dusting along tips
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    ctx.moveTo(0, t.yTop);
    ctx.lineTo(-t.w * 0.22, t.yTop + 16);
    ctx.quadraticCurveTo(-t.w * 0.08, t.yTop + 11, 0, t.yTop + 19);
    ctx.quadraticCurveTo(t.w * 0.08, t.yTop + 11, t.w * 0.22, t.yTop + 16);
    ctx.closePath(); ctx.fill();
  });
  ctx.restore();
}

export function drawStage2Sticker(ctx, sType, item, time = 0, showGlow = true) {
  ctx.save();
  if (sType === 'eye') {
    const drawOneEye = (ex) => {
      if (item.style === 'happy') {
        ctx.strokeStyle = item.color; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(ex, 0, 6.5, Math.PI, 0); ctx.stroke();
      } else if (item.style === 'wink' && ex > 0) {
        ctx.strokeStyle = item.color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ex - 6, 0); ctx.lineTo(ex + 6, 0); ctx.stroke();
      } else if (item.style === 'star') {
        drawStarPolygon(ctx, ex, 0, 5, 8.5, 4, item.color);
      } else if (item.style === 'heart') {
        ctx.fillStyle = item.color;
        ctx.beginPath(); ctx.arc(ex - 3.5, -2, 4, 0, Math.PI * 2); ctx.arc(ex + 3.5, -2, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(ex - 7.5, -1); ctx.lineTo(ex + 7.5, -1); ctx.lineTo(ex, 8); ctx.closePath(); ctx.fill();
      } else {
        ctx.fillStyle = item.color; ctx.beginPath(); ctx.arc(ex, 0, 6.5, 0, Math.PI * 2); ctx.fill();
        if (item.style === 'sparkle') {
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 2.2, -2.5, 2.3, 0, Math.PI * 2); ctx.fill();
        }
      }
    };
    drawOneEye(-13); drawOneEye(13);
  } else if (sType === 'nose') {
    ctx.fillStyle = item.color;
    if (item.style === 'carrot' || item.style === 'carrotLong') {
      const len = item.style === 'carrotLong' ? 34 : 23;
      ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(len, 0); ctx.lineTo(-4, 5); ctx.closePath(); ctx.fill();
    } else if (item.style === 'triangle') {
      drawStarPolygon(ctx, 0, 0, 3, 10, 4, item.color);
    } else {
      ctx.beginPath(); ctx.arc(0, 0, item.style === 'small' ? 4.5 : 7, 0, Math.PI * 2); ctx.fill();
    }
  } else if (sType === 'mouth') {
    ctx.strokeStyle = item.color; ctx.fillStyle = item.color; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    if (item.style === 'pebble') {
      [-12, -6, 0, 6, 12].forEach((mx, i) => {
        ctx.beginPath(); ctx.arc(mx, Math.abs(i - 2) * 1.4, 2.6, 0, Math.PI * 2); ctx.fill();
      });
    } else if (item.style === 'wow') {
      ctx.beginPath(); ctx.ellipse(0, 0, 6, 8, 0, 0, Math.PI * 2); ctx.fill();
    } else if (item.style === 'laugh') {
      ctx.beginPath(); ctx.arc(0, -2, 12, 0.15 * Math.PI, 0.85 * Math.PI); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(0, -3, 12, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke();
    }
  } else if (sType === 'hat') {
    if (item.style === 'top') {
      ctx.fillStyle = item.color; ctx.fillRect(-34, 10, 68, 9); ctx.fillRect(-23, -30, 46, 42);
      ctx.fillStyle = item.accent; ctx.fillRect(-23, 2, 46, 8);
    } else if (item.style === 'crown') {
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.moveTo(-26, 12); ctx.lineTo(-30, -16); ctx.lineTo(-12, -2); ctx.lineTo(0, -24); ctx.lineTo(12, -2); ctx.lineTo(30, -16); ctx.lineTo(26, 12); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.moveTo(-28, 12); ctx.quadraticCurveTo(-4, -36, 34, -10); ctx.lineTo(16, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = item.accent;
      const isWhiteTrim = (item.accent || '').toLowerCase() === '#ffffff' || (item.accent || '').toLowerCase() === '#fff8e1' || (item.accent || '').toLowerCase() === '#e0f7fa';
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(-31, 6, 62, 12, 6); ctx.fill();
      if (isWhiteTrim) ctx.stroke();
      ctx.beginPath(); ctx.arc(34, -10, 7, 0, Math.PI * 2); ctx.fill();
      if (isWhiteTrim) ctx.stroke();
    }
  } else if (sType === 'scarf') {
    // Hanging tail on the right
    ctx.fillStyle = item.color;
    ctx.beginPath(); ctx.roundRect(10, 2, 18, 36, 7); ctx.fill();
    ctx.fillStyle = item.stripe;
    ctx.fillRect(10, 14, 18, 5);
    ctx.fillRect(10, 25, 18, 3.5);
    // Curved horizontal band drooping naturally around neck
    ctx.fillStyle = item.color;
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-36, -11);
    ctx.quadraticCurveTo(0, 1, 36, -11);
    ctx.quadraticCurveTo(40, -6, 36, 5);
    ctx.quadraticCurveTo(0, 18, -36, 5);
    ctx.quadraticCurveTo(-40, -2, -36, -11);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Unique simple motif centered in the curved band (x=0, y=3)
    ctx.save();
    ctx.translate(0, 3);
    ctx.fillStyle = item.stripe;
    ctx.strokeStyle = item.stripe;
    ctx.lineCap = 'round';
    if (item.id === 'sc_red') {
      drawSnowflake(ctx, 11, item.stripe);
    } else if (item.id === 'sc_blue') {
      drawStarPolygon(ctx, 0, 0, 5, 6.2, 2.8, item.stripe);
    } else if (item.id === 'sc_green') {
      ctx.beginPath(); ctx.moveTo(0, -5.5); ctx.lineTo(5.5, 0); ctx.lineTo(0, 5.5); ctx.lineTo(-5.5, 0); ctx.closePath(); ctx.fill();
    } else if (item.id === 'sc_gold') {
      ctx.beginPath(); ctx.arc(-2.6, -1.6, 2.8, 0, Math.PI * 2); ctx.arc(2.6, -1.6, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-5.3, -0.6); ctx.lineTo(5.3, -0.6); ctx.lineTo(0, 5.5); ctx.closePath(); ctx.fill();
    } else if (item.id === 'sc_purple') {
      ctx.beginPath();
      ctx.arc(0, -3.5, 2.1, 0, Math.PI * 2);
      ctx.arc(-3.5, 2.2, 2.1, 0, Math.PI * 2);
      ctx.arc(3.5, 2.2, 2.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.id === 'sc_teal') {
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-6, -2.5); ctx.lineTo(0, 3.5); ctx.lineTo(6, -2.5); ctx.stroke();
    } else if (item.id === 'sc_coral') {
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-7, -1); ctx.quadraticCurveTo(-3.5, -4, 0, -1); ctx.quadraticCurveTo(3.5, 2, 7, -1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-7, 3); ctx.quadraticCurveTo(-3.5, 0, 0, 3); ctx.quadraticCurveTo(3.5, 6, 7, 3); ctx.stroke();
    } else {
      // sc_navy or default: 4-point sparkle
      drawStarPolygon(ctx, 0, 0, 4, 6.5, 2.0, item.stripe);
    }
    ctx.restore();
  } else if (sType === 'arm') {
    const inPalette = !showGlow;
    ctx.lineCap = 'round';
    if (item.style === 'candyArm') {
      if (inPalette) {
        ctx.strokeStyle = 'rgba(22, 48, 75, 0.45)'; ctx.lineWidth = 9.5;
        ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(26, -10); ctx.moveTo(8, -6); ctx.lineTo(18, -22); ctx.stroke();
      }
      ctx.strokeStyle = item.color; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(26, -10); ctx.moveTo(8, -6); ctx.lineTo(18, -22); ctx.stroke();
      ctx.strokeStyle = item.accent; ctx.lineWidth = 3; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(26, -10); ctx.moveTo(8, -6); ctx.lineTo(18, -22); ctx.stroke();
      ctx.setLineDash([]);
    } else if (item.style === 'twig3') {
      ctx.strokeStyle = item.color; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(20, -8); ctx.stroke();
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(18, -8); ctx.lineTo(31, -18);
      ctx.moveTo(18, -8); ctx.lineTo(34, -7);
      ctx.moveTo(18, -8); ctx.lineTo(29, 3);
      ctx.stroke();
    } else {
      ctx.strokeStyle = item.color; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(26, -10); ctx.moveTo(8, -6); ctx.lineTo(18, -22); ctx.stroke();
      if (item.style === 'mitten') {
        ctx.fillStyle = item.accent; ctx.beginPath(); ctx.arc(29, -11, 9, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (sType === 'star') {
    drawStarPolygon(ctx, 0, 0, item.points || 5, 24 * (item.scale || 1), 11 * (item.scale || 1), item.color, item.inner);
  } else if (sType === 'light') {
    const phase = time * 5.2;
    const wave = 0.5 + 0.5 * Math.sin(phase);
    const shimmer = 0.62 + 0.38 * wave;
    const multiColors = ['#ff4081', '#ffd54f', '#40c4ff', '#69f0ae', '#ea80fc'];
    const coreColor = (item.kind === 'ledMulti' && showGlow)
      ? multiColors[Math.floor(time * 2.4) % multiColors.length]
      : item.color;

    if (item.kind === 'flake') {
      if (showGlow) {
        const outerR = 19 + wave * 9;
        const grad = ctx.createRadialGradient(0, 0, 1.5, 0, 0, outerR);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * shimmer})`);
        grad.addColorStop(0.35, `rgba(129, 212, 250, ${0.55 * shimmer})`);
        grad.addColorStop(1, 'rgba(129, 212, 250, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(0, 0, outerR, 0, Math.PI * 2); ctx.fill();
      }
      drawSnowflake(ctx, 26, '#e1f5fe', 'rgba(2, 136, 209, 0.9)');
    } else if (showGlow) {
      const outerR = 18 + wave * 11;
      // Outer soft radial glow fading from bright center to transparent
      const halo = ctx.createRadialGradient(0, 0, 1, 0, 0, outerR);
      halo.addColorStop(0, '#ffffff');
      halo.addColorStop(0.28, coreColor);
      halo.addColorStop(0.62, coreColor + '66');
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.globalAlpha = shimmer;
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(0, 0, outerR, 0, Math.PI * 2); ctx.fill();

      // Inner bright core fading outward
      const core = ctx.createRadialGradient(0, 0, 0.5, 0, 0, 10.5);
      core.addColorStop(0, '#ffffff');
      core.addColorStop(0.5, coreColor);
      core.addColorStop(1, coreColor + '00');
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, Math.PI * 2); ctx.fill();

      // Delicate twinkling cross-glint
      ctx.globalAlpha = wave * 0.85;
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      const ray = 7 + wave * 7;
      ctx.beginPath();
      ctx.moveTo(-ray, 0); ctx.lineTo(ray, 0);
      ctx.moveTo(0, -ray); ctx.lineTo(0, ray);
      ctx.stroke();
    } else {
      const staticGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, 11);
      staticGrad.addColorStop(0, '#ffffff');
      staticGrad.addColorStop(0.5, coreColor);
      staticGrad.addColorStop(1, coreColor);
      ctx.fillStyle = staticGrad;
      ctx.strokeStyle = 'rgba(22, 48, 75, 0.25)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (sType === 'groundTree') {
    const s = item.scale || 1; ctx.scale(s, s);
    if (item.kind === 'cypress') {
      ctx.fillStyle = '#795548'; ctx.fillRect(-4.5, 20, 9, 18);
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.moveTo(0, -56); ctx.quadraticCurveTo(-24, -12, -16, 22); ctx.lineTo(16, 22); ctx.quadraticCurveTo(24, -12, 0, -56); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.ellipse(-5, -12, 5, 22, 0.12, 0, Math.PI * 2); ctx.fill();
      if (item.snow) {
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.beginPath(); ctx.moveTo(0, -56); ctx.lineTo(-8, -36); ctx.quadraticCurveTo(0, -32, 8, -36); ctx.closePath(); ctx.fill();
      }
      ctx.restore(); return;
    } else if (item.kind === 'cedar') {
      ctx.fillStyle = '#6d4c41'; ctx.fillRect(-6, 20, 12, 18);
      ctx.fillStyle = item.dark || '#33691e';
      ctx.beginPath(); ctx.roundRect(-36, 6, 72, 18, 9); ctx.fill();
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.roundRect(-29, -14, 58, 20, 10); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-21, -32, 42, 19, 9); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-12, -48, 24, 18, 9); ctx.fill();
      if (item.snow) {
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.beginPath(); ctx.ellipse(0, -45, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      }
      if (item.lights) {
        ['#ffd54f', '#ff8a65', '#fff59d', '#ffd54f'].forEach((c, i) => {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(-18 + i * 12, 2 - (i % 2) * 14, 3, 0, Math.PI * 2); ctx.fill();
        });
      }
      if (item.star) drawStarPolygon(ctx, 0, -55, 5, 8.5, 3.8, '#ffd54f');
      ctx.restore(); return;
    }
    ctx.fillStyle = '#6d4c41'; ctx.fillRect(-5, 22, 10, 16);
    ctx.fillStyle = item.color;
    const tiers = item.tiers || 3;
    if (tiers >= 3) {
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(-34, 24); ctx.lineTo(34, 24); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(-27, 4); ctx.lineTo(27, 4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(-19, -16); ctx.lineTo(19, -16); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(-30, 24); ctx.lineTo(30, 24); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(-22, -4); ctx.lineTo(22, -4); ctx.closePath(); ctx.fill();
    }
    if (item.snow) {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(-9, -36); ctx.lineTo(9, -36); ctx.closePath(); ctx.fill();
    }
    if (item.lights) {
      ['#ffd54f', '#ff5252', '#40c4ff'].forEach((c, i) => {
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc((i - 1) * 11, 10 - i * 8, 3, 0, Math.PI * 2); ctx.fill();
      });
    }
    if (item.star) drawStarPolygon(ctx, 0, -56, 5, 9, 4, '#ffd54f');
  } else if (sType === 'house') {
    ctx.strokeStyle = 'rgba(144, 202, 249, 0.85)'; ctx.lineWidth = 2.4;
    if (item.kind === 'igloo') {
      ctx.fillStyle = item.wall; ctx.beginPath(); ctx.arc(0, 22, 32, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = item.door; ctx.beginPath(); ctx.arc(0, 22, 12, Math.PI, 0); ctx.closePath(); ctx.fill();
    } else if (item.kind === 'cottage') {
      // Berry Cottage: cozy curved mushroom/storybook house
      ctx.fillStyle = item.wall; ctx.strokeStyle = '#bcaaa4'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(-24, -2, 48, 34, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = item.roof; ctx.strokeStyle = '#b71c1c'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-36, 4); ctx.quadraticCurveTo(0, -44, 36, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      [[-14, -10], [8, -16], [18, -4], [-4, -22]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.arc(dx, dy, 3.6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = item.door;
      ctx.beginPath(); ctx.roundRect(-8, 12, 16, 20, [8, 8, 0, 0]); ctx.fill();
      ctx.fillStyle = item.window;
      ctx.beginPath(); ctx.arc(14, 14, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-14, 14, 5, 0, Math.PI * 2); ctx.fill();
    } else if (item.kind === 'chapel') {
      // Winter Chapel: Nordic steeple + glowing rose window
      ctx.fillStyle = item.wall; ctx.strokeStyle = '#90a4ae'; ctx.lineWidth = 1.3;
      ctx.fillRect(-20, -4, 40, 36); ctx.strokeRect(-20, -4, 40, 36);
      ctx.fillStyle = item.roof;
      ctx.beginPath(); ctx.moveTo(-26, -2); ctx.lineTo(0, -24); ctx.lineTo(26, -2); ctx.closePath(); ctx.fill();
      // Steeple tower
      ctx.fillStyle = item.wall; ctx.fillRect(-9, -36, 18, 22); ctx.strokeRect(-9, -36, 18, 22);
      ctx.fillStyle = item.roof;
      ctx.beginPath(); ctx.moveTo(-12, -35); ctx.lineTo(0, -52); ctx.lineTo(12, -35); ctx.closePath(); ctx.fill();
      drawStarPolygon(ctx, 0, -56, 4, 6, 2.5, '#ffd54f');
      ctx.fillStyle = item.window;
      ctx.beginPath(); ctx.arc(0, 6, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = item.door;
      ctx.beginPath(); ctx.roundRect(-7, 17, 14, 15, [7, 7, 0, 0]); ctx.fill();
    } else if (item.kind === 'chalet') {
      // Cozy timber Alpine Chalet
      // Stone chimney
      ctx.fillStyle = '#78909c'; ctx.strokeStyle = '#37474f'; ctx.lineWidth = 1.4;
      ctx.fillRect(-24, -34, 11, 18); ctx.strokeRect(-24, -34, 11, 18);
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-26, -37, 15, 5, 2.5); ctx.fill();
      // Main wooden cabin walls with gable
      ctx.fillStyle = item.wall; ctx.strokeStyle = '#6d4c41'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-29, 32); ctx.lineTo(-29, -4); ctx.lineTo(0, -30); ctx.lineTo(29, -4); ctx.lineTo(29, 32);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Horizontal wood plank texture
      ctx.strokeStyle = 'rgba(93, 64, 55, 0.35)'; ctx.lineWidth = 1;
      for (let py = 2; py <= 26; py += 7) {
        ctx.beginPath(); ctx.moveTo(-28, py); ctx.lineTo(28, py); ctx.stroke();
      }
      // Steep alpine dark-teal roof + thick scalloped snow eaves
      ctx.fillStyle = item.roof; ctx.strokeStyle = '#102027'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-40, -1); ctx.lineTo(0, -37); ctx.lineTo(40, -1);
      ctx.lineTo(35, 4); ctx.lineTo(0, -27); ctx.lineTo(-35, 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-39, -1); ctx.lineTo(0, -36); ctx.lineTo(39, -1);
      ctx.quadraticCurveTo(30, 3, 21, -4);
      ctx.lineTo(0, -24);
      ctx.lineTo(-21, -4);
      ctx.quadraticCurveTo(-30, 3, -39, -1);
      ctx.closePath(); ctx.fill();
      // Attic round glowing window
      ctx.fillStyle = item.window; ctx.strokeStyle = '#4e342e'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, -12, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-6.5, -12); ctx.lineTo(6.5, -12); ctx.moveTo(0, -18.5); ctx.lineTo(0, -5.5); ctx.stroke();
      // Timber door with small wreath
      ctx.fillStyle = item.door;
      ctx.beginPath(); ctx.roundRect(-8, 10, 16, 22, [6, 6, 0, 0]); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 18, 3.6, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.arc(0, 14.5, 1.4, 0, Math.PI * 2); ctx.fill();
      // Warm shuttered windows
      [-21, 11].forEach(wx => {
        ctx.fillStyle = item.window; ctx.strokeStyle = '#4e342e'; ctx.lineWidth = 1.2;
        ctx.fillRect(wx, 5, 10, 11); ctx.strokeRect(wx, 5, 10, 11);
        ctx.beginPath(); ctx.moveTo(wx + 5, 5); ctx.lineTo(wx + 5, 16); ctx.moveTo(wx, 10.5); ctx.lineTo(wx + 10, 10.5); ctx.stroke();
      });
    } else {
      ctx.fillStyle = '#8d6e63'; ctx.fillRect(14, -36, 10, 20);
      ctx.fillStyle = item.wall; ctx.beginPath(); ctx.rect(-30, -8, 60, 40); ctx.fill(); ctx.stroke();
      ctx.fillStyle = item.roof;
      ctx.beginPath(); ctx.moveTo(-40, -6); ctx.lineTo(0, -38); ctx.lineTo(40, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (item.snow) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(0, -35); ctx.lineTo(34, -8); ctx.lineTo(24, -8); ctx.lineTo(0, -28); ctx.lineTo(-24, -8); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = item.door; ctx.fillRect(-8, 10, 16, 22);
      ctx.fillStyle = item.window || '#ffd54f'; ctx.fillRect(-23, 2, 11, 11); ctx.fillRect(12, 2, 11, 11);
      ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 1.2; ctx.strokeRect(-23, 2, 11, 11); ctx.strokeRect(12, 2, 11, 11);
    }
  } else if (sType === 'bird') {
    const flap = Math.sin(time * 12) * 8;
    // Tail feather fan
    ctx.fillStyle = item.wing;
    ctx.beginPath();
    ctx.moveTo(-11, -1); ctx.lineTo(-22, -6); ctx.lineTo(-20, 0); ctx.lineTo(-22, 5); ctx.lineTo(-10, 4);
    ctx.closePath(); ctx.fill();
    // Body (slimmer vertically by 20%: ry 9.5 -> 7.6)
    ctx.fillStyle = item.color;
    ctx.strokeStyle = 'rgba(20, 40, 60, 0.1)'; ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 7.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Curved triangular wing shifted toward 2 o'clock by eye height (dx=+3.1, dy=-1.8), no bottom border
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.moveTo(4.5, -3.8);
    ctx.quadraticCurveTo(2.5, -16.3 + flap * 0.65, -13.5, -21.3 + flap);
    ctx.quadraticCurveTo(-5.5, -11.3 + flap * 0.55, -7.5, -3.8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = item.wing;
    ctx.lineWidth = 0.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4.5, -3.8);
    ctx.quadraticCurveTo(2.5, -16.3 + flap * 0.65, -13.5, -21.3 + flap);
    ctx.quadraticCurveTo(-5.5, -11.3 + flap * 0.55, -7.5, -3.8);
    ctx.stroke();
    // Beak & bright eye
    ctx.fillStyle = item.beak;
    ctx.beginPath(); ctx.moveTo(13, -2.5); ctx.lineTo(20.1, 0.75); ctx.lineTo(13, 3.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(8.5, -2.8, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(9.1, -3.4, 0.65, 0, Math.PI * 2); ctx.fill();
  } else if (sType === 'text') {
    const label = item.text || item.name || '';
    const isHandwritten = item.id && String(item.id).startsWith('custom_');
    ctx.font = isHandwritten
      ? '700 18px "Dancing Script", "Fredoka", cursive'
      : '700 15px "Fredoka", system-ui, sans-serif';
    const w = Math.min(280, Math.max(96, ctx.measureText(label).width + 24));
    ctx.fillStyle = item.bg || 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = item.border || '#ffd54f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-w / 2, -16, w, 32, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = item.color || '#c62828'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 1, w - 16);
  } else if (sType === 'cardMini') {
    ctx.fillStyle = '#fff8e1'; ctx.strokeStyle = '#d32f2f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-16, -12, 32, 24, 4); ctx.fill(); ctx.stroke();
    drawSnowflake(ctx, 14.5, '#1e88e5');
  } else if (sType === 'candy') {
    drawCandyItem(ctx, item);
  } else if (sType === 'ornament') {
    drawOrnamentItem(ctx, item);
  } else if (sType === 'toy') {
    drawToyItem(ctx, item);
  } else if (sType === 'miniChar') {
    drawMiniCharItem(ctx, item);
  } else if (sType === 'giftBox') {
    drawGiftBoxItem(ctx, item);
  } else if (sType === 'santaDecor') {
    drawSantaDecorItem(ctx, item);
  }
  ctx.restore();
}
