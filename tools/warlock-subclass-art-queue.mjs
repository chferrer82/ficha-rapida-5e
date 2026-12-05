import {existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {rows} from './class-art-queue.mjs';

const patrons=[
 {id:"archfey",name:"The Archfey",scene:"Adult wood-elf woman offers an acorn at a moonlit, flower-covered forest threshold to a tall enigmatic fae court figure reflected in a still pool. Violet flowers, silver moonlight, viridian forest, faint glowing moths. The moment is a dangerous beautiful bargain, without infernal or necromantic signs."},
 {id:"fiend",name:"The Fiend",scene:"Adult tiefling man in burgundy traveling leather seals a pact at a basalt table, one hand holding a glowing wax seal; a towering horned fiend waits beyond a furnace-like portal with a half-visible silhouette. Copper and coal black, hot scarlet embers, intense chiaroscuro. No wounds or gore."},
 {id:"great-old-one",name:"The Great Old One",scene:"Adult drow woman in violet cloth draws back at the summit of an ancient observatory where a fractured star field reveals an immeasurable, barely comprehensible cosmic entity suggested by an eye-like nebula and impossible overlapping arcs. Cold indigo and sickly opalescent green. Convey an intrusive telepathic contact, no sea or necromancy imagery."},
 {id:"undying",name:"The Undying",scene:"Adult gray-haired male high-elf pact seeker in muted brown leather kneels beside a preserved ageless scholar seated in a dry tomb library. A steady pale candle and an intact hourglass are the symbols of a life prolonged past natural time, ceremonial linen and amber dust. Scholar still possesses a lucid face and dignified posture. No combat, no fear aura, no green ghosts."},
 {id:"celestial",name:"The Celestial",scene:"Adult female half-elf Warlock in ivory and azure traveling cloth kneels beside a wounded traveler and cradles a small warm golden orb of healing light. An immense but subtle feather-winged luminous patron watches through broken chapel architecture. Cream, sky blue, sunrise gold. Humble adventurer in simple cloth and light leather, no knight armor or cleric symbols, no blood."},
 {id:"hexblade",name:"The Hexblade",scene:"Adult female half-orc Warlock in practical dark medium armor stands at a ruined threshold in the misty Shadowfell, gripping one solid old black longsword normally with both gloved hands; subtle runes etched along the blade, blade and hilt fully coherent. In the shadow behind, an abstract enigmatic presence is implied, while the sword anchors the scene. Black steel, cold smoke, subdued violet. Do not suggest that every Warlock wears armor."},
 {id:"fathomless",name:"The Fathomless",scene:"Adult copper dragonborn Warlock in salt-stained leather stands on a storm-battered quay, hands separated and resting securely on a mooring post, with a huge spectral tentacle rising just offshore as a sign of the deep patron. Shallow surf, jade bioluminescence, storm blue, bronze scale contrast. Maritime and elemental, with no cosmic eyes or stars."},
 {id:"genie",name:"The Genie",scene:"Adult human woman in a light embroidered leather traveling coat opens a small engraved brass reliquary with both hands at a desert caravan shelter; above the vessel, a noble djinni manifested as a serene silhouette composed of wind and pale blue smoke. Amber dunes, turquoise fabric, fine sand. The real vessel is clearly legible and the character leads the scene."},
 {id:"undead",name:"The Undead",scene:"Adult human man Warlock in a dark practical coat stands at the entrance of a foggy graveyard as a translucent crowned death-mask and ghostly green funeral shroud momentarily overlay his living silhouette, an intimidating Form of Dread. An imposing undead patron is only suggested by a silhouette among far tombstones. Green spectral light, midnight plum, wind and motion; no candles, librarians, hourglasses, blood or gore."},
];

export const warlockSubclassArtQueue=rows.filter(row=>row.cls==='warlock').flatMap(row=>
 patrons.map(({id,name,scene})=>{
  const file=`assets/portraits/subclasses/warlock/${row.origin}/${id}-${row.gender}.webp`;
  return {
   origin:row.origin,gender:row.gender,subclass:id,name,scene,file,reference:row.file,
   status:existsSync(new URL('../'+file,import.meta.url))?'ilustrada':'pendente'
  };
 })
);

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 process.stdout.write(JSON.stringify(warlockSubclassArtQueue,null,2)+'\n');
}
