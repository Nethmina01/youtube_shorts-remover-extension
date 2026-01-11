# YOUtube_Shorts Remover

A lightweight, privacy-first Chrome/Edge extension that **removes YouTube Shorts** while keeping **regular videos fully intact**.  
Built for users who want a focused, distraction-free YouTube experience.

---

## 📌 Overview

YouTube Shorts are deeply embedded into YouTube’s interface and dynamically injected across pages.  
Naively blocking or removing them often breaks layouts, causes infinite refresh loops, or affects normal videos.

**YOUtube_Shorts Remover** solves this correctly.

It removes Shorts **safely**, **efficiently**, and **without side effects** — using precise DOM targeting and SPA-aware logic.

---

## ✨ Features

- 🚫 Removes YouTube Shorts (links & shelves)
- ✅ Leaves regular videos untouched
- ⚡ SPA-safe (handles infinite scroll & dynamic loads)
- 🧠 Uses MutationObserver (no polling)
- 🔐 Privacy-first (no tracking, no data collection)
- 🪶 Zero dependencies
- 🧩 Chrome & Edge compatible (Manifest V3)

---

## 🧠 How It Works (High Level)

- Runs as a **content script** on YouTube pages
- Detects Shorts via `/shorts/` URLs and Shorts-specific containers
- Hides elements using `display: none` (non-destructive)
- Marks processed nodes to avoid infinite reprocessing
- Observes DOM mutations to catch dynamically injected content

This approach avoids breaking YouTube’s internal rendering logic.

---

## 📁 Project Structure

# YOUtube_Shorts_Remover

```text
YOUtube_Shorts_Remover/
├─ icons/
│  ├─ icon16.png
│  ├─ icon48.png
│  └─ icon128.png
├─ background.js   # Extension lifecycle (Manifest V3)
├─ content.js      # Core Shorts-removal logic
├─ manifest.json   # Extension configuration & permissions
├─ README.md
└─ LICENSE
```

---

## 🚀 Installation (Developer / Unpacked)

> This method works on **Chrome** and **Microsoft Edge**.

### Step 1 — Open Extensions Page

- Chrome: `chrome://extensions`
- Edge: `edge://extensions`

### Step 2 — Enable Developer Mode

Toggle **Developer mode** (top-right corner).

### Step 3 — Load the Extension

1. Click **Load unpacked**
2. Select the project folder:
   YOUtube_Shorts_Remover

### Step 4 — Done 🎉

Open **https://www.youtube.com**  
Shorts will be hidden automatically.

---

## 🛠️ Usage

- No configuration required
- Automatically runs on:
  https://www.youtube.com/

*

- Works across:
- Home feed
- Search results
- Channel pages
- Watch pages
- Sidebar recommendations

---

## 🔒 Privacy & Security

This extension is **100% local**.

- ❌ No analytics
- ❌ No network requests
- ❌ No user data storage
- ❌ No third-party services

Everything runs inside your browser only.

---

## 📄 Permissions Explained

| Permission    | Why it’s needed                                   |
| ------------- | ------------------------------------------------- |
| `scripting`   | Required by Manifest V3                           |
| `storage`     | Reserved for future settings (not currently used) |
| `youtube.com` | Required to modify YouTube pages                  |

---

## 🧪 Tested Environment

- Google Chrome (latest)
- Microsoft Edge (Chromium)
- Windows 10 / Windows 11

---

## ⚠️ Known Limitations

- YouTube may change internal DOM structures in the future  
  (selectors in `content.js` may need updates)
- Shorts links may still exist in the DOM but are visually hidden

---

## 🧠 Design Decisions

- **Hide instead of remove**: Prevents YouTube re-render loops
- **No parent container deletion**: Protects regular videos
- **No polling**: Uses MutationObserver for efficiency
- **Minimal surface area**: Fewer permissions, fewer failure points

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature or fix branch
3. Keep changes focused and minimal
4. Open a pull request

---

## 📜 License

This project is licensed under the **MIT License**.  
See the `LICENSE` file for details.

---

## ⭐ Why This Project Exists

This extension was built to solve a **real daily productivity problem** — not to chase trends.

Sometimes the best software isn’t big. 
It’s **intentional, stable, and respectful of the user**
