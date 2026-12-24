// GameNoel 4 Stage 1
import {
  LEVEL_DEFS,
  LEVEL_TARGETS,
  LEVEL_DURATIONS,
  CATEGORY_META,
  CANDY_VARIANTS,
  ORNAMENT_VARIANTS,
  TOY_VARIANTS,
  MINI_CHAR_VARIANTS,
  GIFT_BOX_COLORS,
  PRIZE_META,
  SANTA_DECOR_VARIANTS,
  DEFAULT_SLEIGH_CONFIG,
} from './catalog.js';
import {
  drawStage1Item,
  drawStockingPair,
  drawCustomSleighSet,
  drawReindeer,
  drawSnowflake,
  drawStage1BgProps,
  drawStage1SimpleSnowman,
} from './sprites.js';
import { audio } from './audio.js';

const W = 450;
const H = 800;
const STOCKING_WIDTHS = { 1: 61, 2: 101, 3: 131 };
const POWERUP_DURATIONS = { 2: 12, 3: 8 };
const ACTIVE_ARROW_CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='24' viewBox='0 0 40 24'%3E%3Cpath d='M13 7.3L4 12l9 4.7M27 7.3l9 4.7-9 4.7' fill='none' stroke='%23fff8e1' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='20' cy='12' r='3.6' fill='%23fff8e1'/%3E%3Cpath d='M13 7.3L4 12l9 4.7M27 7.3l9 4.7-9 4.7' fill='none' stroke='%23ff9800' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='20' cy='12' r='2.3' fill='%23ffd54f'/%3E%3C/svg%3E") 20 12, ew-resize`;

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class Stage1Game {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cb = callbacks;
    this.running = false;
    this.paused = false;
    this.waitingForStart = false;
    this.rafId = null;
    this.lastTime = 0;
    this.time = 0;

    this.mode = 'fast';
    this.levelIdx = 0;
    this.score = 0;
    this.levelStartScore = 0;
    this.counts = {};
    this.spawnCounts = {};
    this.target = 110;
    this.levelTimeLeft = 60;
    this.levelTotalTime = 60;
    this.x2Spawned = false;
    this.x3Spawned = false;
    this.graySnowTimer = 0;
    this.graySnowSeq = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.comboTimer = 0;
    this.comboMaxTime = 1.2;
    this.stockingScaleY = 1;
    this.shakeTime = 0;
    this.shakeAmp = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.comboTimer = 0;
    this.comboMaxTime = 1.2;
    this.stockingScaleY = 1;
    this.shakeTime = 0;
    this.shakeAmp = 0;

    this.stockingX = W / 2;
    this.targetX = W / 2;
    this.stockingY = H - 78;
    this.powerMult = 1;
    this.powerTimer = 0;
    this.powerMaxDuration = 12;

    this.deerPatrol = { x: W - 78, dir: -1, speed: 46, footTimer: 0 };
    this.footprints = [];

    this.snowflakes = [];
    this.caravans = [];
    this.gifts = [];
    this.popups = [];
    this.particles = [];
    this.confetti = [];
    this.keys = { left: false, right: false };
    this.dragging = false;
    this.mouseFollowActive = false;
    this.isPointerHoveringStocking = false;

    this.elLevel = document.getElementById('s1-level-text');
    this.elTimer = document.getElementById('s1-timer');
    this.elTimerPill = document.getElementById('s1-timer-pill');
    this.elScore = document.getElementById('s1-score');
    this.elProgress = document.getElementById('s1-progress-strip');
    this.elPowerBar = document.getElementById('s1-powerup-bar');
    this.elPowerLabel = document.getElementById('s1-powerup-label');
    this.elPowerFill = document.getElementById('s1-powerup-fill');
    this.elPowerTimer = document.getElementById('s1-powerup-timer');
    this.elLevelBanner = document.getElementById('s1-levelup-banner');
    this.elLvEmoji = document.getElementById('levelup-emoji');
    this.elLvTitle = document.getElementById('levelup-title');
    this.elLvDesc = document.getElementById('levelup-desc');
    this.elLvActions = document.getElementById('levelup-actions');

    this.initScenery();
    this.bindEvents();
  }

  getStockingWidth() {
    return STOCKING_WIDTHS[this.powerMult] || STOCKING_WIDTHS[1];
  }

  initScenery() {
    this.snowflakes = Array.from({ length: 48 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 1.5 + Math.random() * 3, speed: 24 + Math.random() * 52,
      drift: Math.random() * 20 - 10, alpha: 0.45 + Math.random() * 0.5,
    }));
    this.caravans = [
      { x: -160, y: 158, speed: 92, scale: 0.58 * 1.1, dropTimer: 0.45 },
      { x: 140, y: 235, speed: 78, scale: 0.50 * 1.1, dropTimer: 0.7 },
      { x: -420, y: 310, speed: 86, scale: 0.54 * 1.1, dropTimer: 0.9 },
    ];
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = W * dpr;
    this.canvas.height = H * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start(mode = 'fast') {
    this.mode = mode === 'classic' ? 'classic' : 'fast';
    this.levelIdx = 0;
    this.score = 0;
    this.levelStartScore = 0;
    this.startLevelState();
    this.resize();
    this.updateHUD();
    this.running = true;
    this.lastTime = performance.now();
    cancelAnimationFrame(this.rafId);
    this.loop(this.lastTime);
  }

  startLevelState() {
    const modeKey = this.mode === 'classic' ? 'classic' : 'fast';
    this.target = LEVEL_TARGETS[modeKey][this.levelIdx];
    this.levelTotalTime = LEVEL_DURATIONS[modeKey][this.levelIdx];
    this.levelTimeLeft = this.levelTotalTime;
    this.x2Spawned = false;
    this.x3Spawned = false;
    this.graySnowTimer = 0;
    this.graySnowSeq = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.comboTimer = 0;
    this.stockingScaleY = 1;
    this.shakeTime = 0;
    this.shakeAmp = 0;
    this.resetLevelCounts();
    this.gifts = [];
    this.popups = [];
    this.particles = [];
    this.confetti = [];
    this.footprints = [];
    this.powerMult = 1;
    this.powerTimer = 0;
    this.stockingX = W / 2;
    this.targetX = W / 2;
    this.deerPatrol.x = W - 78;
    this.deerPatrol.dir = -1;
    this.mouseFollowActive = false;
    this.dragging = false;
    this.paused = false;
    this.waitingForStart = true;
    this.elLevelBanner.classList.add('hidden');
  }

  retryLevel() {
    this.score = 0;
    this.levelStartScore = 0;
    this.startLevelState();
    this.updateHUD();
    this.lastTime = performance.now();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  resetLevelCounts() {
    this.counts = {};
    this.spawnCounts = {};
    LEVEL_DEFS[this.levelIdx].categories.forEach(c => {
      this.counts[c] = 0;
      this.spawnCounts[c] = 0;
    });
  }

  spawnConfettiBurst(count = 75) {
    const palette = ['#ffd54f', '#ef5350', '#66bb6a', '#42a5f5', '#ff80ab', '#ffffff'];
    for (let i = 0; i < count; i++) {
      this.confetti.push({
        x: W / 2 + (Math.random() - 0.5) * 140,
        y: H * 0.42 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 280,
        vy: -140 - Math.random() * 220,
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 10,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1.6 + Math.random() * 1.1, maxLife: 2.7,
      });
    }
  }

  advanceToNextLevel() {
    this.paused = true;
    const clearedLevel = LEVEL_DEFS[this.levelIdx].level;
    this.spawnConfettiBurst(80);
    audio.playLevelUp();

    this.levelIdx++;
    this.levelStartScore = this.score;
    this.elLvEmoji.textContent = '🎉';
    this.elLvTitle.textContent = `LEVEL ${clearedLevel} CLEAR!`;
    this.elLvDesc.textContent = `Score: ${this.score} ★`;
    this.elLvActions.innerHTML = `<button id="btn-levelup-ok" class="btn-modal-action primary">Next</button>`;
    this.elLevelBanner.classList.remove('hidden');

    document.getElementById('btn-levelup-ok').onclick = () => {
      audio.playChime();
      this.startLevelState();
      this.updateHUD();
      this.lastTime = performance.now();
    };
  }

  finishStage1() {
    this.paused = true;
    this.spawnConfettiBurst(110);
    audio.playFinaleFanfare();
    this.elLvEmoji.textContent = '🏆';
    this.elLvTitle.textContent = 'CONGRATULATIONS!';
    this.elLvDesc.textContent = `Score: ${this.score} ★`;
    this.elLvActions.innerHTML = `<button id="btn-levelup-ok" class="btn-modal-action primary">Next</button>`;
    this.elLevelBanner.classList.remove('hidden');
    document.getElementById('btn-levelup-ok').onclick = () => {
      audio.playChime();
      this.elLevelBanner.classList.add('hidden');
      this.stop();
      this.cb.onComplete(this.score);
    };
  }

  showFailBanner() {
    this.paused = true;
    this.score = 0;
    this.levelStartScore = 0;
    audio.playFail();
    const def = LEVEL_DEFS[this.levelIdx];
    const summary = def.categories
      .map(c => `${CATEGORY_META[c].icon} ${this.counts[c] || 0}/${this.target}`)
      .join('  ');
    this.elLvEmoji.textContent = '⏰';
    this.elLvTitle.textContent = 'NOT ENOUGH YET!';
    this.elLvDesc.textContent = `Score reset: ${this.score} ★\n${summary}`;
    this.elLvActions.innerHTML = `
      <button id="btn-retry-lv" class="btn-modal-action primary">Retry</button>
      <button id="btn-fail-menu" class="btn-modal-action secondary">Menu</button>
    `;
    this.elLevelBanner.classList.remove('hidden');
    document.getElementById('btn-retry-lv').onclick = () => {
      audio.playChime();
      this.retryLevel();
    };
    document.getElementById('btn-fail-menu').onclick = () => {
      audio.playChime();
      this.elLevelBanner.classList.add('hidden');
      this.stop();
      this.cb.onMenu();
    };
  }

  getClientToLogical(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const inside = clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
    return {
      x: ((clientX - rect.left) / rect.width) * W,
      y: ((clientY - rect.top) / rect.height) * H,
      inside,
    };
  }

  isPointOnStocking(lx, ly) {
    const halfW = this.getStockingWidth() * 0.65;
    return Math.abs(lx - this.stockingX) <= halfW && Math.abs(ly - this.stockingY) <= 44;
  }

  bindEvents() {
    this.canvas.addEventListener('pointerdown', (e) => {
      audio.ensureCtx();
      if (!this.running || this.paused) return;
      const pt = this.getClientToLogical(e.clientX, e.clientY);
      if (e.pointerType === 'mouse') {
        if (e.button !== 0) return; // left click only
        if (this.isPointOnStocking(pt.x, pt.y)) {
          if (this.waitingForStart) {
            this.waitingForStart = false;
            this.mouseFollowActive = true;
            this.targetX = pt.x;
            this.canvas.style.cursor = ACTIVE_ARROW_CURSOR;
            audio.playChime();
          } else {
            this.mouseFollowActive = !this.mouseFollowActive;
            if (this.mouseFollowActive) this.targetX = pt.x;
            this.canvas.style.cursor = this.mouseFollowActive ? ACTIVE_ARROW_CURSOR : 'pointer';
          }
        }
      } else {
        if (this.waitingForStart) {
          if (this.isPointOnStocking(pt.x, pt.y)) {
            this.waitingForStart = false;
            this.dragging = true;
            this.targetX = pt.x;
            audio.playChime();
          }
          return;
        }
        this.dragging = true;
        this.targetX = pt.x;
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.running) return;
      const pt = this.getClientToLogical(e.clientX, e.clientY);
      if (e.pointerType === 'mouse') {
        this.isPointerHoveringStocking = pt.inside && this.isPointOnStocking(pt.x, pt.y);
        if (this.mouseFollowActive && pt.inside && !this.paused) {
          this.targetX = pt.x;
        }
        if (this.mouseFollowActive && pt.inside) {
          this.canvas.style.cursor = ACTIVE_ARROW_CURSOR;
        } else if (this.isPointerHoveringStocking) {
          this.canvas.style.cursor = 'pointer';
        } else {
          this.canvas.style.cursor = 'default';
        }
      } else if (this.dragging) {
        this.targetX = pt.x;
      }
    });

    const endDrag = () => { this.dragging = false; };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    window.addEventListener('keydown', (e) => {
      if (!this.running) return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') this.keys.left = true;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') this.keys.right = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') this.keys.left = false;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') this.keys.right = false;
    });
  }

  pickBalancedCategory(cats) {
    if (!cats.length) return 'candy';
    const minCount = Math.min(...cats.map(c => this.spawnCounts[c] || 0));
    const eligible = cats.filter(c => (this.spawnCounts[c] || 0) <= minCount + 2);
    return eligible[Math.floor(Math.random() * eligible.length)];
  }

  pickRandomGift(spawnX, spawnY) {
    const cats = LEVEL_DEFS[this.levelIdx].categories;
    const category = this.pickBalancedCategory(cats);
    this.spawnCounts[category] = (this.spawnCounts[category] || 0) + 1;

    let variant;
    if (category === 'candy') variant = CANDY_VARIANTS[Math.floor(Math.random() * CANDY_VARIANTS.length)];
    else if (category === 'ornament') variant = ORNAMENT_VARIANTS[Math.floor(Math.random() * ORNAMENT_VARIANTS.length)];
    else if (category === 'toy') variant = TOY_VARIANTS[Math.floor(Math.random() * TOY_VARIANTS.length)];
    else if (category === 'miniChar') variant = MINI_CHAR_VARIANTS[Math.floor(Math.random() * MINI_CHAR_VARIANTS.length)];
    else if (category === 'giftBox') variant = GIFT_BOX_COLORS[Math.floor(Math.random() * GIFT_BOX_COLORS.length)];
    else variant = SANTA_DECOR_VARIANTS[Math.floor(Math.random() * SANTA_DECOR_VARIANTS.length)];

    const levelBoost = this.levelIdx * 20;
    const speedBase = 215 + levelBoost;
    return {
      x: spawnX, y: spawnY,
      vy: speedBase + Math.random() * 135,
      swayAmp: 10 + Math.random() * 16,
      swaySpeed: 1.8 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      rot: (Math.random() - 0.5) * 0.45,
      vrot: (Math.random() - 0.5) * 1.8,
      category, variant,
    };
  }

  spawnSparkles(x, y, color = '#ffd54f', count = 12) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 110;
      this.particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 35,
        life: 0.45 + Math.random() * 0.35, maxLife: 0.8,
        r: 2.5 + Math.random() * 3, color,
      });
    }
  }

  updateConfetti(dt) {
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 320 * dt; c.rot += c.vrot * dt; c.life -= dt;
      if (c.life <= 0) this.confetti.splice(i, 1);
    }
  }

  update(dt) {
    this.time += dt;
    if (this.waitingForStart) {
      this.snowflakes.forEach(s => {
        s.y += s.speed * dt;
        s.x += (s.drift + Math.sin(this.time + s.y * 0.02) * 14) * dt;
        if (s.y > H + 8) { s.y = -8; s.x = Math.random() * W; }
      });
      return;
    }
    this.levelTimeLeft -= dt;

    if (!this.x2Spawned && this.levelTimeLeft <= this.levelTotalTime * (2 / 3)) {
      this.x2Spawned = true;
      this.gifts.push({ x: W * 0.45, y: 185, vy: 155, swayAmp: 10, swaySpeed: 2.2, phase: 0, rot: 0, vrot: 0, category: 'powerup', mult: 2 });
    }
    if (!this.x3Spawned && this.levelTimeLeft <= this.levelTotalTime * (1 / 3)) {
      this.x3Spawned = true;
      this.gifts.push({ x: W * 0.58, y: 175, vy: 165, swayAmp: 10, swaySpeed: 2.5, phase: 1.2, rot: 0, vrot: 0, category: 'powerup', mult: 3 });
    }

    if (this.mode === 'classic') {
      this.graySnowTimer += dt;
      if (this.graySnowTimer >= 10) {
        this.graySnowTimer -= 10;
        this.graySnowSeq++;
        this.gifts.push({
          x: 60 + Math.random() * (W - 120), y: 120, vy: 210 + this.levelIdx * 15,
          swayAmp: 14, swaySpeed: 2.1, phase: Math.random() * Math.PI * 2,
          rot: 0, vrot: 1.4, category: 'graySnowflake', seq: this.graySnowSeq,
        });
      }
    }

    if (this.levelTimeLeft <= 0) {
      this.levelTimeLeft = 0;
      const allDone = this.isLevelComplete();
      this.updateHUD();
      if (allDone) {
        if (this.levelIdx < LEVEL_DEFS.length - 1) this.advanceToNextLevel();
        else this.finishStage1();
      } else {
        this.showFailBanner();
      }
      return;
    }

    const moveSpd = 430;
    if (this.keys.left) this.targetX -= moveSpd * dt;
    if (this.keys.right) this.targetX += moveSpd * dt;

    const currentW = this.getStockingWidth();
    const minX = Math.min(W / 2, currentW * 0.44);
    const maxX = Math.max(W / 2, W - currentW * 0.44);
    this.targetX = Math.max(minX, Math.min(maxX, this.targetX));
    this.stockingX += (this.targetX - this.stockingX) * Math.min(1, dt * 16);

    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        if (this.combo >= 2) {
          this.popups.push({ x: this.stockingX, y: this.stockingY - 30, text: `COMBO x${this.combo}!`, color: '#e65100', life: 1.25 });
        }
        this.comboTimer = 0; this.combo = 0;
      }
    }
    this.stockingScaleY += (1 - this.stockingScaleY) * Math.min(1, dt * 16);
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
    }

    if (this.powerTimer > 0) {
      this.powerTimer -= dt;
      if (this.powerTimer <= 0) { this.powerTimer = 0; this.powerMult = 1; }
    }

    this.deerPatrol.x += this.deerPatrol.dir * this.deerPatrol.speed * dt;
    if (this.deerPatrol.x <= 108) { this.deerPatrol.x = 108; this.deerPatrol.dir = 1; }
    else if (this.deerPatrol.x >= W - 48) { this.deerPatrol.x = W - 48; this.deerPatrol.dir = -1; }
    this.deerPatrol.footTimer -= dt;
    if (this.deerPatrol.footTimer <= 0) {
      this.deerPatrol.footTimer = 0.24;
      const hindX = this.deerPatrol.x - this.deerPatrol.dir * 16;
      const hindY = H * 0.73 + 27;
      this.footprints.push({ x: hindX, y: hindY, life: 2.2, maxLife: 2.2 });
    }
    for (let i = this.footprints.length - 1; i >= 0; i--) {
      this.footprints[i].life -= dt;
      if (this.footprints[i].life <= 0) this.footprints.splice(i, 1);
    }

    this.snowflakes.forEach(s => {
      s.y += s.speed * dt;
      s.x += (s.drift + Math.sin(this.time + s.y * 0.02) * 14) * dt;
      if (s.y > H + 8) { s.y = -8; s.x = Math.random() * W; }
    });

    const baseInterval = Math.max(0.18, 0.44 - this.levelIdx * 0.02);
    const dropInterval = this.powerMult > 1 ? Math.max(0.11, baseInterval - 0.1) : baseInterval;
    const speedBoost = this.powerMult > 1 ? 1.25 : 1.0;

    this.caravans.forEach(c => {
      c.x += c.speed * speedBoost * dt;
      if (c.x > W + 210) c.x = -210 - Math.random() * 120;
      c.dropTimer -= dt;
      if (c.dropTimer <= 0 && c.x > 26 && c.x < W - 26) {
        c.dropTimer = dropInterval * (0.75 + Math.random() * 0.45);
        this.gifts.push(this.pickRandomGift(c.x - 16, c.y + 18));
      }
    });

    const catchHalfW = currentW * 0.5;
    const catchTop = this.stockingY - 18;
    const catchBot = this.stockingY + 22;

    for (let i = this.gifts.length - 1; i >= 0; i--) {
      const g = this.gifts[i];
      g.y += g.vy * dt; g.phase += g.swaySpeed * dt;
      g.x += Math.sin(g.phase) * g.swayAmp * dt; g.rot += g.vrot * dt;

      if (g.y >= catchTop && g.y <= catchBot && Math.abs(g.x - this.stockingX) <= catchHalfW) {
        if (g.category === 'powerup') {
          const dur = this.mode === 'fast' ? (g.mult === 3 ? 5 : 8) : (POWERUP_DURATIONS[g.mult] || 12);
          this.powerMult = g.mult; this.powerMaxDuration = dur; this.powerTimer = dur;
          this.stockingScaleY = 1.28;
          this.shakeTime = 0.22; this.shakeAmp = 4.5;
          audio.playPowerUp();
          this.spawnSparkles(g.x, g.y, g.mult === 3 ? '#ff4081' : '#ffd54f', 18);
          this.popups.push({ x: g.x, y: g.y - 14, text: `x${g.mult} (${dur}s)`, color: g.mult === 3 ? '#ad1457' : '#e65100', life: 1.05 });
        } else if (g.category === 'graySnowflake') {
          const penalty = Math.min(5, g.seq || 1);
          LEVEL_DEFS[this.levelIdx].categories.forEach(c => {
            this.counts[c] = Math.max(0, (this.counts[c] || 0) - penalty);
          });
          if (this.combo >= 2) {
            this.popups.push({ x: this.stockingX, y: this.stockingY - 30, text: `COMBO x${this.combo}!`, color: '#e65100', life: 1.25 });
          }
          this.combo = 0; this.comboTimer = 0;
          this.stockingScaleY = 0.78;
          this.shakeTime = 0.28; this.shakeAmp = 6.5;
          audio.playPenalty();
          this.spawnSparkles(g.x, g.y, '#607d8b', 16);
          this.popups.push({ x: g.x, y: g.y - 14, text: `-${penalty} ALL!`, color: '#263238', life: 1.1 });
        } else {
          this.counts[g.category] = (this.counts[g.category] || 0) + 1;
          this.combo += 1;
          this.comboTimer = this.comboMaxTime;
          if (this.combo > this.maxCombo) this.maxCombo = this.combo;
          const comboBonus = this.combo >= 3 ? Math.min(50, Math.floor(this.combo / 3) * 5) : 0;
          const basePts = g.category === 'giftBox' ? 50 : g.category === 'santaDecor' ? 35 : 15;
          const pts = (basePts + comboBonus) * this.powerMult;
          this.score += pts;
          this.stockingScaleY = 1.2;
          const isMilestone = this.combo >= 5 && this.combo % 5 === 0;
          this.spawnSparkles(g.x, g.y, isMilestone ? '#ffd54f' : '#ffffff', isMilestone ? 18 : 10);
          const label = isMilestone ? `+${pts} • x${this.combo}!` : `+${pts}`;
          this.popups.push({ x: g.x, y: g.y - 12, text: label, color: isMilestone ? '#e65100' : (g.category === 'giftBox' ? '#c62828' : '#0d47a1'), life: isMilestone ? 1.0 : 0.78 });
          if (g.category === 'giftBox') {
            const prizeId = g.variant.prizes[Math.floor(Math.random() * g.variant.prizes.length)];
            const prize = PRIZE_META[prizeId];
            this.score += prize.bonus;
            this.shakeTime = 0.16; this.shakeAmp = 3.5;
            audio.playGiftReveal();
            this.cb.onCollectionChange(prizeId);
          } else if (isMilestone) {
            this.shakeTime = 0.14; this.shakeAmp = 2.8;
            audio.playComboMilestone(this.combo);
          } else {
            audio.playCatch(this.combo);
          }
        }
        this.gifts.splice(i, 1);
        this.updateHUD();
        continue;
      }
      if (g.y > H + 40) this.gifts.splice(i, 1);
    }

    for (let i = this.popups.length - 1; i >= 0; i--) {
      this.popups[i].y -= 42 * dt; this.popups[i].life -= dt;
      if (this.popups[i].life <= 0) this.popups.splice(i, 1);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 180 * dt; p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    this.updateHUD();
  }

  isLevelComplete() {
    const def = LEVEL_DEFS[this.levelIdx];
    return def.categories.every(c => (this.counts[c] || 0) >= this.target);
  }

  updateHUD() {
    const def = LEVEL_DEFS[this.levelIdx];
    this.elLevel.textContent = `LV ${def.level}`;
    this.elScore.textContent = this.score;
    if (this.elTimer) this.elTimer.textContent = formatTime(this.levelTimeLeft);
    if (this.elTimerPill) this.elTimerPill.classList.toggle('urgent', this.levelTimeLeft <= 20);
    if (this.elProgress) this.elProgress.innerHTML = '';
    if (this.powerTimer > 0) {
      this.elPowerBar.classList.remove('hidden');
      this.elPowerLabel.textContent = `x${this.powerMult}`;
      this.elPowerFill.style.width = `${(this.powerTimer / this.powerMaxDuration) * 100}%`;
      this.elPowerTimer.textContent = `${Math.ceil(this.powerTimer)}s`;
    } else {
      this.elPowerBar.classList.add('hidden');
    }
  }

  drawBackground(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.56);
    sky.addColorStop(0, '#5faef5'); sky.addColorStop(0.55, '#8ec9fb'); sky.addColorStop(1, '#e1f5fe');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.62);
    ctx.fillStyle = '#e8f4fc';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.56); ctx.quadraticCurveTo(W * 0.25, H * 0.49, W * 0.55, H * 0.55);
    ctx.quadraticCurveTo(W * 0.82, H * 0.60, W, H * 0.52);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    const ground = ctx.createLinearGradient(0, H * 0.62, 0, H);
    ground.addColorStop(0, '#f4faff'); ground.addColorStop(1, '#cfe4f5');
    ctx.fillStyle = ground;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.64); ctx.quadraticCurveTo(W * 0.5, H * 0.60, W, H * 0.65);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    drawStage1BgProps(ctx, W, H);
    drawStage1SimpleSnowman(ctx, 48, H * 0.73, 1.1);

    this.footprints.forEach(fp => {
      ctx.save(); ctx.globalAlpha = Math.max(0, (fp.life / fp.maxLife) * 0.55);
      ctx.fillStyle = '#90a4ae';
      ctx.beginPath(); ctx.ellipse(fp.x - 4, fp.y, 4.2, 2.0, 0, 0, Math.PI * 2);
      ctx.ellipse(fp.x + 5, fp.y + 1.5, 4.2, 2.0, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    drawReindeer(ctx, this.deerPatrol.x, H * 0.73, 1.0, '#f4a261', 'classic', 'sparkle', this.time * 4, this.deerPatrol.dir > 0, true);
  }

  drawProgressBars(ctx) {
    const def = LEVEL_DEFS[this.levelIdx];
    if (!def) return;
    const cats = def.categories;
    const maxPerRow = 6;
    const barH = 34;
    const gap = 10;

    // Align outer left/right edges with Home & Sound buttons on the top HUD row
    let padLeft = 8;
    let padRight = 8;
    const canvasRect = this.canvas.getBoundingClientRect();
    const homeBtn = document.getElementById('btn-s1-home');
    const soundBtn = document.getElementById('btn-s1-sound');
    if (canvasRect.width > 0 && homeBtn && soundBtn) {
      const homeRect = homeBtn.getBoundingClientRect();
      const soundRect = soundBtn.getBoundingClientRect();
      if (homeRect.width > 0 && soundRect.width > 0) {
        padLeft = Math.max(0, ((homeRect.left - canvasRect.left) / canvasRect.width) * W);
        padRight = Math.max(0, ((canvasRect.right - soundRect.right) / canvasRect.width) * W);
      }
    }
    const barW = (W - padLeft - padRight - gap * (maxPerRow - 1)) / maxPerRow;

    // Vertically center between bottom of top HUD bar (~46px) and top of highest Santa hat (~115px)
    const hudBottom = 46;
    const topCaravan = this.caravans[0];
    const highestHatTop = topCaravan ? (topCaravan.y - 68 * topCaravan.scale) : 115;
    const totalRows = Math.ceil(cats.length / maxPerRow);
    const totalH = totalRows * barH + (totalRows - 1) * gap;
    const startY = hudBottom + Math.max(2, (highestHatTop - hudBottom - totalH) / 2);

    ctx.save();
    for (let i = 0; i < cats.length; i += maxPerRow) {
      const rowCats = cats.slice(i, i + maxPerRow);
      const rowIdx = Math.floor(i / maxPerRow);
      const rowWidth = rowCats.length * barW + (rowCats.length - 1) * gap;
      const startX = (W - rowWidth) / 2;
      const y = startY + rowIdx * (barH + gap);

      rowCats.forEach((cat, colIdx) => {
        const meta = CATEGORY_META[cat];
        const val = this.counts[cat] || 0;
        const pct = Math.min(1, Math.max(0, val / this.target));
        const done = val >= this.target;
        const x = startX + colIdx * (barW + gap);

        // Bar background
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, 10);
        ctx.fillStyle = 'rgba(13, 43, 78, 0.72)';
        ctx.fill();
        ctx.clip();

        // Fill bar left -> right (stops at 100% when target met)
        if (pct > 0) {
          const g = ctx.createLinearGradient(x, y, x + barW, y);
          if (done) {
            g.addColorStop(0, '#81c784');
            g.addColorStop(1, '#4caf50');
          } else {
            g.addColorStop(0, '#81d4fa');
            g.addColorStop(1, '#4fc3f7');
          }
          ctx.fillStyle = g;
          ctx.fillRect(x, y, barW * pct, barH);
        }
        ctx.restore();

        // Border
        ctx.strokeStyle = done ? '#a5d6a7' : 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, 10);
        ctx.stroke();

        // Centered icon only (no count text)
        ctx.font = '18px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(meta.icon, x + barW / 2, y + barH / 2 + 1);
      });
    }
    ctx.restore();
  }

  render() {
    const ctx = this.ctx; ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (this.shakeTime > 0) {
      const sMag = this.shakeAmp * (this.shakeTime / 0.28);
      ctx.translate((Math.random() * 2 - 1) * sMag, (Math.random() * 2 - 1) * sMag);
    }
    this.drawBackground(ctx);
    this.snowflakes.forEach(s => {
      ctx.save(); ctx.globalAlpha = s.alpha; ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      if (s.r > 3.6) { ctx.translate(s.x, s.y); drawSnowflake(ctx, s.r * 2.1, 'rgba(255,255,255,0.85)'); }
      ctx.restore();
    });
    this.drawProgressBars(ctx);
    this.caravans.forEach(c => drawCustomSleighSet(ctx, c.x, c.y, c.scale, DEFAULT_SLEIGH_CONFIG, this.time * 6));
    this.gifts.forEach(g => {
      const isExcluded = (g.category === 'ornament') || (g.category === 'candy' && g.variant && g.variant.kind === 'snowflake') || g.category === 'powerup' || g.category === 'graySnowflake';
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      if (!isExcluded) ctx.scale(1.1, 1.1);
      drawStage1Item(ctx, g);
      ctx.restore();
    });
    if (!this.mouseFollowActive && this.isPointerHoveringStocking) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(this.stockingX, this.stockingY + 28, this.getStockingWidth() * 0.56, 9, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    ctx.save();
    const sy = this.stockingScaleY || 1;
    const sx = 2 - sy;
    ctx.translate(this.stockingX, this.stockingY + 18);
    ctx.scale(sx, sy);
    ctx.translate(-this.stockingX, -(this.stockingY + 18));
    drawStockingPair(ctx, this.stockingX, this.stockingY, this.getStockingWidth(), this.powerMult, this.time * 6, this.mouseFollowActive || this.dragging);
    if (this.waitingForStart && !this.paused) {
      ctx.save();
      const pulse = 0.85 + 0.15 * Math.sin(this.time * 4.5);
      ctx.globalAlpha = pulse;
      ctx.font = '700 22.5px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = '#ff9800';
      ctx.fillText('Click the stocking to start', this.stockingX, this.stockingY - 38);
      ctx.restore();
    }
    ctx.restore();
    this.particles.forEach(p => {
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    });
    this.popups.forEach(p => {
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
      ctx.font = '800 17px "Fredoka", sans-serif'; ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 3.5; ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color; ctx.fillText(p.text, p.x, p.y); ctx.restore();
    });
    this.confetti.forEach(c => {
      ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, c.life / c.maxLife));
      ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); ctx.restore();
    });
    ctx.restore();
  }

  loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    if (!this.paused) this.update(dt);
    else if (this.confetti.length > 0) this.updateConfetti(dt);
    this.render();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }
}
