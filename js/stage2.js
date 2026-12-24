// Stage 2: 4-Scene Holiday Card Decorator (Updated for GameNoel 4)
import {
  S2_EYES,
  S2_NOSES,
  S2_MOUTHS,
  S2_ARMS,
  S2_TEXT_STAMPS,
  S2_TREE_TEXT_STAMPS,
  S2_FINALE_TEXT_CHIPS,
  S2_GROUND_TREES,
  S2_HOUSES,
  S2_HATS,
  S2_SCARVES,
  S2_STARS,
  S2_LIGHTS,
  S2_SLEIGH_STYLES,
  S2_SANTA_FACES,
  S2_SANTA_HATS,
  S2_SANTA_COATS,
  S2_SANTA_SCARVES,
  S2_SKY_BIRDS,
  S2_ANTLERS,
  S2_DEER_FURS,
  S2_DEER_EYES,
  CANDY_VARIANTS,
  ORNAMENT_VARIANTS,
  TOY_VARIANTS,
  MINI_CHAR_VARIANTS,
  GIFT_BOX_COLORS,
  SANTA_DECOR_VARIANTS,
  DEFAULT_SLEIGH_CONFIG,
} from './catalog.js';
import {
  drawBlankSnowman,
  drawPineTreeBase,
  drawCustomSleighSet,
  drawStage2Sticker,
  drawSnowflake,
} from './sprites.js';
import { audio } from './audio.js';

const CW = 450;
const CH = 560;

const SCENE_TITLES = {
  1: '1 / 4 • Snowman',
  2: '2 / 4 • Pine Tree',
  3: '3 / 4 • Santa Sleigh',
  4: '4 / 4 • Finale',
};

const SNOWMAN_GIFTS = [
  ...TOY_VARIANTS.slice(0, 2).map(d => ({ ...d, sType: 'toy' })),
  ...TOY_VARIANTS.filter(d => d.kind === 'bear' && d.id !== 't_bear').map(d => ({ ...d, sType: 'toy' })),
  ...GIFT_BOX_COLORS.map(d => ({ ...d, name: `${d.colorName} Box`, sType: 'giftBox' })),
  ...CANDY_VARIANTS.slice(0, 4).map(d => ({ ...d, sType: 'candy' })),
  ...TOY_VARIANTS.slice(2, 6).map(d => ({ ...d, sType: 'toy' })),
  ...MINI_CHAR_VARIANTS.slice(0, 2).map(d => ({ ...d, sType: 'miniChar' })),
];

const TREE_ORNAMENTS = [
  ...ORNAMENT_VARIANTS.slice(0, 8).map(d => ({ ...d, sType: 'ornament' })),
  ...CANDY_VARIANTS.slice(0, 4).map(d => ({ ...d, sType: 'candy' })),
  ...SANTA_DECOR_VARIANTS.slice(6, 11).filter(d => d.id !== 'sd_bow2').map(d => ({ ...d, sType: 'santaDecor' })),
];

const TREE_GIFTS = [
  ...GIFT_BOX_COLORS.map(d => ({ ...d, name: `${d.colorName} Box`, sType: 'giftBox' })),
  ...TOY_VARIANTS.slice(0, 5).map(d => ({ ...d, sType: 'toy' })),
  ...TOY_VARIANTS.slice(8, 12).map(d => ({ ...d, sType: 'toy' })),
];

const TREE_MODELS = [
  ...MINI_CHAR_VARIANTS.slice(5, 8).map(d => ({ ...d, sType: 'miniChar' })),
  ...SANTA_DECOR_VARIANTS.slice(0, 8).map(d => ({ ...d, sType: 'santaDecor' })),
  { id: 'card_mini_1', name: 'Noel Card', sType: 'cardMini' },
];

const CUSTOM_TEXT_COLORS = [
  { color: '#c62828', bg: 'rgba(255,255,255,0.92)', border: '#ffd54f' },
  { color: '#0d47a1', bg: '#e3f2fd', border: '#64b5f6' },
  { color: '#1b5e20', bg: '#e8f5e9', border: '#66bb6a' },
  { color: '#e65100', bg: '#fff8e1', border: '#ffb300' },
  { color: '#6a1b9a', bg: '#f3e5f5', border: '#ce93d8' },
  { color: '#ad1457', bg: '#fce4ec', border: '#f48fb1' },
];

function createDefaultCombo() {
  return [
    { id: 'tree', x: 112, y: 348, scale: 0.62, label: 'Tree' },
    { id: 'snowman', x: 336, y: 378, scale: 0.60, label: 'Snowman' },
    { id: 'sleigh', x: 205, y: 162, scale: 0.78, label: 'Sleigh' },
  ];
}

function drawAntlerIcon(ctx, style) {
  ctx.save();
  ctx.strokeStyle = style === 'sparkle' ? '#ffd54f' : '#6d4c41';
  ctx.lineWidth = style === 'wide' ? 4 : 3.2; ctx.lineCap = 'round';
  const h = style === 'short' ? 0.68 : style === 'royal' ? 1.18 : 1;
  ctx.beginPath();
  ctx.moveTo(-6, 12); ctx.lineTo(-16, -12 * h);
  ctx.moveTo(-11, 0); ctx.lineTo(-20, -4 * h);
  ctx.moveTo(-14, -6 * h); ctx.lineTo(-6, -12 * h);
  ctx.moveTo(6, 12); ctx.lineTo(16, -12 * h);
  ctx.moveTo(11, 0); ctx.lineTo(20, -4 * h);
  ctx.moveTo(14, -6 * h); ctx.lineTo(6, -12 * h);
  ctx.stroke(); ctx.restore();
}

function drawDeerEyeIcon(ctx, style) {
  ctx.save();
  if (style === 'happy') {
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 4, 8, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  } else if (style === 'wink') {
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-7, -5); ctx.lineTo(6, 0); ctx.lineTo(-6, 5); ctx.stroke();
  } else if (style === 'star') {
    ctx.fillStyle = '#ffd54f'; ctx.strokeStyle = '#e65100'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 10 : 4.5;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#263238'; ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(2.5, -2.5, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-2, 2.5, 1.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawSantaFaceIcon(ctx, item) {
  ctx.save();
  ctx.fillStyle = item.skin || '#ffdbac';
  ctx.beginPath(); ctx.arc(0, -1, 13, 0, Math.PI * 2); ctx.fill();
  // Beard
  ctx.fillStyle = '#ffffff';
  const bH = item.beard === 'long' ? 16 : item.beard === 'short' ? 9 : 13;
  ctx.beginPath(); ctx.moveTo(-12, 1); ctx.quadraticCurveTo(0, bH + 6, 12, 1); ctx.closePath(); ctx.fill();
  // Eyes / expression
  if (item.expr === 'wink') {
    ctx.fillStyle = '#263238'; ctx.beginPath(); ctx.arc(-4.5, -5, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(2, -5.5); ctx.lineTo(7, -4.5); ctx.lineTo(2.5, -2.8); ctx.stroke();
  } else if (item.expr === 'glasses') {
    ctx.strokeStyle = '#455a64'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(-5, -5, 4, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(5, -5, 4, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1, -5); ctx.lineTo(1, -5); ctx.stroke();
  } else {
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-4.5, -5, 1.8, 0, Math.PI * 2); ctx.arc(4.5, -5, 1.8, 0, Math.PI * 2); ctx.fill();
    if (item.expr === 'blush') {
      ctx.fillStyle = 'rgba(240, 98, 146, 0.65)';
      ctx.beginPath(); ctx.arc(-7.5, -1, 2.5, 0, Math.PI * 2); ctx.arc(7.5, -1, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.arc(0, -1.5, 2.3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawSantaHatIcon(ctx, color, trim) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(-18, 8); ctx.quadraticCurveTo(-2, -22, 18, -8); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = trim;
  const isW = (trim || '').toLowerCase() === '#ffffff';
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.roundRect(-20, 4, 40, 8, 4); ctx.fill();
  if (isW) ctx.stroke();
  ctx.beginPath(); ctx.arc(18, -8, 5, 0, Math.PI * 2); ctx.fill();
  if (isW) ctx.stroke();
  ctx.restore();
}

export class Stage2Decorator {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.fwCanvas = document.getElementById('s2-fw-overlay');
    this.fwCtx = this.fwCanvas ? this.fwCanvas.getContext('2d') : null;
    this.cb = callbacks;
    this.scene = 1;
    this.activePopupCat = null;
    this.ch = CH;
    this.lastWrapW = 0;
    this.lastWrapH = 0;
    this.finaleBgImg = null;
    this.cardName = '';
    this.stage1Score = null;
    this.customTextColorIdx = 1;
    this.time = 0;
    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.finaleLocked = false;
    this.finaleBgImg = null;
    this.stickers = { 1: [], 2: [], 3: [], 4: [] };
    this.selectedId = null;
    this.dragging = false;
    this.dragOffset = { x: 0, y: 0 };
    this.sleighCfg = { ...DEFAULT_SLEIGH_CONFIG, santaScarfIdx: 0 };
    this.combo = createDefaultCombo();
    this.selectedCombo = null;
    this.snow = Array.from({ length: 34 }, () => ({
      x: Math.random() * CW, y: Math.random() * CH, r: 1.5 + Math.random() * 2.5, speed: 18 + Math.random() * 32,
    }));
    this.fireworks = [];
    this.fwActive = false;
    this.fwTimer = 0;

    this.elSceneLabel = document.getElementById('s2-scene-label');
    this.elPalette = document.getElementById('s2-palette');
    this.elCatDock = document.getElementById('s2-cat-dock');
    this.elPickerPopup = document.getElementById('s2-picker-popup');
    this.elPickerTitle = document.getElementById('s2-picker-title');
    this.elPickerClose = document.getElementById('s2-picker-close');
    this.elItemGrid = document.getElementById('s2-item-grid');
    this.elCustomWishBox = document.getElementById('s2-custom-wish');
    this.elCustomWishInput = document.getElementById('s2-wish-input');
    this.elCustomWishGo = document.getElementById('s2-wish-go');
    this.elWishColors = document.getElementById('s2-wish-colors');
    this.elCardName = document.getElementById('s2-card-name');
    this.elControls = document.getElementById('s2-item-controls');
    this.elCtrlHandle = document.getElementById('s2-ctrl-drag-handle');
    this.elRotate = document.getElementById('ctrl-rotate');
    this.elScale = document.getElementById('ctrl-scale');
    this.elGreeting = document.getElementById('s2-greeting-banner');
    this.elSaveModal = document.getElementById('modal-save-next');
    this.elSaveTitle = document.getElementById('save-next-title');
    this.elSavePrimary = document.getElementById('btn-save-primary');
    this.elSaveMenu = document.getElementById('btn-save-menu');
    this.elFinaleModal = document.getElementById('modal-finale-end');
    this.ctrlDragging = false;
    this.ctrlStartY = 0;
    this.ctrlStartTop = 54;
    this.bindEvents();
  }

  resetAllDecorations() {
    this.stickers = { 1: [], 2: [], 3: [], 4: [] };
    this.sleighCfg = { ...DEFAULT_SLEIGH_CONFIG, santaScarfIdx: 0 };
    this.combo = createDefaultCombo();
    this.selectedId = null; this.selectedCombo = null;
    if (this.elControls) this.elControls.classList.add('hidden');
  }

  resize() {
    const wrap = this.canvas.parentElement;
    const w = wrap ? wrap.clientWidth : 0;
    const h = wrap ? wrap.clientHeight : 0;
    if (w > 0 && h > 0) {
      this.lastWrapW = w;
      this.lastWrapH = h;
      this.ch = Math.max(420, Math.min(760, Math.round(CW * (h / w))));
    } else {
      this.ch = CH;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = CW * dpr;
    this.canvas.height = this.ch * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  ensureCanvasFit() {
    const wrap = this.canvas.parentElement;
    if (!wrap) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (w > 0 && h > 0 && (w !== this.lastWrapW || h !== this.lastWrapH)) {
      this.resize();
    }
  }

  start(sceneNum = 1, stage1Score = null) {
    this.stage1Score = (typeof stage1Score === 'number') ? stage1Score : null;
    this.finaleLocked = false;
    if (this.elPalette) this.elPalette.classList.remove('locked');
    if (this.elFinaleModal) this.elFinaleModal.classList.add('hidden');
    this.resize();
    this.snow = Array.from({ length: 34 }, () => ({
      x: Math.random() * CW, y: Math.random() * this.ch, r: 1.5 + Math.random() * 2.5, speed: 18 + Math.random() * 32,
    }));
    this.setScene(sceneNum);
    this.running = true; this.lastTime = performance.now();
    cancelAnimationFrame(this.rafId); this.loop(this.lastTime);
  }

  stop() { this.running = false; cancelAnimationFrame(this.rafId); }

  closePicker() {
    this.activePopupCat = null;
    this.elPickerPopup.classList.add('hidden');
    if (this.elCustomWishBox) this.elCustomWishBox.classList.add('hidden');
    if (this.elItemGrid) this.elItemGrid.classList.remove('wish-grid');
    this.elCatDock.querySelectorAll('.cat-tile').forEach(b => b.classList.remove('active'));
  }

  setScene(num) {
    this.scene = num; this.selectedId = null; this.selectedCombo = null; this.fwActive = false;
    this.closePicker(); this.elGreeting.classList.add('hidden'); this.elSaveModal.classList.add('hidden');
    if (this.elFinaleModal) this.elFinaleModal.classList.add('hidden');
    this.elControls.classList.add('hidden');
    if (this.elSceneLabel) this.elSceneLabel.textContent = SCENE_TITLES[num] || '';
    this.renderCategoryDock(this.getCategoriesForScene(num));
  }

  getCategoriesForScene(num) {
    if (num === 1) return [
      { id: 'eye', icon: '👀', label: 'Eyes' }, { id: 'nose', icon: '🥕', label: 'Nose' },
      { id: 'mouth', icon: '😊', label: 'Mouth' }, { id: 'hat', icon: '🎩', label: 'Hat' },
      { id: 'scarf', icon: '🧣', label: 'Scarf' }, { id: 'arm', icon: '🌿', label: 'Arms' },
      { id: 'surround', icon: '🎁', label: 'Gifts' }, { id: 'text', icon: '💬', label: 'Text' },
    ];
    if (num === 2) return [
      { id: 'star', icon: '⭐', label: 'Star' }, { id: 'light', icon: '💡', label: 'Lights' },
      { id: 'treeDecor', icon: '🔮', label: 'Baubles' }, { id: 'model', icon: '🎅', label: 'Models' },
      { id: 'treeGifts', icon: '🎁', label: 'Gifts' }, { id: 'text', icon: '💬', label: 'Text' },
    ];
    if (num === 3) return [
      { id: 'sleigh', icon: '🛷', label: 'Sleigh' }, { id: 'face', icon: '🎅', label: 'Face' },
      { id: 'hatCoat', icon: '🎩', label: 'Hat & Coat' }, { id: 'santaScarf', icon: '🧣', label: 'Scarf' },
      { id: 'bird', icon: '🕊️', label: 'Birds' }, { id: 'antler', icon: '🦌', label: 'Antlers' },
      { id: 'furEyes', icon: '🎨', label: 'Fur & Eyes' }, { id: 'treeHouse', icon: '🎄', label: 'Tree & House' },
    ];
    return [
      { id: 'finaleWrite', icon: '✏️', label: 'Write' }, { id: 'finaleText', icon: '💬', label: 'Wish' },
      { id: 'bird', icon: '🕊️', label: 'Birds' }, { id: 'house', icon: '🏠', label: 'House' },
      { id: 'groundTree', icon: '🎄', label: 'Tree' }, { id: 'light', icon: '✨', label: 'Sparks' },
      { id: 'treeDecor', icon: '🔮', label: 'Baubles' }, { id: 'treeGifts', icon: '🎁', label: 'Gifts' },
    ];
  }

  renderCategoryDock(cats) {
    this.elCatDock.dataset.count = String(cats.length);
    const cols = cats.length === 8 ? 4 : cats.length === 6 ? 3 : Math.min(cats.length, 5);
    this.elCatDock.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    this.elCatDock.innerHTML = cats.map(c =>
      `<button class="cat-tile" data-cat="${c.id}" data-label="${c.label}">
        <span class="cat-icon">${c.icon}</span>
        <span class="cat-name">${c.label}</span>
      </button>`
    ).join('');
    this.elCatDock.querySelectorAll('.cat-tile').forEach(btn => {
      btn.onclick = () => {
        if (this.finaleLocked) return;
        audio.playChime();
        const catId = btn.dataset.cat;
        if (this.activePopupCat === catId && !this.elPickerPopup.classList.contains('hidden')) {
          this.closePicker(); return;
        }
        this.activePopupCat = catId;
        this.elCatDock.querySelectorAll('.cat-tile').forEach(b => b.classList.toggle('active', b === btn));
        this.openPickerPopup(catId, btn.dataset.label);
      };
    });
  }

  renderWishColors() {
    if (!this.elWishColors) return;
    this.elWishColors.innerHTML = CUSTOM_TEXT_COLORS.map((c, idx) =>
      `<button class="wish-color-dot ${idx === this.customTextColorIdx ? 'active' : ''}" data-idx="${idx}" style="background:${c.color};border-color:${c.border};"></button>`
    ).join('');
    this.elWishColors.querySelectorAll('.wish-color-dot').forEach(dot => {
      dot.onclick = () => { this.customTextColorIdx = Number(dot.dataset.idx); this.renderWishColors(); };
    });
  }

  submitCustomWish() {
    const raw = (this.elCustomWishInput?.value || '').trim();
    if (!raw) return;
    const palette = CUSTOM_TEXT_COLORS[this.customTextColorIdx] || CUSTOM_TEXT_COLORS[0];
    this.addSticker('text', { id: 'custom_' + Date.now(), name: raw, text: raw, color: palette.color, bg: palette.bg, border: palette.border });
    this.elCustomWishInput.value = '';
    this.closePicker();
  }

  openPickerPopup(cat, title) {
    this.elPickerTitle.textContent = title;
    const grid = this.elItemGrid; grid.innerHTML = '';

    if (cat === 'finaleWrite') {
      if (this.elCustomWishBox) { this.elCustomWishBox.classList.remove('hidden'); this.renderWishColors(); }
      grid.classList.remove('wish-grid');
      this.elPickerPopup.classList.remove('hidden');
      setTimeout(() => this.elCustomWishInput?.focus(), 60);
      return;
    }

    if (cat === 'finaleText') {
      if (this.elCustomWishBox) this.elCustomWishBox.classList.add('hidden');
      grid.classList.add('wish-grid');
      S2_FINALE_TEXT_CHIPS.forEach(item => {
        const el = document.createElement('button'); el.className = 'pal-item';
        el.innerHTML = `<div class="text-preview no-label-chip" style="color:${item.color};background:${item.bg};border-color:${item.border};font-family:'Fredoka',sans-serif;font-weight:700;font-size:12px;">${item.text}</div>`;
        el.onclick = () => { this.addSticker('text', item); this.closePicker(); };
        grid.appendChild(el);
      });
      this.elPickerPopup.classList.remove('hidden');
      return;
    }

    if (this.elCustomWishBox) this.elCustomWishBox.classList.add('hidden');
    if (this.elItemGrid) this.elItemGrid.classList.remove('wish-grid');

    if (this.scene === 3) {
      if (cat === 'hatCoat') {
        S2_SANTA_HATS.forEach((item, idx) => {
          const el = document.createElement('button');
          el.className = `pal-item ${this.sleighCfg.hatIdx === idx ? 'selected' : ''}`;
          const cv = document.createElement('canvas'); cv.width = 44; cv.height = 44;
          const cctx = cv.getContext('2d'); cctx.translate(22, 24); cctx.scale(0.67, 0.67);
          drawSantaHatIcon(cctx, item.color, item.trim);
          const lbl = document.createElement('span'); lbl.textContent = item.name;
          el.appendChild(cv); el.appendChild(lbl);
          el.onclick = () => { this.sleighCfg.hatIdx = idx; audio.playCatch(); this.closePicker(); };
          grid.appendChild(el);
        });
        S2_SANTA_COATS.forEach((item, idx) => {
          const el = document.createElement('button');
          el.className = `pal-item ${this.sleighCfg.coatIdx === idx ? 'selected' : ''}`;
          el.innerHTML = `<div class="swatch-dot" style="background:${item.color};"></div><span>${item.name}</span>`;
          el.onclick = () => { this.sleighCfg.coatIdx = idx; audio.playCatch(); this.closePicker(); };
          grid.appendChild(el);
        });
        this.elPickerPopup.classList.remove('hidden');
        return;
      }
      if (cat === 'furEyes') {
        S2_DEER_FURS.forEach((item, idx) => {
          const el = document.createElement('button');
          el.className = `pal-item ${this.sleighCfg.furIdx === idx ? 'selected' : ''}`;
          el.innerHTML = `<div class="swatch-dot" style="background:${item.color};"></div><span>${item.name}</span>`;
          el.onclick = () => { this.sleighCfg.furIdx = idx; audio.playCatch(); this.closePicker(); };
          grid.appendChild(el);
        });
        S2_DEER_EYES.forEach((item, idx) => {
          const el = document.createElement('button');
          el.className = `pal-item ${this.sleighCfg.deerEyeIdx === idx ? 'selected' : ''}`;
          const cv = document.createElement('canvas'); cv.width = 44; cv.height = 44;
          const cctx = cv.getContext('2d'); cctx.translate(22, 22);
          drawDeerEyeIcon(cctx, item.style);
          const lbl = document.createElement('span'); lbl.textContent = item.name;
          el.appendChild(cv); el.appendChild(lbl);
          el.onclick = () => { this.sleighCfg.deerEyeIdx = idx; audio.playCatch(); this.closePicker(); };
          grid.appendChild(el);
        });
        this.elPickerPopup.classList.remove('hidden');
        return;
      }
      if (cat === 'antler') {
        S2_ANTLERS.forEach((item, idx) => {
          const el = document.createElement('button');
          el.className = `pal-item ${this.sleighCfg.antlerIdx === idx ? 'selected' : ''}`;
          const cv = document.createElement('canvas'); cv.width = 44; cv.height = 44;
          const cctx = cv.getContext('2d'); cctx.translate(22, 24); cctx.scale(0.67, 0.67);
          drawAntlerIcon(cctx, item.style);
          const lbl = document.createElement('span'); lbl.textContent = item.name;
          el.appendChild(cv); el.appendChild(lbl);
          el.onclick = () => { this.sleighCfg.antlerIdx = idx; audio.playCatch(); this.closePicker(); };
          grid.appendChild(el);
        });
        this.elPickerPopup.classList.remove('hidden');
        return;
      }
      if (cat === 'treeHouse') {
        [...S2_GROUND_TREES.map(t => ({ ...t, sType: 'groundTree' })), ...S2_HOUSES.map(h => ({ ...h, sType: 'house' }))].forEach(item => {
          const el = document.createElement('button'); el.className = 'pal-item';
          const cv = document.createElement('canvas'); cv.width = 44; cv.height = 44;
          const cctx = cv.getContext('2d'); cctx.translate(22, item.sType === 'groundTree' ? 28 : 24); cctx.scale(0.42, 0.42);
          drawStage2Sticker(cctx, item.sType, item, 0);
          const lbl = document.createElement('span'); lbl.textContent = item.name;
          el.appendChild(cv); el.appendChild(lbl);
          el.onclick = () => { this.addSticker(item.sType, item); this.closePicker(); };
          grid.appendChild(el);
        });
        this.elPickerPopup.classList.remove('hidden');
        return;
      }
      if (['sleigh', 'face', 'santaScarf'].includes(cat)) {
        let list = [], cfgKey = '';
        if (cat === 'sleigh') { list = S2_SLEIGH_STYLES; cfgKey = 'sleighIdx'; }
        else if (cat === 'face') { list = S2_SANTA_FACES; cfgKey = 'faceIdx'; }
        else if (cat === 'santaScarf') { list = S2_SANTA_SCARVES; cfgKey = 'santaScarfIdx'; }
        list.forEach((item, idx) => {
          const el = document.createElement('button');
          el.className = `pal-item ${this.sleighCfg[cfgKey] === idx ? 'selected' : ''}`;
          if (cat === 'face') {
            const cv = document.createElement('canvas'); cv.width = 44; cv.height = 44;
            const cctx = cv.getContext('2d'); cctx.translate(22, 22);
            drawSantaFaceIcon(cctx, item);
            const lbl = document.createElement('span'); lbl.textContent = item.name;
            el.appendChild(cv); el.appendChild(lbl);
          } else {
            const swatch = item.body || item.color || '#2e7d32';
            el.innerHTML = `<div class="swatch-dot" style="background:${swatch};"></div><span>${item.name}</span>`;
          }
          el.onclick = () => { this.sleighCfg[cfgKey] = idx; audio.playCatch(); this.closePicker(); };
          grid.appendChild(el);
        });
        this.elPickerPopup.classList.remove('hidden');
        return;
      }
    }

    let items = [], sType = cat;
    if (cat === 'eye') items = S2_EYES;
    else if (cat === 'nose') items = S2_NOSES;
    else if (cat === 'mouth') items = S2_MOUTHS;
    else if (cat === 'hat') items = S2_HATS;
    else if (cat === 'scarf') items = S2_SCARVES;
    else if (cat === 'arm') items = S2_ARMS;
    else if (cat === 'surround') items = SNOWMAN_GIFTS;
    else if (cat === 'text') items = (this.scene === 2) ? S2_TREE_TEXT_STAMPS : S2_TEXT_STAMPS;
    else if (cat === 'star') items = S2_STARS;
    else if (cat === 'light') items = S2_LIGHTS;
    else if (cat === 'treeDecor') items = TREE_ORNAMENTS;
    else if (cat === 'treeGifts') items = TREE_GIFTS;
    else if (cat === 'model') items = TREE_MODELS;
    else if (cat === 'bird') items = S2_SKY_BIRDS;
    else if (cat === 'groundTree') items = S2_GROUND_TREES;
    else if (cat === 'house') items = S2_HOUSES;

    items.forEach(item => {
      const actualType = item.sType || sType;
      const el = document.createElement('button'); el.className = 'pal-item';
      if (actualType === 'text') {
        el.innerHTML = `<div class="text-preview no-label-chip" style="color:${item.color};background:${item.bg};border-color:${item.border};">${item.text || item.name}</div>`;
      } else {
        const cv = document.createElement('canvas'); cv.width = 44; cv.height = 44;
        const cctx = cv.getContext('2d'); cctx.translate(22, actualType === 'groundTree' ? 28 : 23);
        const sc = actualType === 'groundTree' ? 0.42 : 0.52; cctx.scale(sc, sc);
        drawStage2Sticker(cctx, actualType, item, 0, actualType !== 'light' && actualType !== 'arm');
        const label = document.createElement('span'); label.textContent = item.name;
        el.appendChild(cv); el.appendChild(label);
      }
      el.onclick = () => { this.addSticker(actualType, item); this.closePicker(); };
      grid.appendChild(el);
    });
    this.elPickerPopup.classList.remove('hidden');
  }

  addSticker(sType, item) {
    const id = 'stk_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    let x = CW / 2 + (Math.random() - 0.5) * 44;
    let y = this.ch / 2 + (Math.random() - 0.5) * 44;
    let flip = 1;
    if (sType === 'bird') { x = 70 + Math.random() * (CW - 140); y = 85 + Math.random() * 120; }
    else if (sType === 'groundTree' || sType === 'house') { x = 80 + Math.random() * (CW - 160); y = 435 + Math.random() * 55; }
    else if (this.scene === 1) {
      if (sType === 'hat') { x = CW / 2; y = Math.round(this.ch * 0.58) - 160; }
      else if (sType === 'eye') { x = CW / 2; y = Math.round(this.ch * 0.58) - 98; }
      else if (sType === 'nose') { x = CW / 2; y = Math.round(this.ch * 0.58) - 82; }
      else if (sType === 'mouth') { x = CW / 2; y = Math.round(this.ch * 0.58) - 64; }
      else if (sType === 'scarf') { x = CW / 2; y = Math.round(this.ch * 0.58) - 36; }
      else if (sType === 'arm') {
        const existingArms = (this.stickers[1] || []).filter(s => s.sType === 'arm').length;
        if (existingArms % 2 === 0) { x = CW / 2 + 102; y = Math.round(this.ch * 0.58) + 12; flip = 1; }
        else { x = CW / 2 - 102; y = Math.round(this.ch * 0.58) + 12; flip = -1; }
      } else if (sType === 'text') { x = CW / 2; y = 92; }
      else { x = Math.random() < 0.5 ? 74 : 376; y = 415 + (Math.random() - 0.5) * 56; }
    } else if (this.scene === 2) {
      if (sType === 'star') { x = CW / 2; y = Math.round(this.ch * 0.56) - 202; }
      else if (sType === 'text') { x = CW / 2; y = 84; }
      else if (sType === 'giftBox' || sType === 'toy') {
        x = CW / 2 + (Math.random() - 0.5) * 190; y = 450 + (Math.random() - 0.5) * 30;
      }
    } else if (this.scene === 4 && sType === 'text') { x = CW / 2; y = 92; }
    if (!this.stickers[this.scene]) this.stickers[this.scene] = [];
    const stk = { id, sType, item, x, y, rot: 0, scale: 1, flip };
    this.stickers[this.scene].push(stk);
    this.selectedId = id; this.selectedCombo = null;
    this.syncControls(); audio.playCatch();
  }

  syncControls() {
    if (this.scene === 4 && this.selectedCombo) {
      this.elControls.classList.remove('hidden');
      const _bl = document.getElementById('ctrl-lock');
      if (_bl) {
        const _target = (this.scene === 4 && this.selectedCombo) ? this.selectedCombo : this.stickers[this.scene]?.find(s => s.id === this.selectedId);
        _bl.classList.toggle('locked-active', !!(_target && _target.locked));
      }
      this.elRotate.value = 0; this.elRotate.disabled = true;
      this.elScale.value = this.selectedCombo.scale; this.elScale.disabled = false;
      return;
    }
    const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
    if (!stk) { this.elControls.classList.add('hidden'); return; }
    this.elControls.classList.remove('hidden');
    const _blStk = document.getElementById('ctrl-lock');
    if (_blStk) _blStk.classList.toggle('locked-active', !!stk.locked);
    this.elRotate.disabled = false; this.elScale.disabled = false;
    this.elRotate.value = Math.round((stk.rot * 180) / Math.PI);
    this.elScale.value = stk.scale;
  }

  launchFinale() {
    this.closePicker(); this.elSaveModal.classList.add('hidden');
    this.finaleLocked = true;
    if (this.elPalette) this.elPalette.classList.add('locked');
    this.fwActive = true; this.fwTimer = 0.2;
    this.elGreeting.classList.remove('hidden');
    audio.stopMusic();
    for (let i = 0; i < 6; i++) {
      this.spawnFirework(60 + Math.random() * (CW - 120), 65 + Math.random() * 220);
    }
    audio.playFinaleFanfare(() => {
      this.fwActive = false; this.elGreeting.classList.add('hidden');
      if (this.elFinaleModal) this.elFinaleModal.classList.remove('hidden');
      this.resetAllDecorations();
    }, 15000);
  }

  spawnFirework(x, y) {
    const palette = ['#ffd54f', '#ff5252', '#40c4ff', '#69f0ae', '#ff4081', '#ea80fc', '#ffab40', '#ffffff'];
    const basePalette = [
      palette[Math.floor(Math.random() * palette.length)],
      palette[Math.floor(Math.random() * palette.length)],
      palette[Math.floor(Math.random() * palette.length)],
    ];
    audio.playFireworkPop();
    const count = 42;
    // Outer vibrant multi-color ring
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
      const spd = 85 + Math.random() * 125;
      const col = palette[(i + Math.floor(Math.random() * 3)) % palette.length];
      this.fireworks.push({
        x, y, px: x, py: y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        life: 0.95 + Math.random() * 0.55, maxLife: 1.5,
        color: col, r: 2.2 + Math.random() * 2.2,
      });
    }
    // Inner glowing contrast ring
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const spd = 42 + Math.random() * 36;
      this.fireworks.push({
        x, y, px: x, py: y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        life: 0.7 + Math.random() * 0.35, maxLife: 1.05,
        color: basePalette[i % basePalette.length], r: 2.8 + Math.random() * 1.6,
      });
    }
  }

  toCanvasCoords(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: ((clientX - rect.left) / rect.width) * CW, y: ((clientY - rect.top) / rect.height) * this.ch };
  }

  bindEvents() {
    const commitCardName = () => {
      const val = (this.elCardName.value || '').trim();
      this.cardName = val;
      this.elCardName.value = '';
      audio.playChime();
    };
    const btnNameOk = document.getElementById('btn-s2-name-ok');
    if (btnNameOk) btnNameOk.onclick = commitCardName;
    this.elCardName.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); commitCardName(); }
    });
    window.addEventListener('resize', () => { if (this.running) this.resize(); });
    this.elPickerClose.onclick = () => { audio.playChime(); this.closePicker(); };
    if (this.elCustomWishGo) this.elCustomWishGo.onclick = () => { audio.playChime(); this.submitCustomWish(); };
    if (this.elCustomWishInput) {
      this.elCustomWishInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); this.submitCustomWish(); }
      });
    }
    if (this.elCtrlHandle) {
      this.elCtrlHandle.addEventListener('pointerdown', (e) => {
        e.stopPropagation(); this.ctrlDragging = true; this.ctrlStartY = e.clientY;
        this.ctrlStartTop = parseFloat(this.elControls.style.top || '54') || 54;
      });
    }
    window.addEventListener('pointermove', (e) => {
      if (this.ctrlDragging) {
        const wrapH = this.elControls.parentElement?.clientHeight || 500;
        const nextTop = Math.max(8, Math.min(wrapH - 52, this.ctrlStartTop + (e.clientY - this.ctrlStartY)));
        this.elControls.style.top = `${nextTop}px`; return;
      }
      if (!this.dragging || this.finaleLocked) return;
      const pt = this.toCanvasCoords(e.clientX, e.clientY);
      if (this.scene === 4 && this.selectedCombo) {
        if (this.selectedCombo.locked) return;
        this.selectedCombo.x = Math.max(40, Math.min(CW - 40, pt.x + this.dragOffset.x));
        this.selectedCombo.y = Math.max(60, Math.min(this.ch - 40, pt.y + this.dragOffset.y)); return;
      }
      const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) {
        if (stk.locked) return;
        stk.x = Math.max(18, Math.min(CW - 18, pt.x + this.dragOffset.x));
        stk.y = Math.max(18, Math.min(this.ch - 18, pt.y + this.dragOffset.y));
      }
    });
    window.addEventListener('pointerup', () => { this.dragging = false; this.ctrlDragging = false; });
    window.addEventListener('pointercancel', () => { this.dragging = false; this.ctrlDragging = false; });
    this.elRotate.addEventListener('input', (e) => {
      const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) stk.rot = (Number(e.target.value) * Math.PI) / 180;
    });
    this.elScale.addEventListener('input', (e) => {
      if (this.scene === 4 && this.selectedCombo) { this.selectedCombo.scale = Number(e.target.value); return; }
      const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) stk.scale = Number(e.target.value);
    });
    document.getElementById('ctrl-flip').onclick = () => {
      audio.playChime(); const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) stk.flip *= -1;
    };
    const btnLock = document.getElementById('ctrl-lock');
    if (btnLock) {
      btnLock.onclick = () => {
        audio.playChime();
        if (this.scene === 4 && this.selectedCombo) {
          this.selectedCombo.locked = !this.selectedCombo.locked;
          btnLock.classList.toggle('locked-active', !!this.selectedCombo.locked);
          return;
        }
        const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
        if (stk) {
          stk.locked = !stk.locked;
          btnLock.classList.toggle('locked-active', !!stk.locked);
        }
      };
    }
    document.getElementById('ctrl-delete').onclick = () => {
      audio.playChime(); const arr = this.stickers[this.scene]; if (!arr) return;
      this.stickers[this.scene] = arr.filter(s => s.id !== this.selectedId);
      this.selectedId = null; this.syncControls();
    };
    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.finaleLocked) return;
      audio.ensureCtx(); this.closePicker();
      const pt = this.toCanvasCoords(e.clientX, e.clientY);
      const arr = this.stickers[this.scene] || [];
      for (let i = arr.length - 1; i >= 0; i--) {
        const s = arr[i];
        const halfW = (s.sType === 'text' ? 42 : s.sType === 'bird' ? 16 : s.sType === 'house' ? 28 : s.sType === 'groundTree' ? 24 * (s.item?.scale || 1) : s.sType === 'scarf' ? 26 : s.sType === 'hat' ? 26 : 19) * s.scale;
        const halfH = (s.sType === 'text' ? 16 : s.sType === 'bird' ? 14 : s.sType === 'house' ? 28 : s.sType === 'groundTree' ? 34 * (s.item?.scale || 1) : s.sType === 'hat' ? 18 : 19) * s.scale;
        const dx = pt.x - s.x, dy = pt.y - s.y;
        const cos = Math.cos(-s.rot), sin = Math.sin(-s.rot);
        const lx = dx * cos - dy * sin, ly = dx * sin + dy * cos;
        if (Math.abs(lx) <= halfW && Math.abs(ly) <= halfH) {
          this.selectedId = s.id; this.selectedCombo = null; this.dragging = true;
          this.dragOffset = { x: s.x - pt.x, y: s.y - pt.y }; this.syncControls(); return;
        }
      }
      if (this.scene === 4) {
        for (let i = this.combo.length - 1; i >= 0; i--) {
          const g = this.combo[i];
          if (Math.hypot(pt.x - g.x, pt.y - g.y) < 58 * g.scale) {
            this.selectedCombo = g; this.selectedId = null; this.dragging = true;
            this.dragOffset = { x: g.x - pt.x, y: g.y - pt.y }; this.syncControls(); return;
          }
        }
      }
      this.selectedId = null; this.selectedCombo = null; this.syncControls();
    });
  }

  saveCardToGallery() {
    if (this.finaleLocked) return;
    this.closePicker();
    const prevSel = this.selectedId, prevCombo = this.selectedCombo;
    this.selectedId = null; this.selectedCombo = null; this.render();
    const dataUrl = this.canvas.toDataURL('image/png');
    this.selectedId = prevSel; this.selectedCombo = prevCombo;
    const sceneShort = { 1: 'Snowman', 2: 'Tree', 3: 'Sleigh', 4: 'Holiday' };
    const player = this.cardName.trim();
    const label = sceneShort[this.scene] || 'Card';
    const title = player ? `${player}-${label}` : `${label} Card`;
    this.cb.onSaveCard({ id: Date.now(), title, scene: this.scene, dataUrl, date: new Date().toLocaleDateString() });
    audio.playGiftReveal();
    this.elSaveTitle.textContent = 'Card Saved';
    if (this.scene < 4) {
      this.elSavePrimary.textContent = 'Next';
      this.elSavePrimary.onclick = () => {
        audio.playChime(); this.elSaveModal.classList.add('hidden'); this.setScene(this.scene + 1);
      };
    } else {
      const snap = new Image();
      snap.src = dataUrl;
      this.finaleBgImg = snap;
      this.elSavePrimary.textContent = 'Complete';
      this.elSavePrimary.onclick = () => { audio.playChime(); this.launchFinale(); };
    }
    this.elSaveModal.classList.remove('hidden');
  }

  drawCardBackground(ctx) {
    const ch = this.ch;
    const sky = ctx.createLinearGradient(0, 0, 0, ch);
    if (this.scene === 3 || this.scene === 4) {
      sky.addColorStop(0, '#1e4d7b'); sky.addColorStop(0.6, '#64b5f6'); sky.addColorStop(1, '#e8f4fc');
    } else {
      sky.addColorStop(0, '#8ec5fc'); sky.addColorStop(0.55, '#d5ecff'); sky.addColorStop(1, '#f4f9ff');
    }
    ctx.fillStyle = sky; ctx.fillRect(0, 0, CW, ch);
    ctx.fillStyle = '#f5faff';
    ctx.beginPath();
    ctx.moveTo(0, ch * 0.72); ctx.quadraticCurveTo(CW * 0.5, ch * 0.65, CW, ch * 0.74);
    ctx.lineTo(CW, ch); ctx.lineTo(0, ch); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,213,79,0.82)'; ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, CW - 6, ch - 6);
  }

  drawStickers(ctx, sceneNum, offsetX = 0, offsetY = 0, scale = 1, allowSelection = true, excludeText = false) {
    const list = this.stickers[sceneNum] || [];
    list.forEach(s => {
      if (excludeText) {
        if (s.sType === 'text') return;
        const dx = s.x - CW / 2;
        if (sceneNum === 1) {
          const sy = Math.round(this.ch * 0.58);
          const dy = s.y - sy;
          if (Math.abs(dx) > 78 || dy < -150 || dy > 95) return;
        } else if (sceneNum === 2) {
          const ty = Math.round(this.ch * 0.56);
          const dy = s.y - ty;
          const maxW = Math.max(26, ((dy + 148) / 278) * 138);
          if (dy < -165 || dy > 140 || Math.abs(dx) > maxW) return;
        }
      }
      ctx.save();
      ctx.translate(offsetX + (s.x - CW / 2) * scale, offsetY + (s.y - this.ch / 2) * scale);
      ctx.rotate(s.rot); ctx.scale(s.scale * s.flip * scale, s.scale * scale);
      drawStage2Sticker(ctx, s.sType, s.item, this.time, true);
      if (allowSelection && s.id === this.selectedId) {
        ctx.strokeStyle = '#d32f2f'; ctx.lineWidth = 2 / s.scale; ctx.setLineDash([4, 3]);
        const r = s.sType === 'text' ? 42 : 34;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
    });
  }

  drawCardName(ctx) {
    const text = this.cardName.trim(); if (!text) return;
    const topY = this.ch / 20;
    ctx.save();
    ctx.font = '700 22px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#ffd700';
    ctx.fillText(text, CW / 2, topY);
    ctx.restore();
  }

  drawScoreBadge(ctx) {
    if (this.stage1Score === null || this.stage1Score === undefined) return;
    const botY = this.ch - (this.ch / 25);
    const label = `★ ${this.stage1Score} ★`;
    ctx.save();
    ctx.font = '700 19px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = '#ffd700';
    ctx.fillText(label, CW / 2, botY);
    ctx.restore();
  }

  render() {
    this.ensureCanvasFit();
    const ctx = this.ctx; ctx.clearRect(0, 0, CW, this.ch);
    if (this.fwCtx && this.fwCanvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (this.fwCanvas.width !== Math.round(CW * dpr) || this.fwCanvas.height !== Math.round(this.ch * dpr)) {
        this.fwCanvas.width = Math.round(CW * dpr);
        this.fwCanvas.height = Math.round(this.ch * dpr);
      }
      this.fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.fwCtx.clearRect(0, 0, CW, this.ch);
    }
    const fwTarget = this.fwCtx || ctx;
    if (this.finaleLocked && this.finaleBgImg && this.finaleBgImg.complete && this.finaleBgImg.naturalWidth > 0) {
      ctx.drawImage(this.finaleBgImg, 0, 0, CW, this.ch);
      this.drawFireworks(fwTarget);
      return;
    }
    this.drawCardBackground(ctx);
    this.snow.forEach(s => {
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      if (s.r > 3.2) { ctx.translate(s.x, s.y); drawSnowflake(ctx, s.r * 2.2, '#fff'); }
      ctx.restore();
    });
    if (this.scene === 1) {
      drawBlankSnowman(ctx, CW / 2, Math.round(this.ch * 0.58), 1.1);
      this.drawStickers(ctx, 1, CW / 2, this.ch / 2, 1, true);
    } else if (this.scene === 2) {
      drawPineTreeBase(ctx, CW / 2, Math.round(this.ch * 0.56), 1.08);
      this.drawStickers(ctx, 2, CW / 2, this.ch / 2, 1, true);
    } else if (this.scene === 3) {
      drawCustomSleighSet(ctx, 132, Math.round(this.ch * 0.43), 1.1, this.sleighCfg, this.time * 5);
      this.drawStickers(ctx, 3, CW / 2, this.ch / 2, 1, true);
    } else {
      this.combo.forEach(g => {
        ctx.save();
        if (g.id === 'snowman') {
          drawBlankSnowman(ctx, g.x, g.y, g.scale * 1.1);
          this.drawStickers(ctx, 1, g.x, g.y - 46 * g.scale, g.scale, false, true);
        } else if (g.id === 'tree') {
          drawPineTreeBase(ctx, g.x, g.y, g.scale);
          this.drawStickers(ctx, 2, g.x, g.y - 34 * g.scale, g.scale, false, true);
        } else if (g.id === 'sleigh') {
          drawCustomSleighSet(ctx, g.x - 42 * g.scale, g.y, g.scale * 0.99, this.sleighCfg, this.time * 5);
        }
        if (this.selectedCombo && this.selectedCombo.id === g.id) {
          ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.arc(g.x, g.y, 58 * g.scale, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.restore();
      });
      this.drawStickers(ctx, 4, CW / 2, this.ch / 2, 1, true);
    }
    this.drawCardName(ctx); this.drawScoreBadge(ctx);
    this.drawFireworks(fwTarget);
  }

  drawFireworks(ctx) {
    this.fireworks.forEach(p => {
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.save();
      ctx.globalAlpha = alpha * 0.65;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.2, p.r * 0.9);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.px ?? p.x, p.py ?? p.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.globalAlpha = alpha;
      const g = ctx.createRadialGradient(p.x, p.y, 0.4, p.x, p.y, p.r * 2.2);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.4, p.color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }

  loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now; this.time += dt;
    this.snow.forEach(s => { s.y += s.speed * dt; if (s.y > this.ch + 6) { s.y = -6; s.x = Math.random() * CW; } });
    if (this.fwActive) {
      this.fwTimer -= dt;
      if (this.fwTimer <= 0) {
        this.fwTimer = 0.42 + Math.random() * 0.25;
        this.spawnFirework(55 + Math.random() * (CW - 110), 60 + Math.random() * 215);
        if (Math.random() < 0.35) {
          this.spawnFirework(55 + Math.random() * (CW - 110), 60 + Math.random() * 215);
        }
      }
    }
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const p = this.fireworks[i];
      p.px = p.x; p.py = p.y;
      p.vx *= 0.985;
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 88 * dt; p.life -= dt;
      if (p.life <= 0) this.fireworks.splice(i, 1);
    }
    this.render(); this.rafId = requestAnimationFrame((t) => this.loop(t));
  }
}
