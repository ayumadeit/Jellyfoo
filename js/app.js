/**
 * jellyfoo — UI Controller & Interaction Coordinator
 */
(function () {
  const $ = (id) => document.getElementById(id);

  let squishes = 0;
  const countEl = $('count');
  const labelEl = $('lab');
  const swatchesEl = $('sw');
  const randBtn = $('rand');
  const resetBtn = $('reset');
  const bubblesContainer = $('bubbles');
  const toastEl = $('toast');

  const MILESTONES = {
    5: '✨ 5 squishes! nice start',
    10: '✨ 10 squishes! warming up',
    25: '🌸 25 squishes! soft & steady',
    50: '🫧 50 squishes! jelly master',
    100: '🎉 100 squishes! pure squish zen',
    250: '💖 250 squishes! unstoppable wobble',
    500: '👑 500 squishes! jelly royalty',
    1000: '🌌 1,000 squishes! cosmic squish',
    5000: '🏆 5,000 squishes! legendary jelly',
    10000: '💎 10,000 squishes! eternal squish',
    25000: '🌟 25,000 squishes! jelly universe',
    50000: '🚀 50,000 squishes! galactic wobble',
    100000: '🦄 100,000 squishes! mythic jelly',
    1000000: '👑 1,000,000 squishes! jelly deity',
    500000: '💫 500,000 squishes! nebula squish',
    250000: '🌠 250,000 squishes! astral jelly',
  };
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  /* ---------- Haptic Feedback (Vibration API) ---------- */
  function triggerHaptic(intensity = 'tap') {
    if (!('vibrate' in navigator)) return;
    try {
      if (intensity === 'tap') {
        navigator.vibrate(15);
      } else if (intensity === 'release') {
        navigator.vibrate([12, 25, 18]);
      } else if (intensity === 'bounce') {
        navigator.vibrate([20, 35, 25]);
      }
    } catch (_) {
      // Graceful fallback for non-vibrating devices
    }
  }

  /* ---------- Squish Counter & Audio Trigger ---------- */
  function updatePageTitle() {
    document.title = squishes > 0
      ? `(${squishes}) jellyfoo — squish your stress away.`
      : 'jellyfoo — squish your stress away.';
  }

  function loadPersistedSquishes() {
    try {
      const saved = localStorage.getItem('jellyfoo_squishes');
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed > 0) {
          squishes = parsed;
          if (countEl) countEl.textContent = squishes;
          updatePageTitle();
        }
      }
    } catch (_) {}
  }
  loadPersistedSquishes();

  function bumpSquishCount(hapticType = 'tap') {
    squishes++;
    updatePageTitle();
    try {
      localStorage.setItem('jellyfoo_squishes', squishes.toString());
    } catch (_) {}
    triggerHaptic(hapticType);
    if (countEl) {
      countEl.textContent = squishes;
      countEl.classList.remove('pop');
      void countEl.offsetWidth; // Force CSS animation reflow
      countEl.classList.add('pop');
    }
    if (window.JellyAudio && window.JellyAudio.chirp) {
      window.JellyAudio.chirp();
    }
    if (MILESTONES[squishes]) {
      showToast(MILESTONES[squishes]);
      triggerHaptic('bounce');
    }
  }

  /* ---------- Swatches & Presets Generation ---------- */
  function selectPreset(index, persist = true) {
    const preset = window.PRESETS && window.PRESETS[index];
    if (!preset) return;

    const buttons = document.querySelectorAll('#sw button');
    buttons.forEach((b, i) => {
      const isSelected = i === index;
      b.classList.toggle('on', isSelected);
      b.setAttribute('aria-checked', isSelected.toString());
    });

    if (labelEl) labelEl.textContent = preset.n;
    document.documentElement.style.setProperty('--glow', preset.c);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', preset.c);

    if (window.JellyPhysics && window.JellyPhysics.setPreset) {
      window.JellyPhysics.setPreset(preset.c, preset.c, preset.e);
    }

    if (persist) {
      try {
        localStorage.setItem('jellyfoo_preset', index.toString());
      } catch (_) {}
      if (window.JellyPhysics && window.JellyPhysics.applyImpulse && typeof THREE !== 'undefined') {
        const wobbleDir = new THREE.Vector3(0.4, 0.25, 0.85).normalize();
        window.JellyPhysics.applyImpulse(wobbleDir, 2.4, 0.55);
      }
      if (window.JellyAudio && window.JellyAudio.chirp) {
        window.JellyAudio.chirp();
      }
      triggerHaptic('tap');
    }
  }

  function initColorSwatches() {
    if (!swatchesEl || !window.PRESETS) return;

    let savedIndex = 0;
    try {
      const stored = parseInt(localStorage.getItem('jellyfoo_preset'), 10);
      if (!isNaN(stored) && stored >= 0 && stored < window.PRESETS.length) {
        savedIndex = stored;
      }
    } catch (_) {}

    window.PRESETS.forEach((preset, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.title = preset.n;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-label', preset.n);
      btn.setAttribute('aria-checked', 'false');
      btn.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.5), transparent 40%), linear-gradient(135deg, ${preset.c}, ${preset.e})`;

      btn.addEventListener('click', () => selectPreset(index, true));
      swatchesEl.appendChild(btn);
    });

    selectPreset(savedIndex, false);
  }

  /* ---------- Action Buttons ---------- */
  if (randBtn) {
    randBtn.addEventListener('click', () => {
      if (!window.JellyPhysics || !window.JellyPhysics.applyImpulse) return;

      const randVec = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() * 0.6
      ).normalize();

      window.JellyPhysics.applyImpulse(randVec, 5.5, 0.5);
      bumpSquishCount('bounce');

      // Secondary reactionary wobble bounce
      const reboundVec = new THREE.Vector3(-randVec.x, -randVec.y, randVec.z).normalize();
      setTimeout(() => {
        if (window.JellyPhysics && window.JellyPhysics.applyImpulse) {
          window.JellyPhysics.applyImpulse(reboundVec, 3, 0.45);
        }
      }, 180);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      squishes = 0;
      try {
        localStorage.removeItem('jellyfoo_squishes');
      } catch (_) {}
      if (countEl) countEl.textContent = '0';
      updatePageTitle();
      if (window.JellyPhysics && window.JellyPhysics.resetPhysics) {
        window.JellyPhysics.resetPhysics();
      }
      if (window.JellyAudio && window.JellyAudio.chirp) {
        window.JellyAudio.chirp(0.75);
      }
    });
  }

  /* ---------- Dialog Modals ---------- */
  document.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialogId = btn.dataset.open;
      const dialog = $(dialogId);
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  });

  /* ---------- Floating Bubbles ---------- */
  const BUBBLE_COUNT = 12;
  function spawnBubbles() {
    if (!bubblesContainer) return;
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const bubble = document.createElement('span');
      const size = 10 + Math.random() * 28;
      const left = Math.random() * 96;
      const duration = 14 + Math.random() * 16;
      const delay = -Math.random() * 20;

      bubble.style.cssText = `
        left: ${left}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        opacity: 0.8;
      `;
      bubblesContainer.appendChild(bubble);
    }
  }

  /* ---------- Initialization ---------- */
  initColorSwatches();
  spawnBubbles();

  /* ---------- Keyboard Accessibility & Quick Shortcuts ---------- */
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (document.querySelector('dialog[open]')) return;

    if (e.code === 'Space' || e.code === 'KeyS' || (e.code === 'Enter' && document.activeElement && document.activeElement.id === 'play')) {
      e.preventDefault();
      if (window.JellyPhysics && window.JellyPhysics.applyImpulse) {
        const centerVec = new THREE.Vector3(0, 0, 1);
        window.JellyPhysics.applyImpulse(centerVec, 4.5, 0.45);
        bumpSquishCount();
      }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      if (randBtn) randBtn.click();
    } else if (e.code === 'KeyC' && window.PRESETS && window.PRESETS.length) {
      e.preventDefault();
      selectPreset(Math.floor(Math.random() * window.PRESETS.length), true);
    } else if (e.code === 'KeyM') {
      e.preventDefault();
      if (window.JellyAudio && window.JellyAudio.toggle) {
        window.JellyAudio.toggle();
      }
    } else if (e.key >= '1' && e.key <= '9') {
      const idx = parseInt(e.key, 10) - 1;
      const swButtons = document.querySelectorAll('#sw button');
      if (swButtons[idx]) {
        swButtons[idx].click();
      }
    } else if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
      const swButtons = Array.from(document.querySelectorAll('#sw button'));
      if (!swButtons.length) return;
      const currentIdx = swButtons.findIndex((b) => b.classList.contains('on'));
      const delta = e.code === 'ArrowRight' ? 1 : -1;
      const nextIdx = (currentIdx + delta + swButtons.length) % swButtons.length;
      swButtons[nextIdx].click();
    } else if (e.code === 'Home' || e.code === 'End') {
      const swButtons = document.querySelectorAll('#sw button');
      if (!swButtons.length) return;
      e.preventDefault();
      const targetBtn = e.code === 'Home' ? swButtons[0] : swButtons[swButtons.length - 1];
      targetBtn.click();
    } else if (e.code === 'Escape' && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });

  /* ---------- Service Worker Registration (PWA Offline) ---------- */
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {
        // Silently handle environments where sw cannot be registered
      });
    });
  }

  /* Public App Interface */
  window.JellyApp = {
    onSquish: bumpSquishCount,
    triggerHaptic: triggerHaptic,
    getSquishCount: () => squishes,
    selectPreset: selectPreset,
    getFlavorCount: () => (window.PRESETS ? window.PRESETS.length : 0),
    getCurrentFlavor: () => (labelEl ? labelEl.textContent : ''),
    getMilestones: () => ({ ...MILESTONES }),
    getVersion: () => '2.0.0',
    isReducedMotion: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    nextFlavor: () => { const btns = document.querySelectorAll('#sw button'); const idx = Array.from(btns).findIndex((b) => b.classList.contains('on')); if (btns.length) selectPreset((idx + 1) % btns.length, true); },
    prevFlavor: () => { const btns = document.querySelectorAll('#sw button'); const idx = Array.from(btns).findIndex((b) => b.classList.contains('on')); if (btns.length) selectPreset((idx - 1 + btns.length) % btns.length, true); },
    randomFlavor: () => { if (window.PRESETS && window.PRESETS.length) selectPreset(Math.floor(Math.random() * window.PRESETS.length), true); },
    resetCount: () => { if (resetBtn) resetBtn.click(); },
    randomSquish: () => { if (randBtn) randBtn.click(); },
    getBubbleCount: () => BUBBLE_COUNT,
    hasSavedSquishes: () => { try { return Boolean(localStorage.getItem('jellyfoo_squishes')); } catch (_) { return false; } },
    hasSavedPreset: () => { try { return Boolean(localStorage.getItem('jellyfoo_preset')); } catch (_) { return false; } },
    isToastVisible: () => Boolean(toastEl && toastEl.classList.contains('show')),
    hideToast: () => { if (toastEl) toastEl.classList.remove('show'); },
    openAbout: () => { const d = $('about'); if (d && d.showModal) d.showModal(); },
    openHowToPlay: () => { const d = $('how'); if (d && d.showModal) d.showModal(); },
    closeDialogs: () => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); },
    getToastDurationMs: () => 2400,
    getDefaultTitle: () => 'jellyfoo — squish your stress away.',
    getPresetList: () => (window.PRESETS ? [...window.PRESETS] : []),
    getStorageKeys: () => ({ squishes: 'jellyfoo_squishes', preset: 'jellyfoo_preset', sound: 'jellyfoo_sound' }),
    isSoundEnabled: () => (window.JellyAudio ? window.JellyAudio.isEnabled() : false),
    toggleSound: () => { if (window.JellyAudio) window.JellyAudio.toggle(); },
    getMilestoneCount: () => Object.keys(MILESTONES).length,
    hasOpenDialog: () => Boolean(document.querySelector('dialog[open]')),
    getActivePresetIndex: () => Array.from(document.querySelectorAll('#sw button')).findIndex((b) => b.classList.contains('on')),
    getDialogCount: () => document.querySelectorAll('dialog').length,
    isCanvasFocused: () => Boolean(document.activeElement && document.activeElement.id === 'play'),
    getFlavorNames: () => (window.PRESETS ? window.PRESETS.map((p) => p.n) : []),
    isServiceWorkerSupported: () => ('serviceWorker' in navigator),
    isVibrationSupported: () => ('vibrate' in navigator),
    showToast: showToast
  };
})();
