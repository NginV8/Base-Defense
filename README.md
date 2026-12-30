# Base Defense

Two-player (or vs bot) 3D physics destruction game. Open index.html to play.

Runs full screen in landscape or portrait, rendering at 1920x1080 on 16:9 screens.

## Menu
Choose mode, map and how many of each weapon to bring, and set options such as inverted flight or aiming, sensitivity and particle amount. Settings are remembered on the device. The menu button or Esc pauses the game.

## Controls
- Attacker: on-screen stick or arrow keys to steer, Fire missile or space to shoot (F-16).
- Defender: tap the ground or a roof to place the AA gun, tap a beam to reinforce it. During an attack, aim with the on-screen stick or by dragging the view, and hold Fire AA gun (keyboard: WASD and F).

## GitHub Pages
Settings > Pages > Deploy from a branch > main, / (root).

## Physics notes
3D pin-jointed steel members with real density and strength values, yielding and breaking under load. Stiffness is scaled to 5%, blast and impact limits are tuned for play, and standing members do not collide with each other. Aircraft damage is tracked per part (wings, tailplanes, fin, engines, cockpit, fuselage) and changes lift, thrust, drag and control.
