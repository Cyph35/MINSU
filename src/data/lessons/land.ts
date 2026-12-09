// Lesson content. Facts are from Rodil (as "Rad D. Silva"), Two Hills of the Same Land (cited 'silva');
// slides that carry an argument say so on the slide.
export type Slide =
  | { kind: 'title'; title: string; subtitle: string; goals: string[] }
  | { kind: 'points'; title: string; points: string[]; cite: string[]; image?: { src: string; alt: string; credit: string } }
  | { kind: 'timeline'; title: string; rows: { when: string; what: string }[]; cite: string[] }
  | { kind: 'map'; title: string; caption: string; cite: string[] }
  | { kind: 'chart'; title: string; caption: string; cite: string[] }
  | { kind: 'quotes'; title: string; quotes: { text: string; who: string }[]; cite: string[] }
  | { kind: 'discuss'; title: string; questions: string[] };

export const LAND_LESSON = {
  title: 'Land and Resettlement in Mindanao',
  slides: [
    { kind: 'title', title: 'Land and Resettlement in Mindanao', subtitle: 'How land laws and settlement programs changed who held land in Mindanao, 1913–1970s',
      goals: ['Contrast communal land ownership with the Torrens title system', 'Trace the main settlement laws and agencies', 'Read the 1970 population data and the Cotabato chart', 'Explain how historians argue about the causes'] },
    { kind: 'points', title: 'Two ways of owning land', cite: ['silva', 'abaya'], points: [
      'Native communities practiced communal ownership: a clan or community held a defined territory, and families farmed parcels they could pass down as pusaka (inherited property).',
      'Selling or giving land, even to fellow clansmen, followed accepted procedures, above all the chieftain’s approval.',
      'The government’s system treats land as public domain unless titled. The Americans introduced the Torrens system: titles go to individuals or corporations, never to families.',
      'Under homesteading, a qualified citizen had to live on the land for five years and show it was developed before applying for a Torrens title (Abaya-Ulindang).',
      'Rodil’s point: under that system, native occupants could become “virtual squatters” on traditional land.'], },
    { kind: 'timeline', title: 'Settlement laws, 1913–1939', cite: ['silva'], rows: [
      { when: '1895', what: 'Spanish Governor Blanco proposes settling the region with Christian settlers (cited by Rodil from S. K. Tan).' },
      { when: '1913', what: 'Act 2254 creates agricultural colonies in the Cotabato Valley. At Colony No. 2 (Pikit), Christian settlers got 16 hectares each and Maguindanaons 8.' },
      { when: '1919', what: 'Public Land Act (Act 2874): Christians may apply for up to 24 hectares, “non-Christians” up to 10.' },
      { when: '1935', what: 'Quirino-Recto Colonization Act (Act 4197): the organic charter of organized land settlement, with preference for Mindanao.' },
      { when: '1939', what: 'Commonwealth Act 441 creates the National Land Settlement Administration (NLSA). Gen. Paulino Santos leads the first settlers to Koronadal.' }] },
    { kind: 'timeline', title: 'Settlement agencies after the war', cite: ['silva', 'abaya'], rows: [
      { when: '1949', what: 'Rice and Corn Production Administration (RCPA).' },
      { when: '1950', what: 'NLSA and RCPA abolished; replaced by LASEDECO. By then the NLSA had resettled 8,300 families.' },
      { when: '1951', what: 'EDCOR, an Army program, opens farms for surrendered Huks: first Kapatagan (Lanao), then Buldon and Alamada (Cotabato). Few settlers were ex-Huks: at Alamada, 7 of 673 settlers.' },
      { when: '1954', what: 'NARRA created (R.A. 1160) and ran 23 resettlements by 1963.' },
      { when: '1963', what: 'Land Authority replaces NARRA under the Agricultural Land Reform Code.' },
      { when: '1971', what: 'Department of Agrarian Reform (R.A. 6389) takes over. By 1975 it ran 37 settlements: 672,584 hectares and 49,599 recorded families. Many settlers came on their own and were never counted.' }] },
    { kind: 'points', title: 'Settlers and natives: Kauran, 1956', cite: ['abaya'], points: [
      'In August 1956 Datu Sangke claimed 650 hectares at Kauran, Datu Piang, where a NARRA settlement was located. He said it was one of the few places left where natives could settle, since most of the Koronadal and Allah valleys were already occupied by Christians.',
      '264 Muslim families and 103 Christian families contested the land. The settlers said they had occupied it in 1952 with another Muslim claimant’s permission.',
      'It was settled by dividing the farm lots, with the larger share going to Sangke’s men, and a “Pledge of Brotherhood” was signed.',
      'Settlers had problems too. NARRA settlers were sometimes shipped to projects without assured land, and Kapatagan’s EDCOR settlers lost their subsidy after 1957.'] },
    { kind: 'map', title: 'Where Muslim and Lumad communities were counted, 1970', cite: ['silva'],
      caption: 'Share of each 1970 province’s population by mother tongue. Provinces are drawn with today’s boundaries, grouped to match 1970.' },
    { kind: 'chart', title: 'Cotabato: majority groups by town', cite: ['rodil-overview'],
      caption: 'Majority-Moro towns fell from 20 to 10 between 1939 and 1970; majority-Lumad towns went from 9 to none; majority-settler towns rose from 3 to 38.' },
    { kind: 'points', title: 'Companies and large landholdings', cite: ['silva', 'abaya'], points: [
      'Philippine Packing Corporation (Del Monte) began a pineapple plantation in Bukidnon in 1926; its cannery operated from 1930.',
      'In 1938 it took a 25-year sublease of 7,922 hectares from the National Development Company, renewed in 1956 until 1988.',
      'Dolefil (Castle & Cooke) began pineapple production in Polomolok, South Cotabato, in 1963.',
      'By 1972–73 there were some 156 logging operators in Mindanao with about 4.9 million hectares of concessions.',
      'Rodil argues these leases breached constitutional limits on corporate landholding and that rents were very low.',
      'Abaya-Ulindang, citing Hayami, says the NDC (created 1937) was allowed to lease public land beyond the 1,024-hectare limit. So whether the leases were legal is disputed.'] },
    { kind: 'points', title: 'Was it “overpopulation”?', cite: ['silva'], points: [
      'Officials from Pershing (1912) onward justified resettlement as relieving overpopulated areas such as Central Luzon and the Ilocos.',
      'Rodil argues the real problem was concentration of land in few hands and export-crop agriculture, not too many people. Resettlement, in his view, also eased peasant unrest in Luzon and the Visayas.',
      'He also holds that most small settlers were themselves pushed out of Luzon and the Visayas, and were not the main beneficiaries.',
      'This is a historian’s interpretation, not settled fact. Historians differ in emphasis.'] },
    { kind: 'quotes', title: 'Voices from 1973', cite: ['silva'], quotes: [
      { text: 'Our lands are all sold or mortgaged to the Christians. Now we do not have any land on which to work.', who: 'A Maguindanaon from South Cotabato (Sta. Cruz Mission Report, 1973)' },
      { text: 'We ran to the mountains because we were afraid of settlers… Our lands were taken away because of our ignorance.', who: 'A Blaan from South Cotabato (Sta. Cruz Mission Report, 1973)' }] },
    { kind: 'discuss', title: 'Discussion', questions: [
      'How does communal ownership differ from a Torrens title? Who is protected by each?',
      'Why might a land law that applies “equally” still favor some groups?',
      'Using the Cotabato chart, describe what changed between 1939 and 1970. What does the chart not tell us?',
      'Rodil’s account is one interpretation. What other evidence would you want before accepting it?'] },
  ] as Slide[],
};
