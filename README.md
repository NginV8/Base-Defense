# Base Defense

Two-player (or vs bot) 3D physics destruction game with three maps: a skyscraper, a canyon bridge and a lighthouse. Open index.html to play.

Runs full screen in landscape or portrait, rendering at 1920x1080 on 16:9 screens.

## Menu
Choose mode, map, the defence (AA gun or F-16) and what fills the attacker's three slots (any combination; the stealth fighter takes two), or let the bot draw its weapons at random, and set options such as inverted flight or aiming, sensitivity and particle amount. Settings are remembered on the device. The menu button or Esc pauses the game.

## Controls
- Sticks for flying and aiming are on the right, fire buttons on the left.
- Attacker: on-screen stick or arrow keys to steer. F-16: Fire missile or space, four missiles. B-17: tap Drop bombs (or space) for one bomb, hold it to drop all ten in a row. The sight shows where the next bomb lands. Its nose, top and tail turrets fire at the defender's F-16 by themselves, and cannot reach a jet directly below.
- Flight controls (Options): Normal steers left and right and levels the plane by itself. Expert splits them: the stick rolls the plane and moves the nose up and down, and a yaw slider above the fire button turns the nose left and right (or hold the fire button and slide sideways). Expert keys: arrow keys for roll, up and down; Q and E for yaw. In two-player mode the attacker uses comma and full stop for yaw, the defender Q and E.
- Defender, between attacks: a free camera. Stick to move, drag to look around, slider on the left for height, pinch or mouse wheel to go forward and back (keyboard: WASD or arrow keys, E and Q for height). Tap the ground or a roof to place the AA gun. During an attack, aim with the on-screen stick or by dragging the view, and hold Fire AA gun (keyboard: WASD and F).
- Defender's F-16: choose it instead of the AA gun in the menu or between attacks. It circles above the target until you take the stick. Hold Fire cannon to shoot (unlimited ammunition) and aim ahead of a moving target. If it is lost, a new one arrives after 5 seconds, also in the pause between attacks.
- Compass at the top of the screen: your heading, with an orange mark towards the target (attacker) or a yellow mark towards the attacker (defender). Attackers start at a random point around the target.
- A bot's F-16, stealth fighter or B-17 that runs out of missiles or bombs does not leave: it flies into the structure, aiming for a beam near existing damage.
- The skyscraper is down once less than 240 of its 400 m still stands. Hits near the top only cost the top: the floors below catch the wreckage. From 300 m downwards they hold less and less, and a real hole at 200 m or lower brings the whole tower down.
- When the top section comes down on the part that stands, both wreck each other: one to three storeys get crushed, and glass and floors break further down. Below that the tower holds, unless the hole is about halfway up or lower.
- A fire in the tower or bridge keeps burning, with a column of smoke hundreds of metres high, until the structure has come down. City blocks and houses that are hit keep burning for the rest of the game.
- A tower that leans so far that its weight hangs beyond its base cannot stay up: when it gets stuck, the columns at the kink give way, then the ones above. Once the structure is down the round ends after 10 s (bridge) or 25 s (tower) at most, even if loose pieces still move. The bridge also counts as down when a quarter of its deck has fallen.
- When the last attacker is gone and the structure still stands, the round ends after 20 s. If the structure is coming down at that moment, the round goes on until it lies still or has fallen. Once the result is shown, the destruction also runs on until nothing moves.
- Everything that breaks off the tower stays: steel members, floor slabs and pieces of facade pile up into a heap on the ground or on roofs. If a roof goes, what lies on it falls too.
- After a hit the camera looks at the spot where the most is falling, flying or exploding and moves on when more happens elsewhere. Pieces that lie still do not count, and wreckage far from the target counts for little. Once all is quiet it draws back to show the damage as a whole.
- City blocks break raggedly: walls and floors stop at uneven lengths, rooms lie open, floor slabs hang from their reinforcement and rubble piles up at the foot. For the physics a block is still a stack of 4 x 4 large cells per layer; the ragged shape is drawn from those cells.
- Stealth fighter: one missile. It bursts two seconds before impact into five charges that fan out, so firing from further away (about 500 m or more) spreads them wider. The plane never shows on the defender's radar or compass, and its marker only appears within about 650 m; its missile does show on radar. It turns at 1.08 rad/s (F-16 1.3, B-17 0.42).
- An F-16 or stealth fighter leaves white vortices behind its wingtips, but only in turns or climbs close to the sharpest it can make.
- Trees can be hit: they topple in the direction of the blow, one by one, and tear at a plane that flies between them.

## Gamepad
Pair a DualShock 4 (hold PS and Share) or DualSense (hold PS and Create) in the Bluetooth settings of the phone or computer, then press any button in the game. Browsers cannot pair a controller themselves. USB and Xbox controllers work too.
Defaults: right stick to fly and aim, left stick for yaw, R2 to fire, Options for the menu. Free camera: left stick moves, right stick looks, R1 and L1 for height, R2 places the AA gun. Menus: d-pad or left stick, Cross to select, Circle to go back, L1 and R1 to change page.
All gamepad buttons and keyboard keys can be changed under Options. With two players, a second gamepad goes to the other player.

## Graphics options
Resolution: 1080p (default), 1440p or 4K. Automatic resolution only works at 1080p.

Anti-aliasing: Off, Fast (default: one pass over the finished picture), Medium (2 samples per pixel plus the fast pass) or Best (4 samples per pixel). Levels that the device cannot draw are hidden.

Detailed materials (on by default), next to the sliders for light and shadows.

Speakers (Options > Controls): Stereo (default) or 5.1. In 5.1 every sound goes to the two speakers it lies between, seen from where the camera is and how it is turned, also while the camera moves; deep sounds go to the subwoofer as well. The Test button plays each speaker in turn. 5.1 needs a browser and sound output with 6 channels; otherwise the game plays stereo and says so. Detailed materials are physically based: normal, roughness, metalness and occlusion maps are computed at start-up, so the game stays a single file.

Colour grading and glow (on by default): five looks (Natural, Golden, Cold, Cinema, Newsreel) made as 32x32x32 colour tables, or your own .cube file (1D or 3D), with sliders for look strength, glow and exposure and a switch for automatic exposure. Light above white is stored in the alpha channel, so the glow only comes from the sun, flames and glints. On a device that cannot run it, the game turns it off by itself.

Performance: a plane has its own shadow map, drawn for every frame from the same position as the plane, while the shadows of the surroundings are only redrawn when something changes. Parts that do not move are drawn as one piece per material, forest behind the camera is skipped, and distant cars are simplified. With automatic resolution on, the picture gets slightly less sharp when the frame rate stays below 42.

## City
The town plan is generated from a fixed seed, so the city is the same every game. Streets follow a grid with uneven spacing that bends more the further it is from the tower, and the outline is a wavy shape. Every block gets its own kind of buildings: towers on a low base, stepped towers, twin towers, slabs, closed courtyards, rows of flats on grass, halls, small lots or a park. The skyline peaks in a band around the tower (up to 165 m) and drops to about 10 to 30 m at the edge. A street runs round the outside of the city, with flats and houses along it that connect to the suburbs. For the physics a building is one or more upright boxes, turned with its street, each made of cells that can break out; the strength of a cell depends on its size.

## Facades
Six facades, each computed in the browser as one tile of 19 by 20 m with its own colour, relief, roughness and glass: concrete grid, brick, glass curtain wall, concrete flats with real balconies, window strips and stone piers. The kind of block decides which ones it can get. All window glass, including that of the skyscraper, the flats and the houses, mirrors the sky, the skyline and the sun. It uses one picture of the surroundings, taken from beside the skyscraper, so moving things such as planes, cars and smoke do not appear in it. Every pane hangs at a slightly different angle. "Reflections" in the options sets the strength.

## Landscape
The farmland around the skyscraper city is generated, not a photo: the land is cut in two again and again, first by country roads and then by field borders. Every field is its own surface with exact edges. A shader draws its rows, mowing lines, dry and green streaks, machine tracks, the strip along the edge with turning loops, and a border of ditch, track or rough grass. Whole parcels are wooded, and farms and rows of trees stand along the roads.

Trees are textured with four photos of leaves and four of bark, built into `index.html`. Every tree gets one of each and keeps it when it falls. Two shifted copies of the photo melt into each other so that no repeat shows, the grooves of the bark always run along the trunk, and the outline of a crown is cut out leaf by leaf.

A mountain range closes off the north: dark rock with snow above about 900 m and in the hollows, peaks up to about 2000 m. Spurs and foothills reach into the farmland, but stay more than 4.7 km from the skyscraper, outside the area where planes can fly (4.5 km). Its shadows and hollows are worked out once at start-up, and the haze lies low so the peaks stand clear. The foothills carry conifer and broadleaf woods, loose trees, shrubs and dry meadows, thinning out towards the rock.

## Canyon bridge map

A steel deck arch (160 m span, deck 138 m above the river) across a winding canyon with stepped red walls, and wooded hills with roads that wind between them.

- One height function describes the land. The picture, collisions, the AA gun, the cameras and the bots all use it. The river follows a sum of sines; the walls step up through cliffs and rubble slopes and are eroded with gullies and broken blocks. Around the bridge footings the erosion is switched off.
- The walls are 230 to 450 m apart at the rim, wide enough to fly an F-16 through (turning circle about 185 m across). Every other missile or F-16 of the computer comes in low through the canyon.
- Rock layers, soil, roads and lane lines are drawn in the shader. Trees can be hit and topple.
- The bridge stands on its feet and the ends of the deck are loose joints, so it falls when the arch is cut. Light bracing snaps with every hit; the heavy arch gives way after several. Without any defence, the computer's three attacks brought it down in 9 of 16 test matches. Crossed braces are treated as bolted together where they meet, so they do not count as colliding.

## Light and air
Late afternoon: a low, warm sun. The air shows distance: everything further away is a step paler, golden towards the sun and lavender blue away from it. The haze lies low over the ground and is capped, so distant land stays visible. In the city a height map of all buildings is turned into two things for every spot: how much open sky it sees, and up to what height its air lies in shade. The first makes light softer and darker down in the streets, the second separates sunlit from shaded air, which shows as sunbeams between the buildings. Both follow the damage. "Light scattering" in the options sets the strength.

## Install and play offline

The game is an installable web app and loads nothing from other sites. After one visit with a connection, every file is stored on the device and the game starts and plays without internet.

- Android, Windows, Mac (Chrome or Edge): press Install in the menu. iPhone and iPad: Share > Add to Home Screen in Safari, then start it from there once while connected.
- Options > Controls shows whether the game is ready to play offline.
- With a connection, the newest version is loaded at every start. Without one, or when it takes longer than 4 seconds, the stored version starts.
- `sw.js` lists the files to store. When you add or change a file other than `index.html`, update the list if needed and raise `VERSION`.
- It needs a web server (such as GitHub Pages); opened as a local file the game still plays, but cannot be installed.

`lib/three.min.js` is three.js r128 (MIT licence). The Barlow Semi Condensed font is under the SIL Open Font License (`fonts/OFL.txt`).

## GitHub Pages
Settings > Pages > Deploy from a branch > main, / (root).

## Physics notes
3D pin-jointed steel members with real density and strength values, yielding and breaking under load. Stiffness is scaled to 5%, blast and impact limits are tuned for play, and every member has its real length and thickness: standing parts, broken beams and wreckage hit, push and break each other. City blocks resist a falling skyscraper with a crushing force per cell, so the tower bends and breaks over them while they are crushed and collapse in turn. Aircraft damage is tracked per part (wings, tailplanes, fin, engines, cockpit, fuselage) and changes lift, thrust, drag and control.

## Lighthouse map

A lighthouse of brick on a rocky head, tied to the mainland by a narrow neck with a sandy road on it. Around it lie a stormy sea, rocks in the surf and low fog; behind it, worn rocky hills.

- Tower: 205 lumps of brickwork held together by mortar that carries a lot of weight but breaks easily when pulled. About 4600 separate pieces of wall hang on those lumps. They come loose where something hits, bounce down the cliff, sink in the sea or pile up. The keeper's house is built from the same pieces.
- The keeper's house and the white fence are hit by everything that moves: falling bricks, blocks of the tower and plane wreckage, from above and from the side. Knocks add up, and walls or roof without support fall down.
- Sound: real recordings of falling bricks carry the collapse. They play for every hit, every joint that gives way, every block and brick that lands. Deep thuds and a low rumble lie under them.
- Rock: a mix of three photos, built into `index.html`. Each patch of rock shows mainly one of them, in one of two versions (one is turned and a little larger), so that no repeat shows. They are projected from the side the rock faces, with a finer copy and relief close to the camera.
- Light: weak sun, mostly even light from the overcast sky, and a picture about a quarter darker than on the other maps.
- Sea: one sum of waves moves the water, the four ships and the spray, so a splash goes up when a crest really reaches the rocks. Foam and whitecaps come from noise that does not repeat.
- Sounds: cracks, thumps and crunching are computed; single hits of real stones and bricks, recorded for this game, are mixed in. They are stored inside index.html as a short mp3.
- Lightning strikes a random spot every 4 to 14 s, up to about 3 km away. It throws up sparks, lights up the scene in one smooth swell and does no damage. Thunder follows at the speed of sound: one of three close claps within 2000 m of the camera, kept sharp and loud over that whole range, and a distant roll beyond that, also for strikes behind the camera.
- The round ends at most 14 s after the tower is down.

## Gun rounds

Rounds of the AA gun and the jet's cannon are stopped by buildings, structures, houses, ships and the ground. They do very little harm: a mark, a chip, a cracked window. A window breaks after 15 hits, and only very many hits in one place weaken a beam or a wall.
