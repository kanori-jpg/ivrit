'use strict';
/* Le sens des mots du 7e roman (« Les premiers mots ») qui ne sont pas encore dans le vocabulaire du site. */
window.GLOSES_HEBDO = Object.assign(window.GLOSES_HEBDO || {}, {
  // Noms propres et lieux
  'דָּנִיאֵל': ['Daniel (prénom)', 'Daniel'], 'מִירִי': ['Miri (prénom)', 'Miri'], 'לְמִירִי': ['à Miri, chez Miri', 'leMiri'],
  'עֹמֶר': ['Omer (prénom ; aussi « gerbe »)', 'Omer'],
  'שָׁנִי': ['Shani (prénom ; aussi « écarlate »)', 'Shani'], 'וְשָׁנִי': ['et Shani', 'veShani'], 'לְשָׁנִי': ['à Shani', 'leShani'],
  'מָרִינָה': ['Marina (prénom)', 'Marina'], 'אֲבֶּבֶּה': ['Abebe (prénom éthiopien)', 'Abébé'],
  'פְלוֹרַנְס': ['Florence (prénom)', 'Florans'],
  'מִבּוּאֵנוֹס': ['de Buenos… (מִבּוּאֵנוֹס אַיְרֶס : de Buenos Aires)', 'miBouénos'], 'אַיְרֶס': ['Aires (בּוּאֵנוֹס אַיְרֶס)', 'Aires'],
  'בְּאַרְגֶּנְטִינָה': ['en Argentine', 'beArguentina'], 'מֵאַרְגֶּנְטִינָה': ['d’Argentine', 'meArguentina'],
  'מִמּוֹסְקְבָה': ['de Moscou', 'miMoskva'], 'בְּמוֹסְקְבָה': ['à Moscou', 'beMoskva'],
  'מֵאֶתְיוֹפְּיָה': ['d’Éthiopie', 'meEtyopya'], 'מִלְּיוֹן': ['de Lyon', 'miLyon'],
  // L'oulpan et l'alphabet
  'אוּלְפָּן': ['oulpan (école intensive d’hébreu)', 'oulpan'], 'הָאוּלְפָּן': ['l’oulpan', 'haoulpan'],
  'לָאוּלְפָּן': ['à l’oulpan', 'laoulpan'], 'הַסֶּמֶסְטֶר': ['le semestre', 'hasséméster'],
  'אָלֶף': ['alef (1re lettre)', 'alef'], 'גִּימֶל': ['guimel (3e lettre)', 'guimel'], 'דָּלֶת': ['dalet (4e lettre)', 'dalet'],
  'שִׁין': ['shin (21e lettre)', 'shin'], 'נוּן': ['noun (14e lettre)', 'noun'],
  'ב': ['bet (2e lettre ; כִּתָּה ב׳ : le niveau deux)', 'bet'],
  'סְפָרַדִּית': ['l’espagnol', 'sfaradit'], 'בִּסְפָרַדִּית': ['en espagnol', 'bisfaradit'],
  'מָתֵמָטִיקָה': ['les mathématiques', 'matematika'], 'לְמָתֵמָטִיקָה': ['de mathématiques (מוֹרָה לְמָתֵמָטִיקָה)', 'lematematika'],
  'לִשְׂמֹאל': ['vers la gauche', 'lismol'], 'מִבְטָא': ['un accent', 'mivta'], 'רַדְיוֹ': ['la radio', 'radyo'],
  // Ce qui est permis, obligé, possible
  'מֻתָּר': ['c’est permis', 'moutar'], 'חַיָּבִים': ['sont obligés', 'khayavim'],
  'תִּצְחַק': ['tu riras (אַל תִּצְחַק : ne ris pas)', 'titskhak'], 'תְּדַבֵּר': ['tu parleras (אַל תְּדַבֵּר : ne parle pas)', 'tedaber'],
  'תְּסַפֵּר': ['raconte ! (à un homme)', 'tessaper'], 'לִחְיוֹת': ['vivre', 'likhyot'],
  // Verbes et adjectifs
  'מְנַסֶּה': ['essaie (il, je)', 'menassé'], 'טוֹעֶה': ['se trompe (il)', 'toé'],
  'שׁוֹכֵחַ': ['oublie (il)', 'shokhéakh'], 'מוֹצֵא': ['trouve (il)', 'motsé'],
  'מַרְגִּישׁ': ['sent, ressent (il)', 'marguish'], 'בּוֹנֶה': ['construit (il)', 'boné'],
  'גּוֹמֶרֶת': ['finit (elle)', 'goméret'], 'עוֹבְרוֹת': ['passent (elles)', 'ovrot'],
  'שֶׁעוֹבֶרֶת': ['qui déménage ; qui passe (elle)', 'sheovéret'], 'וּמַחֲזִיק': ['et il tient', 'oumakhazik'],
  'סַבְלָנִית': ['patiente', 'savlanit'], 'סַבְלָנִי': ['patient', 'savlani'], 'נוֹרְמָלִי': ['normal', 'normali'],
  'רוֹפְאָה': ['médecin (une femme)', 'rofa'], 'הוֹרִים': ['des parents', 'horim'],
  'עוֹרֶכֶת': ['(עוֹרֶכֶת דִּין : une avocate)', 'orékhet'], 'עוֹרְכֵי': ['(עוֹרְכֵי דִּין : des avocats)', 'orkhei'],
  'הַדּוּכָן': ['l’étal, le stand', 'hadoukhan'], 'בְּהַקְשָׁבָה': ['à l’écoute', 'behakshava'],
  'בְּמַרְס': ['en mars', 'bemars'],
  // Petits mots
  'עַצְמוֹ': ['lui-même (עַל עַצְמוֹ : sur lui-même)', 'atsmo'], 'אוֹתָן': ['les (elles)', 'otan'],
  'בָּהֶן': ['d’elles, en elles (גֵּאֶה בָּהֶן : fier d’elles)', 'bahen'],
  'מִתּוֹךְ': ['sur, parmi (מִלָּה מִתּוֹךְ עֶשֶׂר : un mot sur dix)', 'mitokh'],
  'שֶׁבִּגְלָלוֹ': ['pour laquelle, à cause de laquelle', 'shebiglalo'],
  // Faux amis du découpage en préfixes
  'מוּלִי': ['en face de moi', 'mouli'], 'וְעוֹלָה': ['et elle grimpe, et elle monte', 'veola'],
  'מֵהַבֹּקֶר': ['depuis le matin', 'mehaboker'], 'שֶׁעָבַרְתִּי': ['que j’ai réussi (un examen)', 'sheavarti'],
  'לַשְּׁנִיָּה': ['(אֶחָד לַשְּׁנִיָּה : l’un l’autre)', 'lashniya'],
});
