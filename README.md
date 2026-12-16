<div align="center">

# 🚬 Virtual Cigarette

**A browser-based AR smoking simulator with real-time hand & face tracking**

No downloads. No installs. Just open the link and try it.

[![Try it Live](https://img.shields.io/badge/🔗_Try_it_Live-Click_Here-e85a1b?style=for-the-badge)](https://deadboy18.github.io/Virtual_Smoke/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

<br>

<img src="public/og.png" alt="Virtual Cigarette Preview" width="680" />

</div>

---

## ✨ What is this?

Virtual Cigarette is a **real-time augmented reality experience** that runs entirely in your browser. Using your webcam, it tracks your hand and face to simulate holding and smoking a cigarette with procedural smoke effects — all powered by AI-driven computer vision and WebGL rendering.

> **No real tobacco. No nicotine. Just pixels and math.**

---

## 🎮 How to Use

| Step | Action | What Happens |
|:----:|--------|-------------|
| **1** | 🤏 **Pinch** the cigarette | Use your thumb and index finger to grab it |
| **2** | 🤙 **Bring to mouth** | Move your hand towards your lips |
| **3** | 😗 **Purse your lips** | The cigarette burns and gets shorter |
| **4** | 😮‍💨 **Open your mouth** | Exhale smoke — or wait 3s for nose smoke |
| **5** | 🔁 **Keep going** | Smoke until the cigarette burns down and falls |

> 💡 **Pro tip:** Press `D` to toggle the debug overlay with FPS, tracking status, and GPU info.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **TypeScript** | Interaction logic & state management |
| **React 19** | UI rendering |
| **MediaPipe** | Real-time hand & face landmark detection |
| **Three.js** | 3D cigarette model rendering |
| **WebGL / GLSL** | Procedural smoke particle system |
| **Zustand** | Lightweight state management |
| **Vite** | Build tooling |

---

## 🔒 Privacy

Your camera feed is processed **100% locally in the browser**. No frames, images, or tracking data are ever uploaded, stored, or sent to any server. Everything runs on your device.

---

## 💻 Run Locally

**Requirements:** Node.js 22.13+, npm, a webcam, Chrome or Edge

```bash
git clone https://github.com/deadboy18/Virtual_Smoke.git
cd Virtual_Smoke
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and allow camera access.

### Static Build (GitHub Pages)

```bash
npx vite build --config vite.static.config.ts
```

Output goes to `docs/` — ready for GitHub Pages deployment.

---

## 🌐 Browser Support

| Browser | Status |
|---------|--------|
| Chrome 90+ | ✅ Full support |
| Edge 90+ | ✅ Full support |
| Firefox | ⚠️ Limited (WebGL2 required) |
| Safari | ⚠️ Limited (MediaPipe GPU delegation) |
| Mobile Chrome | ✅ Works with front camera |

> Best experience on desktop with a dedicated GPU and good lighting.

---

## 🙏 Credits

Originally created by [KwonTaeJunDS](https://github.com/KwonTaeJunDS/Virtual_Smoke).  
Forked and deployed with UI enhancements by [deadboy18](https://github.com/deadboy18).

## 📄 License

[MIT](LICENSE) — do whatever you want with it.
