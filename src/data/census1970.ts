// 1970 Census, by mother tongue, compiled by Rudy B. Rodil (Appendix A of Two Hills of the Same Land, 2011 ed.).
// `provinces` = today's provinces (ids from PROVINCE_PATHS) that lay inside the 1970 province.
export interface Census1970Row { name: string; total: number; muslim: number; lumad: number; provinces: string[] }

export const CENSUS_1970: Census1970Row[] = [
  { name: 'Agusan del Norte', total: 278053, muslim: 1350, lumad: 1998, provinces: ['agusan-del-norte'] },
  { name: 'Agusan del Sur', total: 174682, muslim: 1036, lumad: 29531, provinces: ['agusan-del-sur'] },
  { name: 'Bukidnon', total: 414762, muslim: 4155, lumad: 73359, provinces: ['bukidnon'] },
  { name: 'Cotabato', total: 1136007, muslim: 438134, lumad: 62326, provinces: ['cotabato', 'sultan-kudarat', 'maguindanao-del-norte', 'maguindanao-del-sur', 'special-geographic-area'] },
  { name: 'South Cotabato', total: 466110, muslim: 28349, lumad: 43908, provinces: ['south-cotabato', 'sarangani'] },
  { name: 'Davao del Norte', total: 442543, muslim: 10223, lumad: 17390, provinces: ['davao-del-norte', 'davao-de-oro'] },
  { name: 'Davao Oriental', total: 247991, muslim: 1818, lumad: 11503, provinces: ['davao-oriental'] },
  { name: 'Davao del Sur', total: 785398, muslim: 9027, lumad: 92666, provinces: ['davao-del-sur', 'davao-occidental'] },
  { name: 'Lanao del Norte', total: 349942, muslim: 83921, lumad: 999, provinces: ['lanao-del-norte'] },
  { name: 'Lanao del Sur', total: 455508, muslim: 404359, lumad: 89, provinces: ['lanao-del-sur'] },
  { name: 'Misamis Occidental', total: 326855, muslim: 485, lumad: 2828, provinces: ['misamis-occidental'] },
  { name: 'Misamis Oriental', total: 482756, muslim: 656, lumad: 2601, provinces: ['misamis-oriental'] },
  { name: 'Sulu', total: 425617, muslim: 412591, lumad: 1573, provinces: ['sulu', 'tawi-tawi'] },
  { name: 'Surigao del Norte', total: 238714, muslim: 430, lumad: 386, provinces: ['surigao-del-norte', 'dinagat-islands'] },
  { name: 'Surigao del Sur', total: 258680, muslim: 1701, lumad: 2204, provinces: ['surigao-del-sur'] },
  { name: 'Zamboanga del Norte', total: 411381, muslim: 22098, lumad: 43684, provinces: ['zamboanga-del-norte'] },
  { name: 'Zamboanga del Sur', total: 1029479, muslim: 178146, lumad: 47103, provinces: ['zamboanga-del-sur', 'zamboanga-sibugay', 'basilan', 'city-of-isabela'] },
  { name: 'Palawan', total: 236635, muslim: 32328, lumad: 9353, provinces: ['palawan'] },
];

/** Majority-population towns in undivided Cotabato (Rodil, Overview of the Story of Mindanao-Sulu, draft 2). */
export const COTABATO_TOWNS = [
  { year: 1918, moro: 20, lumad: 5, settler: 0 },
  { year: 1939, moro: 20, lumad: 9, settler: 3 },
  { year: 1970, moro: 10, lumad: 0, settler: 38 },
] as const;
