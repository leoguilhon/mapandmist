/**
 * What each creature looks like, in our own words: the monsters of the SRD, which has no
 * pictures and says little about looks, and the creatures of the ready campaigns. In
 * English, which image models follow best. Nobody reads this on the site.
 */

const bust = (text: string) => `${text} Seen from the chest up.`;
const whole = (text: string) => `${text} The whole body is visible.`;
const head = (text: string) => `${text} Close-up of the head and neck.`;

/** The same dragon as it grows; the body of each kind is what tells them apart. */
function dragons(color: string, body: string): Record<string, string> {
  return {
    [`${color}-dragon-wyrmling`]: whole(
      `A ${color} dragon hatchling, a baby reptile with a long scaly snout, a round belly, big curious eyes, stubby horns and wings too small for it, sitting beside its broken egg. Scales all over, no fur. It has ${body}.`,
    ),
    [`young-${color}-dragon`]: whole(
      `A young ${color} dragon, a lean and agile reptile with a long toothy snout and a long neck, crouched on four clawed legs with wings half open. Scales all over, no fur. It has ${body}.`,
    ),
    [`adult-${color}-dragon`]: bust(
      `An adult ${color} dragon, huge and proud, with a powerful neck and wings raised behind it. It has ${body}.`,
    ),
    [`ancient-${color}-dragon`]: head(
      `An ancient ${color} dragon, colossal and very old, with cracked and weathered scales, chipped oversized horns, old scars and a cold, knowing stare. It has ${body}.`,
    ),
  };
}

export const CREATURES: Readonly<Record<string, string>> = {
  // Aberrations, celestials, constructs.
  aboleth: whole(
    'An aboleth: a huge ancient eel-like fish with rubbery blue-green skin, three slanted red eyes in a vertical row on its forehead, a round toothy mouth and four long tentacles, coiled in dark water.',
  ),
  deva: bust(
    'A deva: a serene angel with silver skin, short pale hair and white feathered wings, in a simple white tunic with a bronze breastplate, holding a mace.',
  ),
  planetar: bust(
    'A planetar: a tall, broad, bald angel with smooth emerald-green skin, glowing white eyes and large white wings, in golden plate armor, holding a greatsword upright.',
  ),
  solar: bust(
    'A solar: a majestic angel with bronze-gold skin, burning topaz eyes, a halo of sunlight and six white-gold wings, in ornate golden armor, holding a flaming sword.',
  ),
  'animated-armor': bust(
    'An animated suit of armor: an empty suit of old steel plate that moves on its own, nothing but darkness and a faint blue glow inside the open visor, gauntlets raised.',
  ),
  'flying-sword': whole(
    'A flying sword: a single enchanted longsword floating upright in the air by itself, runes glowing pale blue along the blade, nobody holding it.',
  ),
  'rug-of-smothering': whole(
    'A magic carpet that attacks: an empty ornate red and gold oriental rug standing upright in the air by itself, its fabric billowing, its fringed lower corners reaching forward like arms. Only woven fabric.',
  ),
  ankheg: whole(
    'An ankheg: a giant burrowing insect with a brown and yellow segmented shell, many legs, strong hooked mandibles dripping green acid and large black eyes, bursting out of the earth.',
  ),
  azer: bust(
    'An azer: a dwarf made of living metal, with bronze skin and a beard and hair of real flames, in a leather smith apron, holding a red-hot hammer.',
  ),
  basilisk: whole(
    'A basilisk: a long heavy lizard with eight short legs, four on each side, dull brown-grey scales, a ridge of bony spines, thick jaws and pale green glowing eyes, seen from the side.',
  ),
  behir: whole(
    'A behir: a very long blue serpent-like monster with a dozen short clawed legs, a crocodile head with two curved horns and sparks of lightning between its teeth, coiled on itself.',
  ),
  bugbear: bust(
    'A bugbear: a big hairy goblinoid with shaggy brown fur, a flat bear-like nose, pointed ears, small mean eyes and yellow fangs, in torn hides, carrying a spiked morningstar.',
  ),
  bulette: whole(
    'A bulette: a massive armored land predator with a bullet-shaped head, overlapping slate-blue plates, a tall fin on its back, thick clawed legs and huge jaws, breaking out of the ground.',
  ),
  centaur: whole(
    'A centaur, half man and half horse: the four-legged body of a brown horse, and where the neck of the horse would be, the chest, arms and bearded head of a man in a leather vest, holding a long spear. There is no horse head and no rider.',
  ),
  chimera: whole(
    'A chimera: a winged lion with exactly three heads side by side, a maned lion in the middle, a black horned goat on the left and a red dragon on the right, with leathery wings.',
  ),
  chuul: whole(
    'A chuul: a big crustacean monster like a lobster standing upright, with a dark olive shell, two enormous pincers, small black eyes and a beard of pale tentacles around its mouth.',
  ),
  cloaker: whole(
    'A cloaker: a flying cave creature like a black manta ray with wide leathery wings, a pale underside with a fanged mouth, two red glowing eyes and a long bony tail.',
  ),
  cockatrice: whole(
    'A cockatrice: an ugly rooster with a ragged red comb, leathery bat wings and a long scaly lizard tail, with an angry orange eye.',
  ),
  couatl: whole(
    'A couatl: a graceful coiled serpent covered in bright feathers of turquoise, green and gold, with large rainbow-colored bird wings and wise golden eyes.',
  ),
  darkmantle: whole(
    'A darkmantle: a small cave creature like a stone-grey octopus hanging from the ceiling, its eight tentacles joined by a leathery web like an open umbrella with small spikes.',
  ),

  // Demons and devils.
  balor: bust(
    'A balor: a towering demon with dark red skin wreathed in flames, big curved horns, a lion-like snarl, huge bat wings and a whip of fire in one hand.',
  ),
  dretch: whole(
    'A dretch: a small, squat, miserable demon with a bloated pale belly, rubbery grey skin, long thin arms, a wide mouth of small teeth and tiny dull eyes.',
  ),
  glabrezu: bust(
    'A glabrezu: a tall muscular demon with a snarling hound head, short horns and dark russet skin, whose two arms are those of a giant crab, ending in huge red pincers that it holds up open.',
  ),
  hezrou: bust(
    'A hezrou: a bulky demon like an upright toad with thick warty green skin, a very wide toothy mouth, blunt spikes down its back and heavy arms.',
  ),
  marilith: whole(
    'A marilith: a demon general with the upper body of a stern woman in full black scale armor covering her torso and shoulders, six arms each holding a sword, and the long coiled body of a green snake below the waist.',
  ),
  nalfeshnee: bust(
    'A nalfeshnee: a huge fat demon with the head of a boar, large tusks, coarse brown fur, a pompous look and ridiculously small feathered wings.',
  ),
  quasit: whole(
    'A quasit: a tiny green demon with spiky horns, long clawed fingers and toes, big yellow eyes, a barbed tail and a nasty grin, crouching.',
  ),
  vrock: bust(
    'A vrock: a demon with the head of a vulture, a hooked beak, a ruff of dirty grey feathers, broad ragged wings and long clawed arms, screeching.',
  ),
  'barbed-devil': bust(
    'A barbed devil: a tall lean devil with dark green skin covered all over in long sharp spines and barbs, glowing yellow eyes and long claws with small flames in the palms.',
  ),
  'bearded-devil': bust(
    'A bearded devil: a muscular red-brown devil with pointed ears, a beard made of writhing thin snake-like tentacles and a saw-toothed glaive.',
  ),
  'bone-devil': whole(
    'A bone devil: a tall skeletal devil with dry yellowish skin stretched over its bones, a horned skull-like head, tattered insect wings and a long scorpion tail raised behind it.',
  ),
  'chain-devil': bust(
    'A chain devil: a pale grim devil wrapped from head to toe in rusty iron chains like clothing, with hooked chains floating around it and cold white eyes.',
  ),
  erinyes: bust(
    'An erinyes: a fallen angel warrior, a stern woman with large black feathered wings, red eyes and dark hair, in full dark plate armor up to the neck, holding a longsword.',
  ),
  'horned-devil': bust(
    'A horned devil: a massive red-scaled devil with long sweeping horns, bat wings, a fierce fanged face and a two-pronged iron fork, with a tail of flame behind it.',
  ),
  'ice-devil': bust(
    'An ice devil: a tall insect-like devil with a pale blue-white shell covered in frost, large faceted eyes, mandibles and an ice-tipped spear, breathing cold mist.',
  ),
  imp: whole(
    'An imp: a tiny red devil with small horns, bat wings, a long tail with a scorpion sting and a sly smile, hovering.',
  ),
  lemure: whole(
    'A lemure: a shapeless devil like a mound of half-melted pinkish wax with a sagging, sad face, two stumpy arms and no legs.',
  ),
  'pit-fiend': bust(
    'A pit fiend: an enormous lord of devils with deep crimson scales, a crown of horns, great dragon-like wings, green fangs and glowing eyes, holding a burning iron mace.',
  ),

  // Dinosaurs and shapeshifters.
  plesiosaurus: whole(
    'A plesiosaurus: a sea reptile with an extremely long, thin, curved neck like a swan, a tiny head with sharp teeth, a round body, four broad flippers and smooth blue-grey skin, swimming under water.',
  ),
  triceratops: whole(
    'A triceratops: a heavy four-legged dinosaur with three horns, a beak and a large bony frill, olive-brown skin with ochre markings.',
  ),
  'tyrannosaurus-rex': bust(
    'A tyrannosaurus rex, roaring with its huge jaws open, dark green-brown scaly skin with stripes.',
  ),
  doppelganger: bust(
    'A doppelganger: a thin grey-skinned humanoid with a smooth, unfinished, hairless face, no nose, large blank white eyes and long fingers, in a plain traveler cloak.',
  ),

  ...dragons(
    'black',
    'glossy black scales, a narrow snout, ridged horns that curl like those of a ram, sickly yellow-green eyes and green acid dripping from its teeth',
  ),
  ...dragons(
    'blue',
    'deep sapphire-blue scales, a crest of branching horns shaped like lightning, pale gold eyes and small sparks around its jaws',
  ),
  ...dragons(
    'green',
    'leaf-green scales, a frill shaped like overlapping leaves, antler-like horns, amber eyes and a thin green vapor from its nostrils',
  ),
  ...dragons(
    'red',
    'crimson scales, long dark horns swept back, a spiked frill, yellow eyes and embers glowing in its throat',
  ),
  ...dragons(
    'white',
    'snow-white scales with pale blue edges, a crest of spines like icicles, ice-blue eyes and frosty breath',
  ),
  ...dragons(
    'brass',
    'warm yellow brass-colored metallic scales, a wide fan-shaped crest, short chin spikes, bright friendly eyes and desert dust on its claws',
  ),
  ...dragons(
    'bronze',
    'dark bronze metallic scales with a green patina at the edges, webbed fin-like crests, sea-green eyes and drops of sea water',
  ),
  ...dragons(
    'copper',
    'polished reddish copper metallic scales, two stout smooth horns pointing back, turquoise eyes and an amused, crooked smile',
  ),
  ...dragons(
    'gold',
    'gleaming golden metallic scales, long flowing whiskers, a mane of soft golden frills, smooth antlers and calm, wise eyes',
  ),
  ...dragons(
    'silver',
    'mirror-bright silver metallic scales, a tall smooth crest with pale blue membranes, ice-grey noble eyes and a thin cold mist',
  ),
  'dragon-turtle': whole(
    'A dragon turtle: a gigantic sea turtle with a dragon head, golden horns and whiskers, and a rough green and bronze shell with ridges, rising out of the waves with steam from its mouth.',
  ),

  // Underground, woods, elements.
  drider: whole(
    'A drider: one single creature, a giant black spider with eight long legs whose front rises into the waist, chest, arms and head of a dark elf with grey-violet skin and white hair, in black leather armor, drawing a longbow. No separate rider.',
  ),
  dryad: bust(
    'A dryad: a forest spirit with skin like smooth pale bark, long hair of green leaves and small flowers, green eyes, dressed in a high-necked gown of woven leaves and moss.',
  ),
  duergar: bust(
    'A duergar: a grim gray dwarf with ash-grey skin, a white beard, a bald head and pale eyes, in dark iron scale mail, holding a war pick and a shield.',
  ),
  'air-elemental': whole(
    'An air elemental: a towering whirlwind of white and grey cloud with two arms of twisting wind and a faint face with two points of light for eyes.',
  ),
  'earth-elemental': whole(
    'An earth elemental: a hulking humanoid shape of rough boulders, soil and roots, with huge stone fists and glowing amber gems for eyes.',
  ),
  'fire-elemental': whole(
    'A fire elemental: a tall humanoid shape made only of orange and yellow flames, with burning arms and two white-hot eyes.',
  ),
  'water-elemental': whole(
    'A water elemental: a cresting wave in the shape of a humanoid, made of clear blue-green water with foam on the shoulders, and two dark hollows for eyes.',
  ),
  'elf-drow': bust(
    'A dark elf: a slender elf with charcoal-grey skin, white hair tied back, pointed ears and pale violet eyes, in fine dark chain mail and a hooded cloak, holding a hand crossbow.',
  ),
  ettercap: whole(
    'An ettercap: a hunched spider-like humanoid with a bloated belly, purple-grey bristly skin, a spider head with many black eyes and fangs, and long clawed hands pulling strands of web.',
  ),
  ettin: bust(
    'A two-headed giant: one big filthy body in rough furs with two ugly heads, the left one on the left shoulder shouting, the right one on the right shoulder sulking, both with stringy hair and tusks, holding a battleaxe. Two heads in total.',
  ),
  shrieker: whole(
    'A shrieker: a giant purple-brown mushroom as tall as a person with a wide frilled cap, standing on a cave floor among small mushrooms. No face.',
  ),
  'violet-fungus': whole(
    'A violet fungus: a giant deep violet mushroom with a drooping cap, four long whip-like tendrils growing from its stalk, on a cave floor. No face.',
  ),
  gargoyle: whole(
    'A gargoyle: a living grey stone statue of a winged horned creature with claws and a grotesque fanged face, crouched on a stone ledge.',
  ),
  djinni: bust(
    'A djinni: a tall proud air genie with blue skin, a black topknot and a neat beard, in a silk vest and golden bracers, his body ending in a swirl of cloud below the waist.',
  ),
  efreeti: bust(
    'An efreeti: a massive fire genie with dark red skin, small black horns, burning eyes and a beard of smoke, in brass jewelry and rich orange silk, with flames around his shoulders.',
  ),

  // Undead spirits, ghouls, giants.
  ghost: bust(
    'A ghost: the pale blue see-through spirit of a sad woman in an old-fashioned high-necked dress, long floating hair, fading into mist below.',
  ),
  ghast: bust(
    'A ghast: a tall, rotten undead with tight grey-green skin, sunken red eyes, sharp teeth, long black claws and the remains of noble clothes.',
  ),
  ghoul: whole(
    'A ghoul: a gaunt, hunched, hairless undead with pale skin, a long tongue between sharp teeth, clawed hands and torn rags.',
  ),
  'cloud-giant': bust(
    'A cloud giant: a noble giant with pale blue-white skin, silver hair and beard, in elegant white and blue robes with silver jewelry, with clouds around the shoulders.',
  ),
  'fire-giant': bust(
    'A fire giant: a broad giant with coal-black skin and flaming orange hair and beard, in heavy blackened steel plate, holding a greatsword.',
  ),
  'frost-giant': bust(
    'A frost giant: a muscular giant with pale blue skin and a braided white beard full of ice, in thick furs and a horned iron helmet, holding a greataxe.',
  ),
  'hill-giant': bust(
    'A hill giant: a fat, dull-looking giant with tanned skin, a low forehead, messy brown hair and a few crooked teeth, in badly sewn animal hides, with a tree trunk as a club.',
  ),
  'stone-giant': bust(
    'A stone giant: a lean, bald giant with smooth grey skin like carved stone, deep-set dark eyes and a calm face, in a simple hide, holding a round boulder.',
  ),
  'storm-giant': bust(
    'A storm giant: a majestic giant with violet-tinged skin, long dark hair and beard, glowing silver eyes, in sea-green robes and a bronze breastplate, with lightning around his hand.',
  ),
  'gibbering-mouther': whole(
    'A gibbering mouther: a shapeless mound of pinkish flesh covered all over in many eyes of different colors and many open mouths with teeth.',
  ),
  gnoll: bust(
    'A gnoll: a tall humanoid with the head of a spotted hyena, a dirty mane, a wild toothy grin and yellow eyes, in scraps of leather and bone, holding a spear.',
  ),
  'gnome-deep-svirfneblin': bust(
    'A deep gnome: a small wiry gnome with stone-grey skin, a bald head, large dark eyes and a short grey beard, in rough mining leather, holding a war pick and a small glowing crystal.',
  ),
  goblin: bust(
    'A goblin: a small wiry humanoid with yellow-green skin, a wide mouth of crooked teeth, long pointed ears and sly orange eyes, in patched leather, holding a dull notched short sword.',
  ),
  'clay-golem': bust(
    'A clay golem: a big, heavy humanoid of brown clay with rough hand prints on its surface, a simple blocky face, thick arms and a glowing mark on its forehead.',
  ),
  'flesh-golem': bust(
    'A flesh golem: a hulking patchwork man with greenish skin in different tones, neat dark stitches across the face and shoulders, a dull stare and metal clasps on the neck, in a plain torn beige linen shirt.',
  ),
  'iron-golem': bust(
    'An iron golem: a giant knight-shaped statue of dark riveted iron with glowing red slits in its helmet, thick arms and a thin green gas around it.',
  ),
  'stone-golem': bust(
    'A stone golem: a giant statue of carved pale granite in the shape of a stern ancient guardian, with cracks and moss and faint light in its eyes.',
  ),

  // Monsters of the wild.
  gorgon: whole(
    'A gorgon: a big bull covered in overlapping dark iron plates like scales, with steel horns, glowing eyes and green gas blowing from its nostrils.',
  ),
  grick: whole(
    'A grick: a grey worm-like cave creature with a rubbery segmented body, a dark hooked beak surrounded by four barbed tentacles, rearing up among rocks.',
  ),
  griffon: whole(
    'A griffon: a proud beast with the head, wings and front talons of a golden eagle and the body and tail of a lion.',
  ),
  grimlock: bust(
    'A grimlock: a muscular blind cave dweller with grey skin and stringy black hair, smooth skin where the eyes would be, large ears, holding a spiked bone club, in ragged hides.',
  ),
  'green-hag': bust(
    'A green hag: a wicked old crone with moss-green skin, a long crooked nose, tangled hair with twigs and leaves, black claws and a false sweet smile, in ragged brown robes.',
  ),
  'night-hag': bust(
    'A night hag: a sinister old crone with blue-violet skin, two small horns, glowing red eyes, white hair and black claws, in a dark tattered cloak, holding a black soul gem.',
  ),
  'sea-hag': bust(
    'A sea hag: a hideous old crone with pale fish-like skin, hair like wet seaweed, glassy eyes, needle teeth and barnacles, in rotten fishing nets and rags that cover her.',
  ),
  'half-red-dragon-veteran': bust(
    'A half-dragon veteran: a warrior with a scaled red dragon head, short horns and yellow eyes, in battered steel plate armor, holding a longsword.',
  ),
  harpy: whole(
    'A harpy: a wild monster with the face of a snarling woman, long matted hair, two large brown vulture wings instead of arms, a body completely covered in thick brown feathers up to the neck and the clawed legs of a bird, perched on a rock and singing.',
  ),
  'hell-hound': whole(
    'A hell hound: a big lean black dog with rust-red markings, glowing red eyes, soot on its muzzle and fire between its teeth.',
  ),
  hippogriff: whole(
    'A hippogriff: a creature with the head, wings and front talons of a brown eagle and the hindquarters of a chestnut horse.',
  ),
  hobgoblin: bust(
    'A hobgoblin: a disciplined goblinoid soldier with dark orange skin, a bluish nose, pointed ears and sharp teeth, in neat black and red lamellar armor, holding a longsword and a shield.',
  ),
  homunculus: whole(
    'A homunculus: a tiny creature of clay and leather with bat wings, thin limbs, small needle teeth and big black eyes, sitting on an alchemist book.',
  ),
  hydra: whole(
    'A hydra: a huge swamp reptile with one heavy green-brown body and exactly five long snake-like necks, each with a hissing toothy head.',
  ),
  'invisible-stalker': whole(
    'An invisible stalker: a nearly invisible humanoid outline of swirling air, seen only by the dust, leaves and faint light bending around it.',
  ),
  kobold: bust(
    'A kobold: a small reptilian humanoid with rusty red-brown scales, a dog-like snout, little horns and big yellow eyes, in a ragged orange tunic, holding a dagger and looking nervous.',
  ),
  kraken: whole(
    'A kraken: a titanic sea monster with a ridged dark blue-grey head, glowing yellow eyes and many enormous tentacles rising out of a stormy sea with lightning.',
  ),
  lamia: whole(
    'A lamia: a creature with the upper body of a regal woman in a high-necked embroidered silk robe and golden headdress, on the body of a lion, in a desert ruin.',
  ),
  lich: bust(
    'A lich: a skeletal undead wizard with thin dried skin over the skull, cold points of blue light in empty eye sockets, a tarnished crown and rotten purple robes, holding a glowing green orb.',
  ),
  lizardfolk: bust(
    'A lizardfolk: a muscular humanoid reptile with green-brown scales, a crocodile-like snout, a low crest and yellow eyes, wearing bone and shell ornaments, holding a spiked club and a shield.',
  ),
  werebear: bust(
    'A werebear: a huge humanoid bear standing upright, brown fur, kind but dangerous eyes, in a torn green cloak, holding a greataxe.',
  ),
  wereboar: bust(
    'A wereboar: a burly humanoid with the head of a wild boar, long tusks, coarse dark bristles and angry small eyes, in torn leather, holding a maul.',
  ),
  wererat: bust(
    'A wererat: a thin humanoid with the head of a grey rat, whiskers, red eyes and yellow front teeth, in a hooded dark coat, holding a shortsword.',
  ),
  weretiger: bust(
    'A weretiger: a tall humanoid with the head of a tiger, orange and black striped fur and green eyes, in a fine embroidered robe, holding a scimitar.',
  ),
  werewolf: bust(
    'A werewolf: a muscular humanoid with the head of a snarling grey wolf, long claws and yellow eyes, in the remains of a torn shirt, under the full moon.',
  ),
  magmin: whole(
    'A magmin: a small impish creature of black cooling rock with glowing magma in the cracks, a mischievous grin and flames on its head.',
  ),
  manticore: whole(
    'A manticore: a lion with a bearded, almost human face, big dragon-like wings and a long tail full of iron spikes, growling.',
  ),
  medusa: bust(
    'A medusa: a cursed woman with greenish scaled skin and living green snakes for hair, glowing yellow eyes and a cold look, in a high-necked ancient Greek robe, holding a bow.',
  ),
  'dust-mephit': whole(
    'A dust mephit: a tiny impish creature made of brown dust and sand with ragged wings, a long nose and glowing white eyes, crumbling at the edges.',
  ),
  'ice-mephit': whole(
    'An ice mephit: a tiny impish creature made of jagged pale blue ice with wings like icicles, a pointed nose and cold white eyes.',
  ),
  'magma-mephit': whole(
    'A magma mephit: a tiny impish creature made of dripping orange lava and black rock with small fiery wings and a wicked grin.',
  ),
  'steam-mephit': whole(
    'A steam mephit: a tiny impish creature made of white steam and hot water drops with wispy wings and an annoyed face.',
  ),
  merfolk: bust(
    'A merfolk warrior: a person of the sea with teal skin, small fins on the cheeks and arms, long dark green hair with shells, in a tunic of scales, holding a trident, under water.',
  ),
  merrow: bust(
    'A merrow: a brutal sea monster with dark green scales, a shark-like mouth, spiny fins, long claws and a fish tail, holding a harpoon, under water.',
  ),
  mimic: whole(
    'A mimic: an old wooden treasure chest with iron bands that is a living monster, its lid open like a mouth full of sharp teeth, with a long purple tongue and a few sticky limbs.',
  ),
  minotaur: bust(
    'A minotaur: a massive humanoid with the head of a dark brown bull, long horns, a brass ring in the nose and furious eyes, in leather straps, holding a greataxe.',
  ),
  mummy: bust(
    'A mummy: a dried corpse wrapped in dirty old linen bandages, with one glowing eye between the strips and one hand reaching out.',
  ),
  'mummy-lord': bust(
    'A mummy lord: an undead pharaoh wrapped in fine linen, with a golden headdress and collar set with lapis lazuli, burning green eyes and a staff.',
  ),
  'guardian-naga': whole(
    'A guardian naga: a great golden-green serpent with a cobra hood and a wise, calm, human-like face, coiled in front of temple stones.',
  ),
  'spirit-naga': whole(
    'A spirit naga: a great black and crimson serpent with a cobra hood and a cruel human-like face with white eyes, coiled in the dark.',
  ),
  nightmare: whole(
    'A nightmare: a coal-black horse with a mane, tail and hooves of orange flames and glowing red eyes, rearing.',
  ),
  ogre: bust(
    'An ogre: a hulking brute with dull yellow-brown skin, a heavy jaw with two lower tusks, a flat nose and small stupid eyes, in dirty hides, with a big wooden club on the shoulder.',
  ),
  oni: bust(
    'An oni: a big blue-skinned ogre mage with two ivory horns, white hair, golden eyes and lower fangs, in a fine dark red silk robe, holding a glaive.',
  ),

  // Oozes and the rest.
  'black-pudding': whole(
    'A black pudding: a big mound of shiny, sticky black ooze creeping over a stone floor, with thick strands, dissolving a sword. No eyes, no face.',
  ),
  'gelatinous-cube': whole(
    'A gelatinous cube: a large, perfectly square block of see-through pale green jelly in a dungeon corridor, with an old skeleton, coins and a sword floating inside it. No eyes, no face.',
  ),
  'gray-ooze': whole(
    'A gray ooze: a flat, wet, stone-grey puddle of slime rising like a snake from a cave floor, corroding a metal shield. No eyes, no face.',
  ),
  'ochre-jelly': whole(
    'An ochre jelly: a big blob of see-through mustard-yellow slime oozing under a dungeon door, with bones inside. No eyes, no face.',
  ),
  orc: bust(
    'An orc: a strong humanoid warrior with grey-green skin, a heavy brow, lower tusks and a black topknot, in studded leather and fur, holding a greataxe.',
  ),
  otyugh: whole(
    'An otyugh: a fat round garbage-eating monster on three thick legs, with a huge mouth full of teeth, two long tentacles with thorny ends and a third stalk with three eyes, in a heap of trash.',
  ),
  owlbear: whole(
    'An owlbear: a huge bear with the round feathered head and sharp beak of an owl, big orange eyes, brown feathers mixed with fur and long claws, standing upright.',
  ),
  pegasus: whole('A pegasus: a noble white horse with large white feathered wings, spread open.'),
  pseudodragon: whole(
    'A pseudodragon: a tiny red-brown dragon with fine scales, small enough to sit on a book, with little horns, clever eyes, a reptile snout and a thin tail with a sting, sitting on a stack of books.',
  ),
  'purple-worm': whole(
    'A purple worm: a gigantic violet worm with a round mouth full of rings of teeth, armored segments and no eyes, bursting out of the rocky ground.',
  ),
  rakshasa: bust(
    'A rakshasa: an elegant humanoid with the head of a white tiger, in rich red and gold silk robes with jewels, holding a pipe, his hands turned backwards.',
  ),
  remorhaz: whole(
    'A remorhaz: a giant ice centipede with pale blue armored plates, a back glowing red with inner heat, fin-like wings behind its head and huge jaws, rising out of the snow.',
  ),
  roc: whole(
    'A roc: a bird of prey as big as a ship, with golden-brown feathers, wings spread over mountain tops that look tiny under it.',
  ),
  roper: whole(
    'A roper: a cave monster that looks like a tall stone stalagmite, with one big yellow eye, a wide mouth of stone teeth and six long sticky tendrils.',
  ),
  'rust-monster': whole(
    'A rust monster: an armored insect-like creature the size of a pony, with a rusty orange-brown shell, two long feathery antennae and a tail with a flat paddle at the end, sniffing a rusty helmet.',
  ),
  sahuagin: bust(
    'A sahuagin: a savage fish humanoid with dark green scales, big black eyes, a mouth of needle teeth, wide webbed fins on the head and arms, holding a trident, under water.',
  ),
  salamander: whole(
    'A salamander: a fire creature with a muscular humanoid upper body of dark red scales and spikes and a long burning snake tail, holding a glowing hot spear.',
  ),
  satyr: bust(
    'A satyr: a cheerful man with goat horns, pointed ears, curly brown hair and a short beard, in a green vest with vine leaves, playing pan pipes.',
  ),
  shadow: whole(
    'A shadow: an undead shape of pure darkness like the flat silhouette of a person with long clawed fingers and two faint pale eyes, on a dimly lit stone wall.',
  ),
  'shambling-mound': whole(
    'A shambling mound: a hulking heap of rotting vines, moss, roots and swamp leaves in a rough humanoid shape, with two dark hollows for eyes, walking in a bog.',
  ),
  'shield-guardian': bust(
    'A shield guardian: a large construct of dark wood, steel and brass plates, with a round amulet glowing in its chest, a plain helmet-like head and one arm shaped like a shield.',
  ),
  skeleton: bust(
    'An animated human skeleton with small points of red light in its eye sockets, wearing scraps of rusty mail and an old helmet, holding a chipped shortsword.',
  ),
  'minotaur-skeleton': bust(
    'The animated skeleton of a minotaur: big yellowed bones, a bull skull with long horns and points of red light in the eye sockets, holding a rusty greataxe.',
  ),
  'warhorse-skeleton': whole(
    'The animated skeleton of a warhorse, with old bones, points of blue light in the eye sockets and scraps of rusty horse armor.',
  ),
  specter: bust(
    'A specter: an angry see-through grey-green spirit with a stretched screaming face, hollow eyes and long hands, in floating shreds of a burial shroud.',
  ),
  androsphinx: whole(
    'An androsphinx: a majestic winged lion with golden fur and the bearded face of a wise man with an ancient crown, sitting in front of desert ruins.',
  ),
  gynosphinx: whole(
    'A gynosphinx: a winged lioness with tawny fur and the calm face of a wise woman with an ancient Egyptian headdress, lying in front of desert ruins, looking at the viewer.',
  ),
  sprite: whole(
    'A sprite: a tiny forest fairy warrior with dragonfly wings, green skin and acorn-shell armor over a leaf tunic, holding a tiny bow, standing on a mushroom.',
  ),
  stirge: whole(
    'A stirge: a small creature between a bat and a mosquito, with four leathery wings, reddish fur, hooked legs and a long needle-like beak, flying.',
  ),
  'succubus-incubus': bust(
    'A charming fiend in elegant dark formal clothes with a high collar, with small curved horns, folded bat wings, reddish skin, glowing amber eyes and a false polite smile.',
  ),
  tarrasque: bust(
    'A tarrasque: a colossal two-legged reptile as tall as a tower, with a spiked reflective brown shell on its back, two forward-pointing horns, enormous jaws, and tiny broken towers at its feet.',
  ),
  treant: whole(
    'A treant: an ancient living oak tree with a bearded face in its bark, long branch arms, root feet and a crown of green leaves, with kind deep eyes.',
  ),
  troll: bust(
    'A troll: a tall, lanky monster with warty green skin, a very long nose, black stringy hair, sunken dark eyes and long clawed arms, in a scrap of hide.',
  ),
  unicorn: whole(
    'A unicorn: a graceful white horse with a silver-white mane, a single spiral ivory horn and gentle eyes, in a moonlit forest glade.',
  ),
  vampire: bust(
    'A vampire: a pale aristocrat with slicked black hair, red eyes and small fangs, in a black high-collared cloak with a burgundy waistcoat, with bats behind him.',
  ),
  'vampire-spawn': bust(
    'A vampire spawn: a pale hungry young undead with messy hair, red-rimmed eyes, long fangs and claws, in dirty torn commoner clothes, hissing.',
  ),
  wight: bust(
    'A wight: an undead warrior with grey withered skin, white hair and cold glowing white eyes, in ancient blackened armor, holding a longsword.',
  ),
  'will-o-wisp': whole(
    'A will-o-wisp: a floating ball of pale blue-green ghostly light with a faint trail, over a dark misty swamp. No face.',
  ),
  wraith: bust(
    'A wraith: a black hooded figure of smoke and shadow with no face, two burning pale eyes and armored ghostly hands, fading into darkness.',
  ),
  wyvern: whole(
    'A wyvern: a two-legged dragon-like beast with brown-grey scales, large leathery wings instead of arms, sharp teeth and a long tail with a stinger, landing.',
  ),
  xorn: whole(
    'A xorn: a barrel-shaped creature of rough brown stone with three legs, three long clawed arms, three eyes around its body and a large mouth on top of it, chewing on gems.',
  ),
  zombie: bust(
    'A zombie: a slow rotting corpse with grey-green skin, one cloudy eye, a hanging jaw and thin hair, in torn peasant clothes, reaching forward.',
  ),
  'ogre-zombie': bust(
    'An ogre zombie: a huge rotting ogre with grey-green skin, blank white eyes, broken tusks and patches of exposed bone, in torn hides, dragging a club.',
  ),

  // Animals, with their giant kin.
  ape: bust('A silverback gorilla with black fur and a serious look.'),
  'awakened-shrub': whole(
    'A living shrub: a small leafy green bush walking on roots, with two twig arms and two small eyes of light between the leaves.',
  ),
  'awakened-tree': whole(
    'A living tree: a tall leafless tree with thick roots for legs, long branches for arms and a rough face in the bark.',
  ),
  'axe-beak': whole(
    'An axe beak: a tall flightless bird like a prehistoric ostrich with strong legs, grey-brown feathers and a huge heavy beak shaped like an axe blade.',
  ),
  baboon: bust('A baboon with olive-grey fur, a long snout and bared fangs.'),
  badger: whole('A badger with a striped black and white face and grey fur, digging.'),
  bat: whole('A small brown bat flying with wings spread and big ears.'),
  'black-bear': bust('A black bear with a brown muzzle, looking at the viewer.'),
  'blink-dog': whole(
    'A blink dog: a yellow-brown wild dog with large ears and bright clever eyes, half dissolving into blue sparkles of teleporting magic.',
  ),
  'blood-hawk': whole(
    'A blood hawk: a fierce hawk with crimson-tipped feathers, a sharp dark beak and red eyes, diving with open talons.',
  ),
  boar: whole('A wild boar with dark bristly fur and curved tusks, about to charge.'),
  'brown-bear': bust('A large brown grizzly bear, roaring.'),
  camel: bust('A dromedary camel with sandy fur and a bored look, wearing a woven bridle.'),
  cat: whole('A grey tabby cat with green eyes, sitting.'),
  'constrictor-snake': whole('A python with brown and gold patterned scales, coiled on itself.'),
  crab: whole('A small orange-red crab with raised pincers on wet sand.'),
  crocodile: whole('A crocodile with dark olive scales and its jaws half open, on a muddy bank.'),
  'death-dog': whole(
    'A death dog: a black, ugly, starved mastiff with exactly two heads on one body, both snarling with drool and red eyes.',
  ),
  deer: whole('A roe deer with a reddish-brown coat, alert.'),
  'dire-wolf': whole(
    'A dire wolf: a huge, heavy prehistoric wolf with dark grey shaggy fur, scars on its muzzle and amber eyes, snarling.',
  ),
  'draft-horse': whole(
    'A heavy brown draft horse with a white blaze, white feathered feet and a leather work collar.',
  ),
  eagle: bust('A golden eagle with a sharp beak and piercing eyes.'),
  elephant: bust('An African elephant with large ears and long tusks, trunk raised.'),
  elk: bust('A bull elk with wide branching antlers and a dark mane.'),
  'flying-snake': whole(
    'A small bright green snake with a pair of colorful feathered wings, flying.',
  ),
  frog: whole('A small green frog sitting on a wet leaf.'),
  'giant-ape': bust(
    'A gigantic ape with dark brown fur, beating its chest and roaring, taller than the trees behind it.',
  ),
  'giant-badger': whole(
    'A giant badger, as big as a bear, with a striped face, long digging claws and bared teeth.',
  ),
  'giant-bat': whole('A giant bat, black and as big as a horse, wings wide open, screeching.'),
  'giant-boar': whole(
    'A giant boar, as big as an ox, with four huge tusks, a ridge of black bristles and old scars.',
  ),
  'giant-centipede': whole(
    'A giant centipede with a dark red segmented shell, many yellow legs and venomous pincers, curled in an S shape.',
  ),
  'giant-constrictor-snake': whole(
    'A giant constrictor snake, thick as a tree trunk, with dark green scales and black spots, coiled around a broken stone column.',
  ),
  'giant-crab': whole(
    'A giant crab with a thick blue-grey shell covered in barnacles and one oversized pincer.',
  ),
  'giant-crocodile': whole(
    'A giant crocodile, as long as a ship, with mossy dark scales, bursting out of swamp water with its jaws wide open.',
  ),
  'giant-eagle': whole(
    'A giant eagle, noble and intelligent, with golden-brown feathers and wide wings, landing on a cliff.',
  ),
  'giant-elk': whole(
    'A giant elk, majestic, with enormous mossy antlers with small flowers and a glowing calm look.',
  ),
  'giant-fire-beetle': whole(
    'A giant fire beetle: a big black beetle with two glowing orange-red glands above its eyes and one on its belly, lighting the dark.',
  ),
  'giant-frog': whole(
    'A giant frog, as big as a person, dark green with brown spots and a very wide mouth with its long tongue out.',
  ),
  'giant-goat': whole(
    'A giant mountain goat with shaggy cream fur and huge ridged curled horns, on a rock.',
  ),
  'giant-hyena': whole(
    'A giant hyena with spotted dirty fur, a powerful neck and a cruel grin of big teeth.',
  ),
  'giant-lizard': whole(
    'A giant lizard with sandy green scales, a leather riding saddle and a flicking tongue.',
  ),
  'giant-octopus': whole(
    'A giant octopus with mottled red-orange skin and eight long arms with suckers, under water.',
  ),
  'giant-owl': whole(
    'A giant owl with brown and cream feathers, big wise golden eyes and wings half open.',
  ),
  'giant-poisonous-snake': whole(
    'A giant viper with emerald and black zigzag scales, striking with open mouth and long venomous fangs.',
  ),
  'giant-rat': whole(
    'A giant rat, as big as a dog, with matted dark brown fur, red eyes, yellow teeth and a long bare tail.',
  ),
  'giant-scorpion': whole(
    'A giant black scorpion with a shiny shell, big pincers open and its sting raised over its back.',
  ),
  'giant-sea-horse': whole(
    'A giant sea horse with teal and gold ridges, wearing a small coral-colored saddle, under water.',
  ),
  'giant-shark': bust(
    'A gigantic prehistoric shark with a scarred grey hide and huge jaws open, under dark water.',
  ),
  'giant-spider': whole(
    'A giant spider, as big as a horse, with black bristly legs, a dark red pattern on its body, many shining eyes and dripping fangs, on a web.',
  ),
  'giant-toad': whole(
    'A giant toad, as big as a cow, with warty yellow-brown skin, bulging orange eyes and a huge mouth.',
  ),
  'giant-vulture': whole(
    'A giant vulture with ragged black feathers, a bald wrinkled pink head and a hooked beak, wings open.',
  ),
  'giant-wasp': whole(
    'A giant wasp with yellow and black stripes, clear wings and a long sting, flying.',
  ),
  'giant-weasel': whole(
    'A giant weasel, as big as a wolf, with a long body, russet fur, a cream belly and sharp teeth.',
  ),
  'giant-wolf-spider': whole(
    'A giant wolf spider with hairy grey-brown striped legs and two big shiny eyes among smaller ones, hunting on the ground.',
  ),
  goat: bust('A white farm goat with short horns and a beard, chewing.'),
  hawk: bust('A red-tailed hawk with brown feathers, looking to the side.'),
  'hunter-shark': whole('A great white shark swimming toward the viewer, under water.'),
  hyena: whole('A spotted hyena with its head low and teeth showing.'),
  jackal: whole('A black-backed jackal with a slim body, big ears and a watchful look.'),
  'killer-whale': whole('An orca, black and white, leaping out of the sea.'),
  lion: bust('A male lion with a full golden mane.'),
  lizard: whole('A small green and brown lizard on a warm stone.'),
  mammoth: whole('A woolly mammoth with long brown fur and huge curved tusks, in the snow.'),
  mastiff: bust('A fawn mastiff dog with a black muzzle and a studded leather collar.'),
  mule: bust('A brown mule with long ears, carrying a pack with ropes.'),
  octopus: whole('A small orange octopus with curled arms, under water.'),
  owl: whole('A small tawny owl with big dark eyes, on a branch.'),
  panther: bust('A black panther with green eyes, stalking.'),
  'phase-spider': whole(
    'A phase spider: a big spider with a pale blue and violet body, glowing white eyes, and legs fading into misty blue light, half in another world.',
  ),
  'poisonous-snake': whole(
    'A small viper with brown diamond-patterned scales, coiled with its head raised and tongue out.',
  ),
  'polar-bear': bust('A polar bear with thick white fur, in falling snow.'),
  pony: whole('A small stocky pony with a shaggy chestnut coat and a cream mane.'),
  quipper: whole(
    'A small carnivorous fish like a piranha with a silver-blue body, a red belly and sharp teeth, under water.',
  ),
  rat: whole('A brown rat standing on its hind legs, sniffing.'),
  raven: whole('A black raven with glossy blue-black feathers, on a dead branch.'),
  'reef-shark': whole(
    'A slender reef shark with black-tipped fins over a coral reef, under water.',
  ),
  rhinoceros: whole('A rhinoceros with thick grey hide and a long horn, about to charge.'),
  'riding-horse': bust('A bay riding horse with a black mane and a leather bridle.'),
  'saber-toothed-tiger': bust(
    'A saber-toothed tiger with tawny striped fur and two very long curved upper fangs, snarling.',
  ),
  scorpion: whole('A small pale yellow-brown scorpion with its tail raised, on sand.'),
  'sea-horse': whole('A small orange sea horse holding a strand of seaweed, under water.'),
  spider: whole('A small black spider in the middle of its web with dew drops.'),
  'swarm-of-bats': whole(
    'A swarm of many small black bats flying together in a dense cloud, wings everywhere.',
  ),
  'swarm-of-insects': whole(
    'A dense swarm of beetles, wasps and centipedes crawling and flying together in one mass.',
  ),
  'swarm-of-poisonous-snakes': whole(
    'A swarm of many small green and brown vipers tangled together, several heads raised and hissing.',
  ),
  'swarm-of-quippers': whole(
    'A swarm of many small silver-blue piranha-like fish with sharp teeth, rushing forward under water.',
  ),
  'swarm-of-rats': whole(
    'A swarm of many brown and grey rats running over each other, with red shining eyes.',
  ),
  'swarm-of-ravens': whole('A swarm of many black ravens flying together in a dense, noisy flock.'),
  tiger: bust('A Bengal tiger with orange and black stripes, staring at the viewer.'),
  vulture: bust('A vulture with brown feathers, a white ruff and a bald head.'),
  warhorse: bust(
    'A powerful grey warhorse in steel head armor and blue cloth barding, nostrils flared.',
  ),
  weasel: whole('A small brown weasel with a white belly, standing upright.'),
  'winter-wolf': bust(
    'A winter wolf: a huge snow-white wolf with pale blue eyes and frost on its fur, breathing icy mist.',
  ),
  wolf: bust('A grey wolf with thick fur and yellow eyes, head low, watching.'),
  worg: bust(
    'A worg: a big evil wolf-like beast with black-brown fur, a short heavy snout, malicious intelligent red eyes and a cruel grin.',
  ),

  // People.
  acolyte: bust(
    'A young temple acolyte, a woman with brown skin and short curly hair, in simple white and blue robes with a wooden sun amulet, holding a candle.',
  ),
  archmage: bust(
    'An archmage: an old woman with deep brown skin, long silver braids and glowing blue eyes, in midnight-blue robes with silver stars, magic light circling her hand.',
  ),
  assassin: bust(
    'An assassin: a lean person in black leather with a hood and a dark cloth over the mouth and nose, cold grey eyes, two thin daggers.',
  ),
  bandit: bust(
    'A bandit: a rough unshaven man with a scar on his eyebrow, a brown hood and patched leather armor, holding a scimitar.',
  ),
  'bandit-captain': bust(
    'A bandit captain: a confident woman with red hair under a wide feathered hat, an eye patch, a long leather coat, a cutlass and a dagger.',
  ),
  berserker: bust(
    'A berserker: a big wild warrior with blond braids and a thick beard, blue war paint on his face, in bear furs, screaming, with a greataxe.',
  ),
  commoner: bust(
    'A peasant: a middle-aged man with a kind tired face, a straw hat, a simple linen shirt and brown vest, holding a pitchfork.',
  ),
  cultist: bust(
    'A cultist in a dark red hooded robe with the face half in shadow, a strange silver medallion and a curved ritual knife.',
  ),
  'cult-fanatic': bust(
    'A cult fanatic: a bald pale man with wide mad eyes and black symbols painted on his face, in an open-hooded black and purple robe, raising a hand with dark purple fire.',
  ),
  druid: bust(
    'A druid: an old man with a long grey beard with leaves, tanned skin, a deer-antler headdress and green-brown robes, holding a twisted wooden staff.',
  ),
  gladiator: bust(
    'A gladiator: a powerful dark-skinned woman in a bronze helmet with a red crest, bronze breastplate and shoulder guard, holding a spear and a round shield.',
  ),
  guard: bust(
    'A town guard: a man with a moustache in a kettle helmet and chain mail under a blue and white tabard, holding a spear, looking bored.',
  ),
  knight: bust(
    'A knight: a noble woman with short dark hair in shining full plate armor and a red cape, holding a greatsword, her helmet under her arm.',
  ),
  mage: bust(
    'A mage: a middle-aged man with a black pointed beard and olive skin, in dark green robes with golden trim, holding an open spellbook with glowing letters.',
  ),
  noble: bust(
    'A noble: a haughty young man with curled brown hair, in a purple velvet doublet with gold embroidery and a white ruff, one hand on a rapier.',
  ),
  priest: bust(
    'A priest: an elderly man with dark skin and a white beard, in white and gold ceremonial robes, holding a golden holy symbol of the sun that shines.',
  ),
  scout: bust(
    'A scout: a young woman with a brown braid and freckles, in a green hooded cloak and leather armor, holding a longbow.',
  ),
  spy: bust(
    'A spy: an ordinary-looking person with short black hair in a dark grey coat with a raised collar, a sly half smile, holding a sealed letter and a hidden dagger.',
  ),
  thug: bust(
    'A thug: a big bald man with a broken nose, a missing tooth and thick arms, in a sleeveless leather jerkin, holding a mace.',
  ),
  'tribal-warrior': bust(
    'A tribal warrior: a strong young man with bronze skin, long black hair and white clay face paint, in hides and bone beads, holding a stone-tipped spear.',
  ),
  veteran: bust(
    'A veteran soldier: a grizzled woman with short grey hair and an old scar across the cheek, in worn splint armor, holding a longsword over her shoulder.',
  ),

  // The ready campaigns.
  'sister-vesna': bust(
    'A troubled healer priestess: a thin woman of forty with tired green eyes, dark circles and brown hair under a grey veil, in a plain grey habit with a leather vest dusted with flour, holding a wooden staff, pale green light on her face.',
  ),
  'king-grolk': bust(
    'A vain goblin king: a small goblin with yellow-green skin, long ears and a proud sneer, wearing a crown made of bent spoons and a red cape far too big for him, holding a soup ladle like a scepter.',
  ),
  urgat: bust(
    'An orc chief: a huge old orc with grey-green skin, a broken tusk and a grey topknot, in dwarven iron plates and fur, holding a battleaxe, his left hand in a gauntlet carved out of grey stone.',
  ),
  emberwing: bust(
    'A young red dragon with crimson scales, long dark horns swept back and glowing embers in its throat, vain and angry, its left wing crooked and scarred by an old wound, on a heap of gold coins.',
  ),

  // Their people, who have the numbers of a commoner or a cultist and a face of their own.
  bertha: bust(
    'A village innkeeper: a big, cheerful woman of fifty with rosy cheeks, brown hair in a bun and rolled-up sleeves, in a green dress and a white apron, holding several mugs of ale.',
  ),
  bram: bust(
    'A village blacksmith: a strong man of forty with short dark hair, a stubble beard and an old burn scar on his forearm, in a leather apron, thoughtful, holding a hammer.',
  ),
  oswin: bust(
    'A village reeve: a worried thin man of sixty with grey hair and round glasses, in a modest dark blue coat with a chain of office, holding a ledger.',
  ),
  'tobias-cork': bust(
    'A wine merchant: a plump talkative man with a curled moustache and a bruised cheek, in a wine-red coat that is torn and dusty, one finger raised.',
  ),
  fiddler: bust(
    'A village fiddler: a young man with messy red hair and a feathered cap, in a yellow vest, laughing and playing a fiddle.',
  ),
  'farmer-woman': bust(
    'A farmer: a tired woman of thirty with tanned skin, a blue headscarf and a patched brown dress, looking hopeful.',
  ),
  'old-celeste': bust(
    'An old village woman of eighty with white hair, a wrinkled kind face and a grey shawl over her nightgown, eyes half closed, sleepwalking.',
  ),
  'tomas-rudd': bust(
    'An old miller of seventy: a stubborn man with bushy white eyebrows, a white beard and a crooked smile, in a shirt and cap dusted with flour.',
  ),
  'brother-caldwell': bust(
    'A friar: a round-faced man of forty with a tonsure and glassy, sleepy eyes, in a simple brown habit, holding a candle.',
  ),
  sleepwalker: bust(
    'A sleepwalking villager: a man in a long white nightshirt with muddy hands, eyes closed, arms stretched forward.',
  ),
  'awakened-man': bust(
    'A villager in a trance: a broad man in a work shirt and leather apron with wide open empty eyes glowing faintly green, holding a harvest sickle.',
  ),
  'awakened-woman': bust(
    'A villager in a trance: a young woman with a blond braid in a grey dress and flour-dusted apron with wide open empty eyes glowing faintly green, holding a harvest sickle.',
  ),
  magpie: bust(
    'A bandit leader: a lean woman of thirty with light brown skin, short black hair with one white streak, sharp dark eyes and a wary half smile, in a dark leather coat with a faded red scarf around the neck, holding a rapier.',
  ),
  'keeper-benedicta': bust(
    'An old keeper of a mountain watchtower, with foggy mountains and no sea behind her: a sturdy woman of seventy with dark skin, white hair in a bun, soot on one cheek and lively eyes, in a thick patched grey wool coat, holding an unlit lantern.',
  ),
  'jarl-skadrun': bust(
    'A frost giant jarl: a colossal old giant man with pale blue skin, a long white beard hung with icicles, calm cold eyes and a circlet of old iron, plates of clear ice grown over his shoulders and chest like armor above grey bear furs, a huge iron axe over his shoulder, a snowy hall of ice behind him.',
  ),
  'innkeeper-olga': bust(
    'An innkeeper in a snowed-in village: a tall, bony woman of sixty with a long dry face, grey hair in a tight knot and two front teeth missing in a small wry smile, a crown of folded paper flowers on her head, in a thick brown wool coat with an apron over it, holding a copper ladle.',
  ),
  'grandmother-signe': bust(
    'A very old drum keeper: a tiny woman of eighty-eight with a deeply wrinkled brown face, fierce bright eyes and two thin white braids, in a red wool shawl with embroidered leaves, holding up a wooden drumstick as if about to scold somebody.',
  ),
  'casimir-cord': bust(
    'A firewood merchant: a well-fed man of fifty with pink cheeks, a neat brown beard and a warm, too friendly smile, in an expensive coat with a thick fur collar, a ledger under one arm, stacks of split logs behind him.',
  ),
  'two-finger-marta': bust(
    'A bandit chief of a frozen lake: a broad, weathered woman of fifty with wind-burned skin, cropped grey hair under a sealskin cap and tired, shrewd eyes, in a patched bargeman coat, one hand in a glove with only two fingers resting on the hilt of a saber.',
  ),
  'hunter-ivo': bust(
    'A mountain hunter held captive for months: a thin man of thirty-five with brown skin, a shaggy black beard with frost in it and lively eyes that still joke, in a worn deerskin coat with a blanket around his shoulders, blue ice behind him.',
  ),
  'founder-hilda': bust(
    'The ghost of a master smith: a translucent, softly glowing broad woman of sixty with big strong hands, rolled-up sleeves, a leather apron and short curly hair, looking stern and amused, warm golden forge light shining through her.',
  ),
  'king-ozmereth': bust(
    'A dead king who is almost alive again: a tall, gaunt man of great dignity, half dry parchment-colored skin and linen wrappings, half smooth new skin, with a narrow golden crown shaped like sun rays, plates of old gold over his shoulders and chest, a thin braided grey beard and calm, thirsty, pale gold eyes, holding a wide golden cup of dark water and, in the other hand, a golden sickle, in a dark cave with faint teal light. No blood.',
  ),
  'thirsty-cupbearer': bust(
    'An undead royal servant: a tall, very upright figure completely wrapped in clean linen bandages with gilded edges, two dim teal lights for eyes, a broad collar of blue enamel and a short white servant apron, bowing slightly and holding a tall silver pitcher against its chest, fine grey dust trickling from the spout. No blood.',
  ),
  'gaspar-halfcup': bust(
    'A desert innkeeper: a round, cheerful man of fifty-five with olive-brown skin, a short grey beard, a small embroidered round cap and tired friendly eyes, a tiny brass measuring cup on a chain around his neck, in a striped apron over a loose cream shirt with rolled sleeves, carefully pouring water into a cup and stopping halfway.',
  ),
  'talia-rope': bust(
    'The warden of the town wells: a wiry woman of thirty-eight with deep tan skin, black hair tied in a rough knot with a strip of blue cloth, shadows of sleeplessness under sharp brown eyes, a thick coil of rope over one shoulder and an oil lamp in her hand, in a sleeveless brown leather vest over a faded blue linen shirt, clay on her forearms.',
  ),
  'cosmo-tun': bust(
    'A rich water merchant sick with guilt: a large, soft man of sixty with light brown skin, a carefully oiled and curled dark moustache, a double chin, beads of sweat on his forehead and worried wet eyes, in an elegant plum and gold silk robe and a small round velvet hat, hands clasped together, a gold ring shaped like a little barrel.',
  ),
  'joss-thimble': bust(
    'A tomb robber who can never drink enough: a very thin man of thirty with sunburnt skin, hollow cheeks, cracked lips, messy straw-colored hair and frightened grey eyes, wrapped in a ragged sand-colored cloak, holding an empty clay cup with both hands, a row of empty cups in front of him, dim lamplight.',
  ),
  'rhea-two-moons': bust(
    'A bandit captain of a desert canyon: a proud, weathered woman of fifty with dark bronze skin, long black braids streaked with grey, two small crescent moons tattooed under her left eye and a dry half smile, in a rust-red scarf and a studded leather coat with rope and climbing hooks at the shoulder, a curved sword resting against her arm, red rock behind her.',
  ),
  'farthing-ghost': bust(
    'The ghost of a polite old shopkeeper: a small translucent old man of pale blue-green light with a bald head, bushy eyebrows, tiny spectacles and a delighted, moved smile, in an old-fashioned buttoned vest and a neat shop apron, holding an open account book and a quill, the shelf of jars behind him visible through his body.',
  ),
  'captain-blacktide': bust(
    'An undead pirate captain: a tall, gaunt man with grey-green skin like wet stone and a long dark beard full of seaweed, pale glowing sea-green eyes and a polite, tired smile, in a once magnificent long black coat with tarnished gold buttons, sea water streaming without end from its sleeves, a cutlass at his side, a dark hole in the chest of the coat, green fog behind him.',
  ),
  'sahuagin-tidecaller': bust(
    'A sahuagin priest: a tall humanoid fish creature with dark green and teal scales, a crown of long spiny fins, big black eyes and a mouth full of needle teeth, wearing a breastplate of red coral and strings of pierced coins, holding a trident made of bone, arms open in prayer, dark green water around him.',
  ),
  'hester-hale': bust(
    "The ghost of a harpooner: a strong, broad-shouldered woman of fifty-five with short grey hair and a stern, kind, weathered face, translucent and faintly glowing pale blue-white, in a heavy sailor's jersey with rolled-up sleeves and an oilskin apron, a rope tied around her wrist and her fist closed on it, white coral behind her.",
  ),
  'red-nan': bust(
    'A living pirate captain: a small, wiry woman of forty-five with light brown skin, laughing dark eyes, a gold tooth and a thick black plait, under an enormous red hat with a long feather, in a red coat over a white shirt, two daggers in her belt and one hand on the hilt of a scimitar.',
  ),
  'silas-finch': bust(
    "A dishonest shopkeeper: a slim, neat man of forty with pale skin, thinning sandy hair combed flat and a helpful smile that does not reach his eyes, in a moss-green waistcoat with a measuring tape around his neck and a pencil behind his ear, splendid shiny new boots, holding a ship's lantern with green glass.",
  ),
  'dot-brine': bust(
    'The landlady of a harbour inn: a stout, strong woman of sixty with ruddy skin, white curls under a blue kerchief and a loud, fearless face, in a striped apron over a wool dress, one wooden leg, brandishing a soup ladle.',
  ),
  'ottilie-marsh': bust(
    "An old ship's captain: a tall, bony woman of sixty with black skin, cropped grey hair and squinting, amused eyes, in a patched brown sea coat with one missing button and a knitted cap, a string of onions over her shoulder, arms crossed.",
  ),
  'old-wick': bust(
    'A castaway: a very thin old man of seventy with deeply tanned, leathery skin, a long white beard with a small shell knotted in it and gentle, astonished blue eyes, in a tunic and trousers sewn from old sailcloth and a hat of palm leaves, holding a small knife worn thin, a tropical lagoon behind him.',
  ),
  'briar-root':
    'A living bramble root as thick as a tree trunk, bursting out of the forest floor and rearing up like a snake: twisted dark wood, long thorns, a few small dark green leaves, clods of earth falling from it, no face and no eyes. The whole body is visible.',
  'mother-briar': bust(
    'A forest hag who keeps a tidy house: a tall old woman with grey-green skin, a long crooked nose, bright amber eyes and a warm, unsettling smile, white hair in a neat bun held by thorny twigs, patches of bark on her cheeks and hands, long root-like fingers holding a wooden ladle, in a dark purple dress and a spotless white apron.',
  ),
  'odile-crumb': bust(
    'A village innkeeper: a round, unhurried woman of sixty with rosy light skin, grey curls under a mustard headscarf and kind brown eyes, a ball of red wool and knitting needles in her hands, in a brown dress and a green knitted shawl.',
  ),
  'garrick-thole': bust(
    'A master woodcutter eaten by guilt: a huge, broad-shouldered man of fifty with weathered light skin, a thick dark beard going grey, deep shadows under tired blue eyes, in a worn leather vest over a red checked wool shirt, his big hands folded over the handle of an axe.',
  ),
  'lark-thole': bust(
    'A stubborn village woman of twenty with freckled light skin, dark brown hair in a loose braid and determined grey eyes, looking sideways as if listening to something far away, in a green wool coat with a red scarf, a small travel bag over her shoulder.',
  ),
  'young-ned': bust(
    'An old man with the look of a mischievous youth: seventy years old, thin, with light wrinkled skin, wild white hair, big ears, lively green eyes and a surprised grin, in a shirt far too wide for him, a patched blanket around his shoulders.',
  ),
  'faelin-the-sentry': bust(
    'An elven sentry who never left his post: a very upright man of ageless adult looks with pale brown skin, long pointed ears, long black hair tied back and polite dark eyes, in an old-fashioned dark green uniform coat with silver leaf buttons and a grey cloak, a carved antler horn hanging from a strap across his chest.',
  ),
  'lady-silvaine': bust(
    'The ghost of an elven lady: a translucent, regal woman of pale blue-green light with long pointed ears, a crown of silver leaves, long hair floating as if under water and sad, gentle eyes, in a high-necked ball gown whose wide sleeves turn into falling water.',
  ),
  'innkeeper-philippa': bust(
    'An innkeeper: a plump, rosy woman of about forty-five with light freckled skin and a thick blond braid over one shoulder, a warm, capable, slightly teasing smile, in a moss-green dress with rolled-up sleeves and a white apron with a small goose embroidered on it, a dishcloth over her shoulder, a tavern fire softly glowing behind her.',
  ),
  'lamplighter-crispin': bust(
    "A lamplighter: a thin, stooped man of sixty with tan skin, a long kind face, bushy grey eyebrows, a drooping grey moustache and a soft flat cap, tired gentle eyes, in a long worn brown coat with three loose threads where buttons are missing, a long brass lamplighter's pole with a small flame over his shoulder, a foggy street at night behind him.",
  ),
  'sergeant-pike': bust(
    'A city guard sergeant: a huge square-shouldered man of about fifty with dark brown skin, a shaved head, a big neat black and grey moustache and a very serious, dutiful face, in a chain shirt under a blue city tabard with a small white bridge on it, a round shield on his arm.',
  ),
  'pickpocket-juniper': bust(
    'A pickpocket: a quick, wiry young woman of about twenty-two with olive skin, a pointed chin, freckles, messy short black hair under a crooked cap and a cheeky sideways grin, in a patched plum-coloured jacket with far too many pockets, a silk scarf that is clearly not hers, tossing a coin.',
  ),
  'sister-clemence': bust(
    'An old priestess on night duty: a small lively woman of sixty with light brown skin, many laugh lines, round spectacles and curly white hair escaping from a cream hood, bright curious eyes and an open mouth as if she were talking, in simple cream and yellow robes, holding a lit candle.',
  ),
  'rag-queen': bust(
    'The queen of an underground market: a very large, majestic woman of seventy with brown skin and long grey locks, heavy-lidded clever eyes and a small knowing smile, wearing many colourful patched shawls and coats one over the other, a brass curtain ring as a crown, a needle and a half-darned sock in her hands, warm lantern light around her.',
  ),
  'machinist-isolde': bust(
    'The machinist of a theater: a slim woman of forty-five with fair skin and dark red hair pinned up untidily with a small paintbrush, dark circles under tired green eyes, a little plug of wax in her ear, in a brown leather apron over a dark teal dress with rolled-up sleeves, oil on her nose, a coil of rope over her shoulder and a wooden crank in her hand, behind her in soft focus a big painted wooden crescent moon hanging on ropes and pulleys.',
  ),
  'brass-conductor': bust(
    'A mechanical orchestra conductor: an automaton of polished brass in a tailcoat of black lacquer with a white bow tie, instead of a face a smooth oval brass plate on which only a curly black mustache is painted, no eyes, no mouth, a thin white baton raised in one jointed brass hand, very proud and dramatic, warm footlights and a dark red theater curtain behind him. Elegant and a little funny.',
  ),
  'musician-cordelia': bust(
    'The gentle ghost of a musician: a woman of about thirty with a perfectly straight back, translucent and faintly glowing silver-grey, her hair in an elegant old-fashioned updo, downcast patient eyes, in an old grey ball gown with lace at the wrists, her hands raised over the keys of a harpsichord, dim candlelight behind her.',
  ),
  'bone-footman': bust(
    'An elegant skeleton footman: a clean friendly-looking skull under a white powdered wig with a purple ribbon, in a well-brushed purple livery coat with a white cravat and white gloves, holding a folded list, standing very politely, night fog behind him. Eerie and a little funny, not gory.',
  ),
  'madame-goose': bust(
    'A proud white goose: a big, spotless white goose with an orange beak, a very long stretched neck and a severe, judging look in her small dark eye, one wing slightly raised, wearing a thin blue ribbon around her neck, a warm inn kitchen softly blurred behind her.',
  ),
  'empty-coachman': bust(
    "An empty coachman's coat standing as if somebody invisible wore it: a long heavy black coachman's coat with a high stiff collar and nothing but darkness inside the collar, a tall wide-brimmed black hat floating above it, empty white gloves holding a long whip, faint violet mist drifting out of the collar, foggy night behind. No face and no head at all.",
  ),
  'secretary-hush': bust(
    'A city secretary: a thin, stooped, very neat man of sixty-one with pale skin, thin grey hair combed flat, a narrow face, small round glasses and a dry, joyless, polite smile, in a spotless dark grey coat with a high white collar, one fingertip stained with violet ink, a leather folder under his arm and a quill behind his ear.',
  ),
  'lord-gloam': bust(
    'A melancholy vampire host: a slender, elegant man who looks neither young nor old, with very pale skin, wavy dark brown hair combed back, large sad grey eyes and a small closed-mouth smile, in an old-fashioned black evening coat with a high collar, a silver-grey cravat and a white rose of silk in the buttonhole, one gloved hand politely held out as an invitation to dance, soft candlelight and tall dark mirrors behind him. Courteous and lonely, not monstrous, no blood.',
  ),
};
