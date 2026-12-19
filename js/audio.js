/**
 * jellyfoo — Web Audio API Chirp / Squish Synthesizer
 */
(function () {
  let soundOn = false;
  let audioCtx = null;
  let lastSoundTime = 0;
  let masterVolume = 0.18;

  const soundBtn = document.getElementById('snd');

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playSquishChirp(pitchScale = 1) {
    const safeScale = Math.max(0.4, Math.min(2.0, Number(pitchScale) || 1));
    if (!soundOn) return;
    initAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    if (now - lastSoundTime < 0.08) return; // Prevent acoustic clutter
    lastSoundTime = now;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    filter.Q.value = 1.2;

    // Pleasant randomized springy pitch sweep
    const baseFreq = (220 + Math.random() * 120) * safeScale;
    osc.frequency.setValueAtTime(baseFreq * 1.6, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.6, now + 0.22);

    // Dynamic gain envelope
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(masterVolume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    // Explicit node graph garbage collection upon chirp completion
    osc.onended = () => {
      try {
        osc.disconnect();
        filter.disconnect();
        gain.disconnect();
      } catch (err) {
        // Silently ignore if already cleaned
      }
    };

    osc.start(now);
    osc.stop(now + 0.3);
  }

  function updateSoundButton() {
    if (soundBtn) {
      soundBtn.setAttribute('aria-pressed', soundOn.toString());
      soundBtn.innerHTML = soundOn ? '🔊 <span>sound on</span>' : '🔇 <span>sound off</span>';
    }
  }

  function toggleSound() {
    soundOn = !soundOn;
    updateSoundButton();
    try {
      localStorage.setItem('jellyfoo_sound', soundOn ? '1' : '0');
    } catch (_) {}
    if (soundOn) {
      initAudioContext();
      playSquishChirp();
    } else if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend();
    }
  }

  try {
    if (localStorage.getItem('jellyfoo_sound') === '1') {
      soundOn = true;
      updateSoundButton();
    }
  } catch (_) {}

  if (soundBtn) {
    soundBtn.addEventListener('click', toggleSound);
  }

  window.JellyAudio = {
    toggle: toggleSound,
    chirp: playSquishChirp,
    isEnabled: () => soundOn,
    getLastSoundTime: () => lastSoundTime,
    isMuted: () => !soundOn,
    setVolume: (v) => { masterVolume = Math.max(0.01, Math.min(0.5, Number(v) || 0.18)); },
    getVolume: () => masterVolume,
    getCooldownMs: () => 80,
    getFilterFrequency: () => 900,
    getMinPitch: () => 220,
    getMaxPitch: () => 340,
    getDefaultVolume: () => 0.18,
    getMinVolume: () => 0.01,
    getMaxVolume: () => 0.5,
    getChirpDuration: () => 0.3,
    getAttackTime: () => 0.02,
    getReleaseTime: () => 0.28,
    getOscillatorType: () => 'sine',
    getFilterType: () => 'lowpass',
    getFilterQ: () => 1.2,
    hasAudioContext: () => Boolean(audioCtx),
    getVersion: () => '2.0.0',
    getPitchRange: () => ({ min: 220, max: 340 }),
    getSampleRate: () => (audioCtx ? audioCtx.sampleRate : 0),
    getContextState: () => (audioCtx ? audioCtx.state : 'uninitialized')
  };
})();
