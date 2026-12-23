// Deterministic generator for the Santal 33 beginner perfume recipe.
// No randomness, no Date, no network: the same string every run.
export function generateEntry() {
  return "Ingredients (100 g batch): Ethanol 70 g, Sandalwood oil 6 g, Cedarwood oil 9 g, Cardamom oil 3 g, Iris absolute 3 g, Violet leaf absolute 3 g, Ambroxan 2 g, Leather accord 2 g, Papyrus oil 2 g.\n\nMix the oils, then add ethanol; stir until uniform, pour into a dark amber bottle and seal tightly.\n\nMacerate for 2 weeks in a cool dark place, shaking the bottle once daily.\n\nCure for an additional 2 weeks before first use.\n\nPatch-test on inner forearm, wait 24 h; if any irritation occurs, discard the perfume.";
}
