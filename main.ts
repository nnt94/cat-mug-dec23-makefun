// The Coffee Achieved Stillness
// Entry for make.fun "The Cat Clearly Did Not Knock Over That Mug".
// Writes the picture held in this repository to /output/entry.png.
// Deterministic: the same bytes on every run, and no network access.
//
// The readable field at build time (15 entries, 23 Dec 2026) was crowded
// with clearly-innocent pleas, pawprint alibis and crooked halos, and the
// previous day's entry had already used the incident-response gag. So
// this entry changes the mechanism entirely: nobody here is pleading,
// cleaning or cordoning anything off. A Siamese cat in an indigo
// kimono-style robe sits in perfect meditation on the tatami, front
// paws neatly together, huge blue eyes fixed on the viewer with total
// unbothered innocence, while the freshly tipped mug beside it has
// spilled its coffee in one elegant glossy swirl that curves around
// the cat like an enso circle and never touches the robe. Bonsai,
// shoji light, a hanging scroll: the room is a temple of calm and the
// only disturbance in it is the spill, which the cat is treating as a
// lesson in impermanence. The joke is the contrast between absolute
// stillness and fresh chaos, readable at thumbnail size, with no text
// anywhere in the frame. Revision pass after inspecting the generated
// picture: the robe's sash knot sits dead centre, the spill really does
// loop around the seated cat and pool back to the mug's mouth, the blue
// stripe on the mug echoes the robe, and the stare never wavers, so the
// comments now describe the picture exactly as drawn. The gate is a
// whole PNG or JPEG, at most
// 1 MiB and 1024x1024; entry.jpg is a 1024x1024 JPEG well under that
// limit, copied byte for byte.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— the coffee achieved stillness");
