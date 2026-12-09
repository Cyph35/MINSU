// Rodil's 2000-census maps of Lumad groups (cited 'rodil-census'), one page image per group.
export const LUMAD_GROUPS = [
  ['teduray', 'Teduray'], ['subanen', 'Subanen'], ['higaunon', 'Higaunon'], ['bukidnon', 'Bukidnon'], ['mandaya', 'Mandaya'],
  ['mansaka', 'Mansaka'], ['bagobo', 'Bagobo'], ['matigsalug', 'Matigsalug'], ['tboli', 'T’boli'], ['blaan', 'B’laan'],
  ['manobo', 'Manobo'], ['dibabawon', 'Dibabawon'], ['banwaon', 'Banwaon'], ['umayamnon', 'Umayamnon'],
  ['isamal-kanlaw', 'Isamal Kanlaw'], ['mamanwa', 'Mamanwa'], ['tagakaolo', 'Tagakaolo'], ['talaandig', 'Talaandig'], ['tigwahon', 'Tigwahon'],
].map(([id, label]) => ({ id, label }));

// Historical maps from the MSU–GenSan "Kasaysayan ng Minda-Sulu" slides (cited 'msu-gensan'), one slide image each.
export const HISTORY_MAPS = [
  { id: '1890', label: 'Mindanao, 1890', note: 'Blumentritt’s 1890 ethnographic map as shown in the slides, with the Spanish-era labels “Infieles,” “Moros” and “Cristianos.” It is a colonial-era view of who lived where, not a modern boundary map.' },
  { id: '1903', label: 'Moro Province, 1903–1913', note: 'The Moro Province (shown in red) and the Special provinces of Agusan, with regular provinces Misamis and Surigao, as drawn on the slide.' },
  { id: '1976', label: '13 provinces, Tripoli 1976', note: 'The 13 provinces named as the territory of autonomy in the December 1976 GRP–MNLF Tripoli Agreement, as drawn on the slide.' },
  { id: '2001', label: 'ARMM, 2001', note: 'The area of the Autonomous Region in Muslim Mindanao after the August 14, 2001 plebiscite, as drawn on the slide.' },
];
