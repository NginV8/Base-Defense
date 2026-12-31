# Base Defense

Two-player (or vs bot) 3D physics destruction game. Open index.html to play.

Runs full screen in landscape or portrait, rendering at 1920x1080 on 16:9 screens.

## Menu
Choose mode, map, the defence (AA gun or F-16) and how many of each weapon to bring, and set options such as inverted flight or aiming, sensitivity and particle amount. Settings are remembered on the device. The menu button or Esc pauses the game.

## Controls
- Sticks for flying and aiming are on the right, fire buttons on the left.
- Attacker: on-screen stick or arrow keys to steer. F-16: Fire missile or space, four missiles. B-17: tap Drop bombs (or space) for one bomb, hold it to drop all ten in a row. The sight shows where the next bomb lands. Its nose, top and tail turrets fire at the defender's F-16 by themselves, and cannot reach a jet directly below.
- Defender: tap the ground or a roof to place the AA gun, tap a beam to reinforce it. During an attack, aim with the on-screen stick or by dragging the view, and hold Fire AA gun (keyboard: WASD and F).
- Defender's F-16: choose it instead of the AA gun in the menu or between attacks. It circles above the target until you take the stick. Hold Fire cannon to shoot (unlimited ammunition) and put the cross on the orange ring to hit a moving target. If it is lost, a new one arrives after 5 seconds.

## GitHub Pages
Settings > Pages > Deploy from a branch > main, / (root).

## Physics notes
3D pin-jointed steel members with real density and strength values, yielding and breaking under load. Stiffness is scaled to 5%, blast and impact limits are tuned for play, and standing members do not collide with each other. Aircraft damage is tracked per part (wings, tailplanes, fin, engines, cockpit, fuselage) and changes lift, thrust, drag and control.
