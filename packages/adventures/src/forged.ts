import { forge, type Item, type Language } from '@app/dnd5e';
import { SRD_LIBRARY } from '@app/dnd5e/compendium';

/** A magic item of the SRD made out of an ordinary one, in its weakest form, with a name of its own. */
export function forged(language: Language, magicId: string, baseId: string, name: string): Item {
  const find = (id: string) => SRD_LIBRARY[language].items.find((item) => item.id === id);
  const [magic, base] = [find(magicId), find(baseId)];
  if (!magic?.choices || !base) throw new Error(`Cannot make ${magicId} out of ${baseId}`);
  return { ...forge(magic, magic.choices, base, magic.choices.bonuses[0]), name };
}
