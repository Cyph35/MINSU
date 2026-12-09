// Facts are from the National Museum of the Philippines' Lumad Mindanao monograph (cited 'nmp-lumad').
// Interpretations (Paredes on conversion, the Tasaday debate) are labeled as such on the slides.
import type { Slide } from './land';

export const LUMAD_LESSON = {
  title: 'The Lumad of Mindanao',
  slides: [
    { kind: 'title', title: 'The Lumad of Mindanao', subtitle: 'Who they are, their history before and under colonial rule, and the fight over ancestral land',
      goals: ['Explain what “Lumad” means and when the term began to be used', 'Describe Lumad ties with Moro and Visayan neighbors before and during Spanish rule', 'Trace the land laws and agencies that affected Lumad communities in the 20th century', 'Explain why the Tasaday case is still debated'] },
    { kind: 'points', title: 'What does “Lumad” mean?', cite: ['nmp-lumad'], image: { src: '/media/historic/manobo-woman.jpg', alt: 'A Manobo woman in woven clothing and beads, photographed in the early 20th century', credit: 'Manobo woman, adapted from Cole (1913, Plate LXVIII). Courtesy of the Field Museum (CSA30966). Photograph of public-domain age.' }, points: [
      '“Lumad” is a Visayan word meaning “born from the earth.” It refers to the indigenous, non-Moro, non-Muslim groups of Mindanao. The plural is Lumadnon.',
      'The collective term was chosen at a political assembly of indigenous organizations in Cotabato on June 26, 1986. Fifteen ethnolinguistic groups took part.',
      'It was first used in law in Republic Act 6734, the ARMM Organic Act of 1989.',
      'Most groups still use their own names (Manobo, T’boli, B’laan, Subanen and others). Roughly 19 major groups are identified; authors count 20 to 40 groups and sub-groups.',
      'In the 2010 census the Lumad were about 3.38% of the Philippine population, and about 14.38% of the population of Mindanao and the Sulu Archipelago.'] },
    { kind: 'points', title: 'Languages and livelihood', cite: ['nmp-lumad'], points: [
      'Most Lumad languages belong to the Greater Central Philippines group, in three sub-groups: Central Philippines (Mamanwa and the Mansakan languages), Manobo, and Subanen.',
      'The T’boli, Teduray, Bagobo (Giangan) and B’laan languages belong to the Bilic group.',
      'The Maguindanao, Maranao and Iranun languages of the Moro groups are also in the Greater Central Philippines group, so Lumad and Moro languages share features.',
      'Most Lumad groups speak Visayan (Binisaya) as a second language. During the American period, Bisayan speakers were 45% of Mindanao’s population.',
      'Traditionally most Lumad are kaingin (swidden) farmers who also hunt, fish, gather and trade forest products.'] },
    { kind: 'points', title: 'Ties with neighbors before the Spanish', cite: ['nmp-lumad'], image: { src: '/media/historic/bagobo-men.jpg', alt: 'Three Bagobo men with spears and a shield, Davao, 1901', credit: '“Three Bagobo men,” Davao, 1901. Philippine Photographs Digital Archive (PHLA381), University of Michigan Library. Photograph of public-domain age.' }, points: [
      'Lumad communities supplied forest goods (gold, beeswax, rattan, abaca, civet) to maritime trade. The Higaunon and other Manobo took part in the Butuan trade with China and Champa, dated not earlier than the 10th century.',
      'The Teduray traded forest products to the Maguindanao for textiles, metals and salt. The Maguindanao exchanged them at the Cotabato trading post (c. 1515). The Sulu trading post at Jolo (c. 1450) was supplied by the Subanen and Bagobo through Sama contacts.',
      'Shared folk histories link the groups: the brothers Tabunaoway and Mamalu, from whom the Maguindanao and Teduray are said to descend, and Balaoy and Belen for the Bukidnon and Maranao.',
      'Ties included intermarriage and sabila, lifelong friendship pacts between datus. There was also conflict: pangayaw raids were made against other Lumad groups as well as Moros.'] },
    { kind: 'points', title: 'The Spanish period', cite: ['nmp-lumad'], points: [
      'Spanish records on the Lumad are thin. Spain struggled to govern Mindanao and faced strong Moro opposition.',
      'Recollect missionaries worked with northeastern Lumad communities for about three centuries. The Jesuits founded a mission in Butuan in 1596 and sent missionaries to Mindanao from 1861 to 1899.',
      'Many Lumad became Catholic, but some datus did not convert and cooperated instead. Some communities moved further inland rather than deal with Spain.',
      'Historian Paredes suggests conversion may also have been a political tactic against Moro raids and tribute, citing 1722 accounts of the Tagaloan Lumad. Contemporary Higaunon datus deny their ancestors were subjugated. This is an interpretation, and the evidence is limited.'] },
    { kind: 'timeline', title: 'Land and the state, 1898–1997', cite: ['nmp-lumad'], rows: [
      { when: '1898', what: 'Treaty of Paris (Dec. 10). The American government declares untitled land public land owned by the state, though Lumad norm is collective ownership.' },
      { when: '1901–05', what: 'Bureau of Non-Christian Tribes (1901), Land Registration Act (1902) and Public Lands Act (1905) help start state-sponsored resettlement of Luzon and Visayas migrants. Large tracts also go to hemp, coconut and pineapple plantations.' },
      { when: '1957', what: 'Commission on National Integration (R.A. 1888) promotes assimilation of non-Christian Filipinos. Settler occupations are legitimized and disputes over ancestral domain stay unresolved.' },
      { when: '1968–75', what: 'PANAMIN begins as a private foundation (1968) and becomes a government agency in 1975. By 1977 about 2.6 million indigenous people nationwide were placed in 400 reservation settlements.' },
      { when: '1987', what: 'PANAMIN is replaced. The 1987 Constitution commits the State to protect indigenous peoples’ rights to ancestral lands.' },
      { when: '1997', what: 'Indigenous Peoples’ Rights Act (R.A. 8371) creates the National Commission on Indigenous Peoples (NCIP).' }] },
    { kind: 'points', title: 'What the loss of land meant', cite: ['nmp-lumad', 'silva'], image: { src: '/media/historic/hemp-bukidnon.jpg', alt: 'Pack animals loaded with hemp on a road in Bukidnon, 1912', credit: '“Animals heavily loaded with hemp, Bukidnon,” 1912. Univ. of Wisconsin-Madison, SEAiT.Philippines ph00242. Photograph of public-domain age.' }, points: [
      'For the Lumad, land is tied to ethnicity, burial places and oral history. After earlier Moro raids, raiders left and Lumad communities returned. Settlement and plantations took the land for good.',
      'Among the Bagobo, losing land also meant losing the means to appease the spirits. Japanese-run hemp farms in Davao paid the Bagobo about 10 to 20 percent of the yield as rent.',
      'The NMP volume says logging and plantations begun under the Americans were expanded by Filipino elites and business concessionaires, causing deforestation and the dislocation of Lumad.',
      'Compare with the Land and Resettlement lesson: Rodil’s figures show the same period from the settlement side (see Silva, Two Hills).'] },
    { kind: 'points', title: 'The Tasaday case', cite: ['nmp-lumad'], points: [
      'In 1971 PANAMIN’s Manuel Elizalde Jr. and anthropologist Robert Fox reported a small group of cave-dwelling hunter-gatherers on Mt. Tasaday, South Cotabato. Twenty-six people were counted.',
      'In 1972 Proclamation 995 protected 19,247 hectares as a forest reserve under PANAMIN, and in 1976 P.D. 1017 declared a Tasaday-Manobo Reserve. Martial Law was declared on September 21, 1972.',
      'After 1986 critics charged that the “cavemen” were local T’boli and Manobo made to pose, to raise donations and publicity. Defenders rejected this. In 1988 President Aquino said the Tasaday were a genuine and separate group.',
      'Most speakers on both sides now agree the Tasaday are not Stone Age people but probably a genuine ethnolinguistic group. The NMP calls the issue unsettled, since both sides rely on limited 1970s data.',
      'One critical reading holds that PANAMIN used “enforced primitivism” to gain control of T’boli land. This is an argument made by researchers, not a settled finding.'] },
    { kind: 'points', title: 'Lumad today', cite: ['nmp-lumad'], points: [
      'The IPRA provides the legal basis for ancestral domain claims, applied through the NCIP. Claims in Mindanao are hard to win because the land is economically valuable to others. Critics regard the NCIP as compromised.',
      'The monograph reports continuing pressure from agribusiness, logging, tree plantations and large mining operations, including at Lake Leonard (Compostela Valley) and Mt. Canatuan (Zamboanga del Norte).',
      'Lumad groups claim lands that fall inside the area of the former ARMM, and this was sharpened by the proposed Bangsamoro Basic Law.',
      'In 2012 Lumad and Bangsamoro advocates signed a five-point treaty in Bukidnon, renewing the old Mamalu–Tabunaoway agreement.',
      'The monograph notes Lumad communities have been caught between government forces, the NPA, armed Islamic militants and other interests.'] },
    { kind: 'discuss', title: 'Discussion', questions: [
      'Why did the Lumad adopt a single name in 1986 when they still prefer their own group names?',
      'The Lumad and Moro had trade, kinship and conflict. How does that complicate a simple “Muslim versus Christian” story?',
      'Why would a land law that recognizes only titled land disadvantage communities with collective ownership?',
      'The Tasaday evidence was gathered under tight PANAMIN control. How should a historian treat such evidence?',
      'The NMP volume is a museum publication. What other sources, including Lumad voices, would you want to consult?'] },
  ] as Slide[],
};
