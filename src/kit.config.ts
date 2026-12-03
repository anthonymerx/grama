import type { KitConfig } from "./kit/settings";

/** What Grāma registers with the workshop kit's settings. */
export const kitConfig: KitConfig = {
  workshop: "grama",
  reading: [
    { id: "original", label: "Sanskrit (Devanāgarī)", sample: "ग्राम", lang: "sa" },
    { id: "transliteration", label: "Transliteration (IAST)", sample: "grāma", lang: "sa-Latn" },
    { id: "translation", label: "English", sample: "a group of notes" },
  ],
};
