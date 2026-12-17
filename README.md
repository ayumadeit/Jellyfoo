# 🫧 jellyfoo — squish your stress away.

> A tiny jelly. A little interaction. A whole lot of satisfaction.

**jellyfoo** is a tactile, interactive 3D digital fidget toy built with Three.js, custom spring-damper soft-body physics, and a procedural Web Audio synthesizer. Poke it, drag it, stretch it, or watch it breathe in calm pastel hues.

---

## ✨ Features

- **🌸 Soft-Body Jelly Physics**: Realistic vertex-level mesh perturbation using sub-stepped numerical spring-damper integration ($K=70, C=4.2$).
- **💥 Mexican-Hat Deformation**: Pokes produce an authentic squish effect—a localized indentation coupled with a surrounding restorative ring bulge.
- **👆 Multi-Touch & Pointer Tracking**:
  - **Hover**: Jelly gently leans and radiates interactive specular highlights toward your cursor.
  - **Tap / Click**: Immediate reactive bounce and poke impulse.
  - **Press & Drag**: Stretch the jelly along a 3D raycast plane, with an elastic snap-back upon release.
- **🔊 Generative Sound Synthesizer**: Procedural chirpy squish audio generated in real time using the Web Audio API (sine oscillator + lowpass filter + pitch/gain envelope)—no external sound files required.
- **🎨 68 Flavor Themes**:
  - 🍬 Bubblegum Pink
  - 🫐 Blueberry Dream
  - 🍇 Grape Soda
  - 🍑 Peachy Glow
  - 🍃 Minty Fresh
  - 🍓 Strawberry Milk
  - 🌌 Cosmic Jelly
  - 🍵 Matcha Latte
  - 🍋 Honey Lemon
  - 🍡 Cotton Candy
  - 🌊 Ocean Breeze
  - 💜 Lavender Mist
  - 🌅 Coral Sunset
  - 🍧 Berry Sorbet
  - 🍨 Pistachio Cream
  - 🌸 Rose Quartz
  - ☁️ Sky Pop
  - 🥭 Mango Tango
  - 🔮 Midnight Plum
  - ✨ Glacier Ice
  - 🍊 Tangerine
  - 🌸 Orchid Glow
  - 🍈 Honeydew
  - 🌟 Starlight
  - 🍦 Vanilla Bean
  - 🍇 Plum Sorbet
  - 🧊 Aqua Mint
  - 🫧 Frostbite
  - 🫧 Lemonade
  - 🫧 Guava Fizz
  - 🫧 Wisteria
  - 🫧 Spearmint
  - 🫧 Cantaloupe
  - 🫧 Blue Lagoon
  - 🫧 Lychee Pearl
  - ✨ Buttercream
  - ✨ Melon Pop
  - ✨ Lilac Cloud
  - ✨ Seafoam Mint
  - ✨ Apricot Fizz
  - ✨ Periwinkle
  - ✨ Cherry Blossom
- **📳 Haptic & Milestone Feedback**: Mobile vibration feedback and celebratory toast banners at squish milestones (`10`, `25`, `50`, `100`, `250`, `500`, `1,000`).
- **💾 Session Persistence & Offline PWA**: Saves your squish count and favorite jelly flavor in `localStorage`, and caches assets via Service Worker for offline play.
- **♿ Accessibility First**: Keyboard navigation, focus-visible indicators, ARIA live regions, and `prefers-reduced-motion` support.
- **☁️ Zero-Dependency Runtime**: Built with clean, vanilla HTML5, CSS3, and JavaScript, loading Three.js via CDN. Works out-of-the-box anywhere.

---

## 📂 Project Architecture

```
jellyfoo/
├── index.html         # Semantic HTML5 skeleton, dialogs, accessibility
├── favicon.svg        # Custom vector jelly icon
├── manifest.json      # Progressive Web App manifest
├── sw.js              # Offline-first Service Worker cache
├── css/
│   └── style.css      # Pastel design system, glassmorphism, keyframe animations
├── js/
│   ├── presets.js     # Color palettes and flavor definitions
│   ├── physics.js     # Three.js scene, spring-damper physics, raycaster & mesh deformation
│   ├── audio.js       # Procedural Web Audio API chirp synthesizer
│   └── app.js         # UI coordinator, counters, swatches, haptics, and persistence
├── vercel.json        # One-click static deployment configuration
├── package.json       # Development scripts & metadata
└── README.md          # Project documentation
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| <kbd>Space</kbd> / <kbd>S</kbd> | Direct squish impulse & pop |
| <kbd>R</kbd> | Trigger randomized bounce impulse |
| <kbd>C</kbd> | Pick a random jelly flavor |
| <kbd>M</kbd> | Toggle Web Audio mute / sound on |
| <kbd>1</kbd> – <kbd>9</kbd> | Switch jelly color flavor instantly |
| <kbd>←</kbd> / <kbd>→</kbd> | Cycle through jelly flavors |
| <kbd>Home</kbd> / <kbd>End</kbd> | Jump to first or last flavor |
| <kbd>Esc</kbd> | Clear focus from active control |

---

## 🔬 How the Physics Works

### 1. Spring-Damper System
Each vertex displacement $D$ and velocity $V$ is updated each sub-frame via damped harmonic oscillator equations:
$$a_i = -K \cdot D_i - C \cdot V_i$$
Where $K = 70$ is the restorative stiffness and $C = 4.2$ is the fluid damping factor.

### 2. Mexican-Hat Impulse
When poked at coordinate $p$ with sigma $\sigma$, velocities receive a dual Gaussian impulse:
$$w(d) = -\exp\left(-\frac{d^2}{\sigma^2}\right) + 0.5 \exp\left(-\frac{(d - 1.7\sigma)^2}{0.6\sigma^2}\right)$$
This produces a natural inward dimple surrounded by a displaced volume ring.

### 3. Idle Breathing
Subtle harmonic waves undulate across the surface when idle to give the jelly an alive, organic presence:
$$r(t) = \text{breathe}(t) \cdot (1 + \text{noise}(x, y, z, t))$$

---

## 🚀 Getting Started

Since **jellyfoo** is purely client-side:

### Option A: Open directly
Simply double-click `index.html` or open it in any modern web browser.

### Option B: Local development server
```bash
# Using Node / npx
npx serve .

# Or using Python
python -m http.server 8080
```
Then visit `http://localhost:8080`.

---

## 🌐 Deployment

### GitHub Pages
1. Go to repository **Settings** → **Pages**.
2. Select `main` branch as the Source.
3. Save, and your live jelly is published!

### Vercel / Netlify
Connect this repository to Vercel or Netlify. The included `vercel.json` ensures immediate zero-configuration static serving.

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and guidelines.

---

## 🔒 Security

See [SECURITY.md](SECURITY.md) for reporting guidelines.

---

## 📝 Changelog

See [CHANGELOG.md](CHANGELOG.md) for full release history.

---

## 📄 License

MIT © [jellyfoo](https://github.com/ayumadeit)
