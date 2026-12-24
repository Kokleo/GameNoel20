// GameNoel Application Controller
import { audio } from './audio.js';
import { drawSnowflake } from './sprites.js';
import { Stage1Game } from './stage1.js';
import { Stage2Decorator } from './stage2.js';

const STORAGE_GALLERY = 'gamenoel_gallery_v1';
const STORAGE_COLLECTION = 'gamenoel_collection_v1';

class GameNoelApp {
  constructor() {
    this.mode = 'fast';
    this.stage1Score = 0;
    this.stage1Completed = false;
    this.gallery = this.loadJSON(STORAGE_GALLERY, []);
    this.collection = this.loadJSON(STORAGE_COLLECTION, { robot: 0, ipad: 0, iphone: 0, gamepad: 0 });
    this.activeScreen = 'menu';

    this.screens = {
      menu: document.getElementById('screen-menu'),
      stage1: document.getElementById('screen-stage1'),
      stage2: document.getElementById('screen-stage2'),
    };

    this.menuCanvas = document.getElementById('menu-bg-canvas');
    this.menuCtx = this.menuCanvas.getContext('2d');
    this.menuSnow = Array.from({ length: 46 }, () => ({
      x: Math.random() * 450, y: Math.random() * 800,
      r: 1.5 + Math.random() * 3, sp: 22 + Math.random() * 44,
    }));
    this.menuTime = 0;
    this.menuRaf = null;

    this.toastTimer = null;
    this.volPopover = document.getElementById('modal-volume');
    this.musicSlider = document.getElementById('vol-music-slider');
    this.musicPercent = document.getElementById('vol-music-percent');
    this.musicMuteBtn = document.getElementById('btn-music-mute');
    this.sfxSlider = document.getElementById('vol-sfx-slider');
    this.sfxPercent = document.getElementById('vol-sfx-percent');
    this.sfxMuteBtn = document.getElementById('btn-sfx-mute');

    this.stage1 = new Stage1Game(document.getElementById('stage1-canvas'), {
      onToast: (msg) => this.showToast(msg),
      onCollectionChange: (prizeId) => {
        this.collection[prizeId] = (this.collection[prizeId] || 0) + 1;
        this.saveJSON(STORAGE_COLLECTION, this.collection);
      },
      onComplete: (score) => {
        this.stage1Score = score;
        this.stage1Completed = true;
        this.showStage2(1);
      },
      onMenu: () => this.showMenu(),
    });

    this.stage2 = new Stage2Decorator(document.getElementById('stage2-canvas'), {
      onSaveCard: (card) => {
        this.gallery.unshift(card);
        if (this.gallery.length > 24) this.gallery.pop();
        this.saveJSON(STORAGE_GALLERY, this.gallery);
        this.updateBadges();
        this.showToast('💾 Card Saved!');
      },
    });

    this.syncVolumeUI();
    this.bindUI();
    this.updateBadges();
    this.startMenuLoop();
  }

  loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.add('hidden'), 1800);
  }

  updateBadges() {
    const countEl = document.getElementById('menu-gallery-count');
    if (countEl) countEl.textContent = this.gallery.length;
  }

  syncVolumeUI() {
    const mPct = audio.getMusicPercent();
    const sPct = audio.getSfxPercent();
    if (this.musicSlider) this.musicSlider.value = String(mPct);
    if (this.musicPercent) this.musicPercent.textContent = `${mPct}%`;
    if (this.musicMuteBtn) this.musicMuteBtn.textContent = mPct === 0 ? '🔇' : '🎵';
    if (this.sfxSlider) this.sfxSlider.value = String(sPct);
    if (this.sfxPercent) this.sfxPercent.textContent = `${sPct}%`;
    if (this.sfxMuteBtn) this.sfxMuteBtn.textContent = sPct === 0 ? '🔇' : '🔊';
    const anyOn = mPct > 0 || sPct > 0;
    const svgOn = (sz, cls = 'ui-icon') =>
      `<svg class="${cls}" viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 9.5H8l4.5-3.8v12.6L8 14.5H4.5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"/><path d="M16 9a4.5 4.5 0 0 1 0 6"/><path d="M18.6 6.4a8.2 8.2 0 0 1 0 11.2"/></svg>`;
    const svgOff = (sz, cls = 'ui-icon') =>
      `<svg class="${cls}" viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 9.5H8l4.5-3.8v12.6L8 14.5H4.5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>`;
    const menuBtn = document.getElementById('btn-toggle-sound-menu');
    if (menuBtn) {
      menuBtn.innerHTML = `${anyOn ? svgOn(16, 'ui-icon ui-icon-sm') : svgOff(16, 'ui-icon ui-icon-sm')}<span>${Math.max(mPct, sPct)}%</span>`;
    }
    ['btn-s1-sound', 'btn-s2-sound'].forEach(id => {
      const b = document.getElementById(id);
      if (b) b.innerHTML = anyOn ? svgOn(20) : svgOff(20);
    });
  }

  toggleVolumePopover() {
    audio.ensureCtx();
    audio.playChime();
    this.volPopover.classList.toggle('hidden');
    this.syncVolumeUI();
  }

  switchScreen(name) {
    this.activeScreen = name;
    this.volPopover.classList.add('hidden');
    Object.entries(this.screens).forEach(([k, el]) => el.classList.toggle('active', k === name));
  }

  showMenu() {
    this.stage1.stop();
    this.stage2.stop();
    audio.stopMusic();
    this.switchScreen('menu');
    this.startMenuLoop();
  }

  showStage1() {
    audio.ensureCtx();
    audio.startMusic();
    this.stage2.stop();
    this.switchScreen('stage1');
    this.stage1.start(this.mode);
  }

  showStage2(sceneNum = 1) {
    audio.ensureCtx();
    audio.startMusic();
    this.stage1.stop();
    this.switchScreen('stage2');
    this.stage2.start(sceneNum, this.stage1Completed ? this.stage1Score : null);
  }

  bindUI() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.onclick = () => {
        this.mode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        audio.playChime();
      };
    });

    document.getElementById('btn-start-stage1').onclick = () => { audio.playChime(); this.showStage1(); };
    document.getElementById('btn-start-stage2').onclick = () => { audio.playChime(); this.showStage2(1); };
    document.getElementById('btn-toggle-sound-menu').onclick = () => this.toggleVolumePopover();
    document.getElementById('btn-open-gallery-menu').onclick = () => { audio.playChime(); this.openGallery(); };
    document.getElementById('btn-open-guide-menu')?.addEventListener('click', () => {
      audio.playChime();
      document.getElementById('modal-guide')?.classList.remove('hidden');
    });
    document.getElementById('btn-close-guide')?.addEventListener('click', () => {
      audio.playChime();
      document.getElementById('modal-guide')?.classList.add('hidden');
    });
    document.getElementById('modal-guide')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-guide') {
        audio.playChime();
        document.getElementById('modal-guide')?.classList.add('hidden');
      }
    });

    this.musicSlider?.addEventListener('input', (e) => {
      audio.ensureCtx();
      audio.setMusicVolume(Number(e.target.value) / 100);
      this.syncVolumeUI();
    });
    this.musicMuteBtn?.addEventListener('click', () => {
      audio.ensureCtx();
      audio.toggleMusicMute();
      this.syncVolumeUI();
      audio.playChime();
    });
    this.sfxSlider?.addEventListener('input', (e) => {
      audio.ensureCtx();
      audio.setSfxVolume(Number(e.target.value) / 100);
      this.syncVolumeUI();
    });
    this.sfxMuteBtn?.addEventListener('click', () => {
      audio.ensureCtx();
      audio.toggleSfxMute();
      this.syncVolumeUI();
    });
    document.getElementById('btn-vol-close').onclick = () => {
      audio.playChime();
      this.volPopover.classList.add('hidden');
    };

    document.getElementById('btn-s1-home').onclick = () => { audio.playChime(); this.showMenu(); };
    document.getElementById('btn-s1-sound').onclick = () => this.toggleVolumePopover();

    const saveMenuBtn = document.getElementById('btn-save-menu');
    if (saveMenuBtn) {
      saveMenuBtn.onclick = () => {
        audio.playChime();
        document.getElementById('modal-save-next').classList.add('hidden');
        this.showMenu();
      };
    }

    document.getElementById('btn-finale-replay').onclick = () => {
      audio.playChime();
      document.getElementById('modal-finale-end').classList.add('hidden');
      this.showStage1();
    };
    document.getElementById('btn-finale-exit').onclick = () => {
      audio.playChime();
      document.getElementById('modal-finale-end').classList.add('hidden');
      this.showMenu();
    };

    document.getElementById('btn-s2-home').onclick = () => { audio.playChime(); this.showMenu(); };
    document.getElementById('btn-s2-sound').onclick = () => this.toggleVolumePopover();
    document.getElementById('btn-s2-save').onclick = () => { audio.playChime(); this.stage2.saveCardToGallery(); };
    document.getElementById('btn-s2-gallery').onclick = () => { audio.playChime(); this.openGallery(); };

    document.getElementById('btn-close-gallery').onclick = () => {
      audio.playChime();
      document.getElementById('gallery-preview')?.classList.add('hidden');
      document.getElementById('modal-gallery').classList.add('hidden');
    };
    document.getElementById('btn-gallery-preview-close')?.addEventListener('click', () => {
      audio.playChime();
      document.getElementById('gallery-preview')?.classList.add('hidden');
    });

    document.addEventListener('pointerdown', () => {
      audio.ensureCtx();
      if (!audio.playing && this.activeScreen !== 'menu' && !this.stage2.finaleLocked) {
        audio.startMusic();
      }
    }, { passive: true });
  }

  openGallery() {
    const modal = document.getElementById('modal-gallery');
    const list = document.getElementById('gallery-list');
    const empty = document.getElementById('gallery-empty');
    const preview = document.getElementById('gallery-preview');
    const previewImg = document.getElementById('gallery-preview-img');
    const previewTitle = document.getElementById('gallery-preview-title');

    if (preview) preview.classList.add('hidden');
    list.innerHTML = '';

    if (!this.gallery.length) {
      empty.classList.remove('hidden');
    } else {
      empty.classList.add('hidden');
      this.gallery.forEach(card => {
        const div = document.createElement('div');
        div.className = 'gallery-card';
        div.innerHTML = `
          <img src="${card.dataUrl}" alt="${card.title}" />
          <div class="gallery-card-meta">
            <div class="gallery-card-title">${card.title}</div>
            <div class="gallery-card-actions">
              <button class="btn-dl">Save</button>
              <button class="btn-del">Delete</button>
            </div>
          </div>`;
        div.querySelector('img').onclick = () => {
          audio.playChime();
          if (preview && previewImg && previewTitle) {
            previewImg.src = card.dataUrl;
            previewTitle.textContent = `${card.title} (${card.date || ''})`;
            preview.classList.remove('hidden');
          }
        };
        div.querySelector('.btn-dl').onclick = () => {
          audio.playChime();
          const a = document.createElement('a');
          a.href = card.dataUrl;
          a.download = `${card.title.replace(/\s+/g, '_')}.png`;
          a.click();
        };
        div.querySelector('.btn-del').onclick = () => {
          audio.playChime();
          this.gallery = this.gallery.filter(c => c.id !== card.id);
          this.saveJSON(STORAGE_GALLERY, this.gallery);
          this.updateBadges();
          this.openGallery();
        };
        list.appendChild(div);
      });
    }
    modal.classList.remove('hidden');
  }

  startMenuLoop() {
    cancelAnimationFrame(this.menuRaf);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.menuCanvas.width = 450 * dpr;
    this.menuCanvas.height = 800 * dpr;
    this.menuCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const step = (now) => {
      if (this.activeScreen !== 'menu') return;
      const dt = Math.min(0.05, (now - (this.menuTime || now)) / 1000);
      this.menuTime = now;

      const ctx = this.menuCtx;
      const g = ctx.createLinearGradient(0, 0, 0, 800);
      g.addColorStop(0, '#0d2b4e'); g.addColorStop(0.55, '#1d5686'); g.addColorStop(1, '#dceefa');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 450, 800);

      ctx.fillStyle = '#f2f9ff';
      ctx.beginPath();
      ctx.moveTo(0, 650); ctx.quadraticCurveTo(225, 600, 450, 660);
      ctx.lineTo(450, 800); ctx.lineTo(0, 800); ctx.closePath(); ctx.fill();

      this.menuSnow.forEach(s => {
        s.y += s.sp * dt;
        if (s.y > 805) { s.y = -10; s.x = Math.random() * 450; }
        ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.r > 3.5) { ctx.translate(s.x, s.y); drawSnowflake(ctx, s.r * 2, '#fff'); }
        ctx.restore();
      });

      this.menuRaf = requestAnimationFrame(step);
    };
    this.menuRaf = requestAnimationFrame(step);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.gameNoelApp = new GameNoelApp();
});
