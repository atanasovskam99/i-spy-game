# Pixel Paris Treasure Hunt – Coca-Cola I-Spy Game

MVP **hidden-object web game** built with **Next.js + Canvas**.  
Players pan around a large **pixel-art Paris scene** to find a **hidden Coca-Cola treasure crate**.

---

## Running the Project

Install dependencies:

```bash
npm install
```

```bash
npm run dev
```

# Pixel Paris Treasure Hunt – Coca-Cola I-Spy Game

MVP **hidden-object web game** built with **Next.js + Canvas**.  
Players pan around a large **pixel-art Paris scene** to find a **hidden Coca-Cola treasure crate**.

---


## Pages

- **`/` – Home Page**
    - Full-screen hero with pixel Paris backgrounds and buttons to select **Game 1** or **Game 2**.
    - Headline + subheadline
    - CTAs in carousel: **Start the Hunt** → `/game`

- **`/game` – Game Pages**
    - Game Pages (/game?variant=1 or /game?variant=2) 
    - 3 hidden Coca-Cola crate in each
    - Clicking/collecting all  crates shows **“Found!” overlay** with**Reward** and  **Play Again**

---


Assets
------

*   **Backgrounds:**

  *   Variant 1: public/assets/images/paris1.png

  *   Variant 2: public/assets/images/paris2.png

*   **Crates:**

  *   Variant 1: crate1.png, crate2.png, crate3.png

  *   Variant 2: crate4.png, crate5.png, crate6.png

*   **Reward Bottle:** public/assets/images/reward.png

*   **Audios:**
*  Pouring sound: public/assets/audio/pour.mp3
*  Winning sound (public/assets/audio/win.mp3)
*  Breaking sound (public/assets/audio/break.mp3)


Replace with your own images if needed. Ensure crates stand out from the background.

Adjusting Crate Positions
-------------------------

Crate coordinates are defined in app/game/GamePage.tsx (or your canvas logic):

cratePositions: { [key: number]: { x: number; y: number }[] } = {
1: [{x:3910,y:2670},{x:4140,y:2040},{x:230,y:2700}],
2: [{x:1850,y:2100},{x:2550,y:700},{x:5100,y:2550}],
};

Update these values to reposition the hidden crates for each variant.

Interaction
-----------

*   **Desktop:** click + drag to pan, click crate to discover

*   **Mobile:** touch drag to pan, tap crate to discover

*   Camera is clamped to background bounds (no blank space)


Overlay / Reward
----------------

*   Found overlay disables background interaction

*   “Play Again” button resets game

*   Reward bottle pops in with animation

*   Bubbles animate along bottle neck


Notes
-----

*   Canvas redraws on pan or discovery – no continuous animation loop required

*   Works on modern Chrome + Safari (desktop & mobile)

*   Minimal UI, retro pixel-art style, nostalgic/playful tone