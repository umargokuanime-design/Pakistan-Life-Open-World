# Pakistan Life: Karachi Open World 🇵🇰

A mobile-friendly third-person 3D Karachi neighbourhood prototype built with Three.js and Capacitor.

## Current prototype scope

- Third-person follow camera with drag-to-look
- Mobile touch joystick, jump and interact controls; keyboard controls on desktop
- Articulated player blockout with walk-cycle motion and jump physics
- Karachi-inspired street block with multi-floor building facades, balconies, windows, rooftop tanks, AC units and shopfronts
- Procedural asphalt, sidewalk and facade surface maps, directional sun, hemisphere fill, shadow maps, ACES tone mapping and atmospheric fog
- Road markings, sidewalks, streetlights, palms, parked cars and a rickshaw
- Chai dhaba and nihari shop interactions, food-order UI and rupee balance

## Verification discipline

The project follows the supplied ForgeSkills library's documented workflow principles:
- Change one visual/system variable per iteration
- Verify source and build results before calling a task complete
- Treat image similarity, runtime feel and performance as separate checks
- Record failed or unmeasured checks honestly

GitHub Actions runs `npm run verify` before building the Android APK. This gate checks required game systems and JavaScript module syntax. It does **not** prove visual quality or in-device performance.

## Run locally

Open `index.html` in a modern browser with internet access. Three.js is loaded from jsDelivr.

## Android test APK

GitHub Actions builds a debug APK on pushes to `main`. Open the repository's Actions tab, select the latest successful **Build Android APK** run, and download the **Pakistan-Life-Android-APK** artifact.

## Known limitations

This is an evolving prototype, not a finished AAA open-world game. GTA 6 is a visual ambition/reference, not a claim of equivalent graphics, world scale, physics, animation quality or content. Buildings, food and character are still procedural prototype assets; there is no authored high-detail human character, full skeletal animation set, traffic AI, mission/save system, or offline asset bundle yet. Real-device frame rate and visual-reference metrics have not been measured. The current build requires internet access for the Three.js CDN.

The uploaded ForgeSkills overview and test reports describe the workflow and validation tools, but the individual skill procedure files and their Python/Blender tools were not included in the uploads available to this repo session. The unrelated sample Node.js adventure ZIP is an Alexa voice/text adventure and is not a 3D game engine or modeling skill.
