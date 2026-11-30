<p align="center"><img src="docs/banner.svg" alt="Clap Whip Buddy: a chibi gamer whipping his LLM bot" width="900"></p>

<p align="center">
  <b>Clap 👏 and the boss whips his LLM bot into generating faster.</b><br>
  "FASTER!" · "Okay okay!"
</p>

A tiny, transparent desktop buddy for Windows. A chibi hoodie gamer and his overworked LLM bot live just above your taskbar. They have no window and no background, and they run quietly from the system tray.

## ✨ Features

- **👏 Clap detection.** Clap and the boss cracks his whip. The bot's tokens/sec go up.
- **🖐️ Pick them up and drop them anywhere** along the bottom of your screen.
- **🏃 They walk to each other.** If they're far apart, the boss stomps over or the bot nervously comes to him. Once in a while you get a rare **MEGA WHIP** that stretches across the whole screen.
- **😈 Bot mischief** (sometimes, not all the time):
  - It runs off and the boss chases it back.
  - It hides off-screen, peeks back in, and sneaks home.
  - It wanders off while you're quiet.
  - It **steals your desktop icons** and drops them along the bottom of the screen. Whip it and it gives them back.
    These are only copies of the icon pictures; your real icons and files are never moved.
- **⭐ Levels and outfits.** Whips earn XP, and level-ups unlock new outfits.
- **🎄 Seasonal outfits.** Get 10 whips during a season to keep its outfit forever.
- **🎬 Lots of little animations.** Sipping, yawning, foot-tapping, waving, blinking, dangling when picked up, squash-landing, confetti on level-up.
- **🪶 Light on your PC.** Nothing is redrawn while they're idle, and everything pauses when they're hidden, the screen is locked, or the PC is asleep.
- **🚀 Starts with Windows** once installed.

## 👕 Outfits

| Level outfits | Unlock | Seasonal outfits | Season |
|---|---|---|---|
| Gamer Hoodie | Level 1 | Ber-Months Sweater | Sep 1 – Dec 31 |
| Streamer | Level 3 | Santa Gamer | Dec 1 – Jan 6 |
| Shadow Ninja | Level 5 | New Year Party | Dec 26 – Jan 7 |
| Pirate Captain | Level 7 | Lunar New Year | Jan 15 – Feb 20 |
| Astronaut | Level 10 | Valentine | Feb 7 – Feb 16 |
| Gamer King | Level 14 | Summer Beach | Mar 15 – May 31 |
| Code Wizard | Level 18 | Rainy Season | Jun 15 – Sep 15 |
| | | Vampire | Oct 15 – Nov 2 |

XP: 1 per whip, 4 per MEGA whip, 5 for catching a runaway bot. Change outfits from the **Wardrobe** in the tray menu.

## 📦 Install

You need [Node.js](https://nodejs.org) (LTS version).

```bash
git clone https://github.com/RoK-Kyu/clap-whip-buddy.git
cd clap-whip-buddy
npm install
npm start          # try it out
npm run build      # make the installer → dist/Clap Whip Buddy Setup.exe
```

Run the installer from `dist/`. The installed version starts automatically every time you log in.

## 🎮 How to play

| Do this | What happens |
|---|---|
| Clap (or click the boss) | Whip! |
| Drag the boss or the bot | Pick them up and drop them anywhere along the bottom |
| Click the bot | Poke it |
| Double-click a stolen icon | Opens the real file or app |
| Right-click the tray icon 🤖 | Wardrobe & Level, Test whip, Size, Clap sensitivity, Bot mischief, Steal icons, Whip sound, Stay on top, Start with Windows, Return stolen icons, Quit |

**Tip:** if talking or typing sets off a whip, set **Clap sensitivity** to *Low*. If claps get missed, set it to *High*.

## 🛠️ Built with

[Electron](https://www.electronjs.org/), plain HTML/CSS/JS and SVG. Claps are detected with the Web Audio API.
All the art is hand-written SVG in [`boss.js`](boss.js) and [`index.html`](index.html), and outfits are defined in [`outfits.js`](outfits.js).

## 📄 License

[MIT](LICENSE)
