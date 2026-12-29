/**
 * What the heroes look like: portraits suggested for characters of players, with every
 * race and class of the SRD among them. In English, as in `descriptions.ts`.
 */
export const HEROES: Readonly<Record<string, string>> = {
  // Those of the ready campaigns, who look as their sheets say.
  'human-fighter':
    'A human fighter: a tall, broad-shouldered woman in her thirties with dark brown skin and black hair in short braids tied back, a thin scar across her chin, calm eyes and a half smile, in chain mail with a dusty blue cloak, a sword hilt over her shoulder. Seen from the chest up.',
  'dwarf-cleric':
    'A dwarf cleric: a stout old dwarf man with a ruddy face, a broad nose, kind wrinkled eyes and a ginger beard going grey, braided and tucked into his belt, in chain mail over a flour-stained apron, a holy symbol on a chain around his neck. Seen from the chest up.',
  'halfling-rogue':
    'A halfling rogue: a small, quick adult woman of about thirty-five with freckles, curly copper hair, a singed eyebrow, laugh lines, bright green eyes and a mischievous grin, in leather armor and a dark hooded cape full of pockets, soot on her fingers, holding a lock pick. Seen from the chest up.',
  'elf-wizard':
    'An elf wizard: a slim elf man with light brown skin, long pointed ears, straight silver hair down to his shoulders and violet eyes behind small round glasses, in a plum robe with embroidered cuffs, ink stains on his fingers, holding an open spellbook. Seen from the chest up.',
  'human-barbarian':
    'A human barbarian: a stocky woman of forty with wind-burned pale skin, a crooked nose and short grey-blond hair shaved on one side, laughing with her mouth open, in a sleeveless sealskin coat that leaves her strong arms bare, a big ice-chipped greataxe over her shoulder. Seen from the chest up.',
  'halfling-cleric':
    'A halfling cleric: a small, lean man of sixty-five with brown skin, a neat white moustache, round ears that stick out from under a grey felt cap and patient kind eyes, in scale mail under a traveling coat, a leather mail bag strapped across his chest with a small shining brass lantern sewn to it. Seen from the chest up.',
  'dwarf-ranger':
    'A dwarf ranger: a compact dwarf woman with tawny skin, high cheekbones, dark narrow eyes and one black braid as thick as a rope, snow goggles carved out of bone pushed up on her forehead, no beard, in scale mail under a white fur hood, a longbow on her back. Seen from the chest up.',
  'tiefling-sorcerer':
    'A tiefling sorcerer: a thin man of twenty-five with copper-orange skin, small golden scales along his cheekbones, short straight dark horns and golden eyes, looking miserable about the cold, wrapped in three different knitted scarves over a cook jacket, a small warm flame cupped in his hands. Seen from the chest up.',
  'dragonborn-fighter':
    'A dragonborn fighter: a broad humanoid woman of nearly fifty with the head of a brass dragon, dull brass scales gone pale on the snout and knuckles, short blunt horns and calm amber eyes, no hair and no wings, a faded green scarf around her neck, in chain mail with the sleeves rolled up over strong arms, dried clay on her claws, a plain greatsword over her shoulder. Seen from the chest up.',
  'human-cleric':
    'A human cleric: a tall, thin man of forty-five with sunburnt light skin, a shaved head, thick eyebrows and a huge black moustache turning grey, smiling like someone about to give good news, in chain mail under a sand-colored cloak, a pewter raindrop pendant on a cord, a simple round shield on his back. Seen from the chest up.',
  'gnome-rogue':
    'A gnome rogue: a small middle-aged man with dark brown skin, a round nose, a cloud of curly white hair and tidy white sideburns, a brass monocle on one eye, looking as if he has just had an idea, in a brown leather vest with far too many pockets over a green shirt, holding up a small brass padlock and a lock pick. Seen from the chest up.',
  'half-elf-wizard':
    'A half-elf wizard: a woman of about sixty with deep brown skin, slightly pointed ears, a narrow face with high cheekbones, one raised eyebrow and long grey locs tied up with a blue ribbon, in a dark blue robe with small stars sewn on by hand, a little unevenly, holding a brass astrolabe. Seen from the chest up.',
  'half-orc-fighter':
    "A half-orc fighter: a thickset woman of fifty with olive-green skin, two short tusks, one of them capped with brass, and black hair with a wide grey streak tied back with tarred cord, a steady, motherly, no-nonsense look, in chain mail with the sleeves pushed up over rope-scarred forearms, a bosun's whistle around her neck, a trident over her shoulder. Seen from the chest up.",
  'gnome-cleric':
    'A gnome cleric: a small man of about thirty with dark brown skin, a round friendly face, tight black curls, a short well-kept beard, big ears and a gap between his front teeth, looking slightly seasick, in scale armor under a yellow oilskin coat, a tiny brass lighthouse on a chain around his neck. Seen from the chest up.',
  'half-elf-monk':
    "A half-elf monk: a lean, sun-browned man in his mid-forties with slightly pointed ears, salt-bleached hair down to his jaw and pale grey half-closed eyes, a calm, dry expression, in a sleeveless undyed canvas shirt with a long blue sash, a pearl diver's net bag over his shoulder, his scarred hands wrapped in cord. Seen from the chest up.",
  'dragonborn-sorcerer':
    'A dragonborn sorcerer: a tall woman in her thirties with the head of a blue dragon, deep blue scales turning violet at the throat, a single short horn on her nose and golden eyes, no hair and no wings, a proud, theatrical look, in a long storm-grey coat with far too many polished silver buttons, small sparks of lightning around her raised claws. Seen from the chest up.',
  'half-orc-paladin':
    'A half-orc paladin: a broad, calm woman of forty-five with olive-green skin, small tusks, a once-broken nose and black hair streaked with grey in one thick braid over her shoulder, warm brown eyes, in spotless chain mail with a plain sea-blue tabard, a round shield on her back and a small silver holy emblem on a chain. Seen from the chest up.',
  'elf-druid':
    'An elf druid: a tall old woman with deep brown skin, fine wrinkles, long pointed ears, very short white hair and pale green eyes, serene and patient, in a cloak made of layered leaf-shaped pieces of green and rust cloth, mended in places, a wooden staff with a sprig of mistletoe in her hand. Seen from the chest up.',
  'halfling-ranger':
    "A halfling ranger: a small, wiry man of fifty with tanned, weathered skin, a short grey-blond beard, crow's feet around squinting blue eyes, in a green felt hat with a pheasant feather and a brown leather coat, a short bow over his shoulder and a rolled-up map under his arm. Seen from the chest up.",
  'tiefling-bard':
    "A tiefling bard: a stout, cheerful man of fifty-five with dusky rose skin, curling ram's horns, one of them chipped, a silver moustache waxed to points, silver hair combed back and laughing black eyes, in a mustard-yellow coat with too many brass buttons and a white neckerchief, holding a viol and its bow. Seen from the chest up.",
  'human-rogue':
    'A human rogue: a slender woman of about forty with deep brown skin, short silver-streaked black hair and a gold tooth, sharp, amused eyes, in a dark red coat with a high collar and thin leather gloves, a big ring of old keys in her hand. Seen from the chest up.',
  'dwarf-paladin':
    'A dwarf paladin: a broad man of about sixty with weathered light skin, a bald head and a magnificent white beard in three braids tied with small bronze bells, thick eyebrows and kind grey eyes, in brightly polished chain mail under a dark blue mantle, a warhammer over his shoulder. Seen from the chest up.',
  'elf-bard':
    'An elf bard: a tall, lanky man with golden-brown skin, long pointed ears, wavy auburn hair tied back with a green ribbon and a thin moustache he is proud of, a dreamy, charming smile, in a mustard-yellow waistcoat with mismatched buttons over a white shirt, the neck of a viol over his shoulder and a bow in his hand. Seen from the chest up.',
  'tiefling-wizard':
    "A tiefling wizard: a stout woman of about fifty with wine-red skin, short curled horns and thick black hair in a bun held by two ink pens, amber eyes, round cheeks and a strict teacher's raised eyebrow, in a severe grey dress with a lace collar and violet ink on her cuffs, an open book in one hand, a small spark of magic over the other. Seen from the chest up.",

  // Only suggestions.
  'half-orc-barbarian':
    'A half-orc barbarian: a big, weathered man of forty with grey-green skin, small tusks, a black topknot and a broken nose, a calm and friendly look, in thick furs and leather over a wool tunic, a string of carved bone beads around his neck. Seen from the chest up.',
  'half-elf-bard':
    'A half-elf bard: a charming woman of thirty with olive skin, slightly pointed ears, wavy chestnut hair and hazel eyes, a confident smile, in a teal velvet doublet with silver buttons and a feathered hat, holding a lute. Seen from the chest up.',
  'gnome-druid':
    'A gnome druid: a tiny old man with a big nose, a wild white beard with leaves and small flowers in it, twinkling brown eyes and round red cheeks, in a mossy green cloak, a little owl on his shoulder. Seen from the chest up.',
  'human-monk':
    'A human monk: a serene man of thirty-five with light golden skin, a shaved head, dark almond-shaped eyes and a short goatee, in a simple saffron and brown robe, wooden prayer beads around his neck, hands together in greeting. Seen from the chest up.',
  'dragonborn-paladin':
    'A dragonborn paladin: a proud humanoid with the head of a bronze dragon, bronze scales, short swept-back horns and kind amber eyes, no hair and no wings, in polished steel plate armor with a white and gold tabard bearing a rising sun. Seen from the chest up.',
  'elf-ranger':
    'An elf ranger: a watchful woman of ageless adult looks with tanned skin, long pointed ears, auburn hair in a long braid and grey eyes, a streak of green face paint on her cheeks, in a brown leather jerkin and a green hooded cloak, a quiver on her back. Seen from the chest up.',
  'tiefling-warlock':
    'A tiefling warlock: an elegant adult woman with deep red skin, curved black horns, long black hair and glowing golden eyes, a sly half smile, in a high-collared black and purple coat, a small violet flame floating above her open hand. Seen from the chest up.',
  'human-sorcerer':
    'A human sorcerer: a man of twenty-eight with brown skin, tousled black hair with one white lock, a short beard and bright eyes, sparks of blue lightning running over his raised fingers, in an open travel coat over an embroidered dark blue shirt. Seen from the chest up.',
  'dwarf-fighter':
    'A dwarf fighter: a sturdy woman of forty-five with fair freckled skin, blond hair in two thick braids with iron rings, a scar on one eyebrow and a bold grin, in heavy plate armor with geometric dwarven patterns, a battered round shield on her back. Seen from the chest up.',
  'gnome-wizard':
    'A gnome wizard: a tiny adult woman of fifty with light skin, a wild cloud of grey-pink hair, big magnifying goggles pushed up on her forehead and curious blue eyes, in an ink-stained blue robe full of pockets, a glowing quill behind her ear. Seen from the chest up.',
  'human-paladin':
    'A human paladin: a dignified man of sixty with black skin, a short white beard and close-cropped white hair, steady warm eyes, in silver plate armor with a deep blue cape fastened by a lion brooch. Seen from the chest up.',
  'tiefling-rogue':
    'A tiefling rogue: a lean adult man with slate-blue skin, short ram-like horns, silver earrings, swept-back dark hair and yellow eyes, one eyebrow raised, in a black leather coat with a high collar and a grey scarf, flipping a gold coin. Seen from the chest up.',
};
