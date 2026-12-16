/* Seizième roman : « La dernière version » (הַגִּרְסָה הָאַחֲרוֹנָה), Tel-Aviv et Petah Tikva.
   Niveau B1. Son terrain de grammaire à lui : LES BINYANIM ET LES FAMILLES DE MOTS —
   une même racine qui court d'un binyan à l'autre et jusqu'aux noms :
   פ-ת-ח (לִפְתֹּחַ, לְפַתֵּחַ, פִּתּוּחַ, נִפְתַּח, הִתְפַּתֵּחַ), ח-ל-ט (לְהַחְלִיט, הַחְלָטָה, הֻחְלַט),
   ק-ב-ל, ס-ג-ר, ב-ד-ק, ד-פ-ס, ש-ח-ר, ת-ק-ן, ע-ב-ד.
   Douze chapitres de vingt phrases. Narratrice : une testeuse de logiciels de trente et un ans. */
const ROMAN16 = {
  id: 'girsa',
  titre: 'La dernière version',
  titreHe: 'הַגִּרְסָה הָאַחֲרוֹנָה',
  em: '💻',
  niveau: 'B1',
  accroche: 'Trois jours avant la livraison, elle trouve le défaut que personne ne veut voir.',
  resume: "Hila teste les logiciels d'une petite société de Tel-Aviv que des Américains sont en train de racheter. Quarante personnes attendent de savoir si elles restent. Et son père, qui a fermé une imprimerie en deux mille neuf, a une phrase qu'elle n'arrive pas à oublier.",
  chapitres: [
    {
      num: 1, titre: 'Version 4.2', titreHe: 'גִּרְסָה אַרְבַּע נְקֻדָּה שְׁתַּיִם',
      phrases: [
        ['שְׁמִי הִילָה, אֲנִי בַּת שְׁלוֹשִׁים וְאַחַת, וַאֲנִי בּוֹדֶקֶת תּוֹכְנָה.', 'shmi Hila, ani bat shloshim veakhat, vaani bodéket tokhna.', 'Je m’appelle Hila, j’ai trente et un ans, et je teste des logiciels.'],
        ['כְּשֶׁאֲנָשִׁים שׁוֹאֲלִים מָה אֲנִי עוֹשָׂה, אֲנִי אוֹמֶרֶת שֶׁאֲנִי שׁוֹבֶרֶת דְּבָרִים.', 'kshe-anashim shoalim ma ani ossa, ani oméret sheani shovéret dvarim.', 'Quand les gens demandent ce que je fais, je dis que je casse des choses.'],
        ['הַחֶבְרָה שֶׁלָּנוּ קְטַנָּה: אַרְבָּעִים וּשְׁמוֹנָה עוֹבְדִים בְּקוֹמָה אַחַת בִּרְחוֹב יִגָּאל אָלוֹן.', 'hakhevra shelanou ktana : arbaim ushmona ovdim bekoma akhat birkhov Yigal Alon.', 'Notre société est petite : quarante-huit employés sur un seul étage de la rue Yigal Alon.'],
        ['אֲנַחְנוּ מְפַתְּחִים תּוֹכְנָה לְבָתֵּי חוֹלִים, לְנִהוּל תְּרוּפוֹת.', 'anakhnou mefatkhim tokhna levatei kholim, lenihoul troufot.', 'Nous développons un logiciel pour les hôpitaux, pour la gestion des médicaments.'],
        ['הַפִּתּוּחַ הִתְחִיל לִפְנֵי שֶׁבַע שָׁנִים, וְהַיּוֹם מִשְׁתַּמְּשִׁים בּוֹ בְּתִשְׁעָה בָּתֵּי חוֹלִים בָּאָרֶץ.', 'hapitouakh hitkhil lifnei shéva shanim, vehayom mishtamshim bo betish-a batei kholim baarets.', 'Le développement a commencé il y a sept ans, et aujourd’hui neuf hôpitaux du pays s’en servent.'],
        ['כָּל חֲצִי שָׁנָה אֲנַחְנוּ מְשַׁחְרְרִים גִּרְסָה חֲדָשָׁה.', 'kol khatsi shana anakhnou meshakhrerim guirsa khadasha.', 'Tous les six mois nous sortons une nouvelle version.'],
        ['הַשִּׁחְרוּר הַבָּא הוּא גִּרְסָה אַרְבַּע נְקֻדָּה שְׁתַּיִם, וְהוּא בְּעוֹד תִּשְׁעָה יָמִים.', 'hashikhrour haba hou guirsa arba nekouda shtayim, vehou beod tish-a yamim.', 'La prochaine livraison est la version quatre point deux, et c’est dans neuf jours.'],
        ['בְּדֶרֶךְ כְּלָל הַשָּׁבוּעַ שֶׁלִּפְנֵי שִׁחְרוּר הוּא שָׁבוּעַ עָסוּק אֲבָל רָגִיל.', 'bedérekh klal hashavoua shelifnei shikhrour hou shavoua assouk aval raguil.', 'D’habitude la semaine avant une livraison est une semaine chargée mais normale.'],
        ['הַפַּעַם זֶה לֹא רָגִיל, כִּי בְּאוֹתוֹ שָׁבוּעַ נִסְגֶּרֶת הָעִסְקָה.', 'hapaam zé lo raguil, ki beoto shavoua nisguéret haïska.', 'Cette fois ce n’est pas normal, parce que cette même semaine le rachat se conclut.'],
        ['חֶבְרָה אָמֶרִיקָאִית מִבּוֹסְטוֹן קוֹנָה אוֹתָנוּ, וְהַחוֹזֶה נֶחְתָּם בָּרִאשׁוֹן לַחֹדֶשׁ.', 'khevra amerikaït miBoston kona otanou, vehakhozé nekhtam barishon lakhodesh.', 'Une société américaine de Boston nous rachète, et le contrat est signé le premier du mois.'],
        ['כֻּלָּם יוֹדְעִים שֶׁאַחֲרֵי הַחֲתִימָה יִהְיוּ פִּטּוּרִים, אֲבָל אַף אֶחָד לֹא יוֹדֵעַ כַּמָּה.', 'koulam yodim sheakharei hakhatima yihyou pitourim, aval af ekhad lo yodéa kama.', 'Tout le monde sait qu’après la signature il y aura des licenciements, mais personne ne sait combien.'],
        ['בַּמִּטְבָּחוֹן מְדַבְּרִים עַל זֶה כָּל הַיּוֹם, בְּקוֹל נָמוּךְ.', 'bamitbakhon medabrim al zé kol hayom, bekol namoukh.', 'Dans la cuisine on en parle toute la journée, à voix basse.'],
        ['הַמְּנַהֵל שֶׁלָּנוּ, יוֹנָתָן, אוֹמֵר שֶׁאִם הַגִּרְסָה תֵּצֵא בַּזְּמַן, יִהְיוּ פָּחוֹת פִּטּוּרִים.', 'hamnahel shelanou, Yonatan, omer sheim haguirsa tetsé bazman, yihyou pakhot pitourim.', 'Notre directeur, Yonatan, dit que si la version sort à temps, il y aura moins de licenciements.'],
        ['אֲנִי לֹא יוֹדַעַת אִם זֶה נָכוֹן, אֲבָל כֻּלָּם מַאֲמִינִים לָזֶה.', 'ani lo yodaat im zé nakhon, aval koulam maaminim lazé.', 'Je ne sais pas si c’est vrai, mais tout le monde le croit.'],
        ['אֲנִי עוֹבֶדֶת כָּאן חָמֵשׁ שָׁנִים וַחֲצִי.', 'ani ovédet kan khamesh shanim vakhatsi.', 'Je travaille ici depuis cinq ans et demi.'],
        ['הִתְקַבַּלְתִּי בְּלִי נִסָּיוֹן, אַחֲרֵי קוּרְס שֶׁל אַרְבָּעָה חֳדָשִׁים.', 'hitkabalti bli nissayon, akharei kours shel arbaa khodashim.', 'J’ai été prise sans expérience, après une formation de quatre mois.'],
        ['הַמְּנַהֵל שֶׁקִּבֵּל אוֹתִי אָז כְּבָר לֹא עוֹבֵד פֹּה.', 'hamnahel shekibel oti az kvar lo oved po.', 'Le responsable qui m’a prise à l’époque ne travaille plus ici.'],
        ['אֲנִי בּוֹדֶקֶת אֶת הַמּוֹדוּל שֶׁל הַמִּנּוּנִים: כַּמָּה תְּרוּפָה מְקַבֵּל כָּל חוֹלֶה.', 'ani bodéket et hamodoul shel haminounim : kama troufa mekabel kol kholé.', 'Je teste le module des doses : quelle quantité de médicament reçoit chaque patient.'],
        ['זֶה הַחֵלֶק שֶׁבּוֹ טָעוּת לֹא נִמְדֶּדֶת בְּכֶסֶף.', 'zé hakhélek shebo taout lo nimdédet békessef.', 'C’est la partie où une erreur ne se mesure pas en argent.'],
        ['בְּיוֹם שֵׁנִי בַּבֹּקֶר, בְּשָׁעָה שְׁמוֹנֶה וְעֶשְׂרִים, פָּתַחְתִּי אֶת הַגִּרְסָה הַחֲדָשָׁה.', 'beyom sheni baboker, beshaa shmoné veesrim, patakhti et haguirsa hakhadasha.', 'Lundi matin, à huit heures vingt, j’ai ouvert la nouvelle version.']
      ],
      quiz: [
        { q: 'Quel est le métier de Hila ?', opts: ['Elle teste des logiciels', 'Elle développe des applications', 'Elle dirige la société'], a: 0 },
        { q: 'Que se passe-t-il la même semaine que la livraison ?', opts: ['Le rachat par une société américaine se conclut', 'Un déménagement', 'Les vacances d’été'], a: 0 },
        { q: 'Que teste Hila précisément ?', opts: ['Le module des doses de médicaments', 'La page de connexion', 'La facturation'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'Ce que je fais toute la journée', titreHe: 'מָה שֶׁאֲנִי עוֹשָׂה כָּל הַיּוֹם',
      phrases: [
        ['בְּדִיקַת תּוֹכְנָה הִיא עֲבוֹדָה שֶׁקָּשֶׁה לְהַסְבִּיר בִּמְסִבָּה.', 'bdikat tokhna hi avoda shekashé lehasbir bimsiba.', 'Tester un logiciel est un métier difficile à expliquer dans une soirée.'],
        ['אֲנָשִׁים חוֹשְׁבִים שֶׁאֲנִי מְחַפֶּשֶׂת שְׁגִיאוֹת כְּתִיב.', 'anashim khoshvim sheani mekhapéset shguiot ktiv.', 'Les gens pensent que je cherche des fautes d’orthographe.'],
        ['מָה שֶׁאֲנִי בֶּאֱמֶת עוֹשָׂה זֶה לְדַמְיֵן אֶת הַגָּרוּעַ בְּיוֹתֵר.', 'ma sheani beemet ossa zé ledamyen et hagaroua beyoter.', 'Ce que je fais vraiment, c’est imaginer le pire.'],
        ['מָה קוֹרֶה אִם אָחוֹת לוֹחֶצֶת עַל "שְׁמִירָה" פַּעֲמַיִם?', 'ma koré im akhot lokhétset al « shmira » paamayim ?', 'Que se passe-t-il si une infirmière appuie deux fois sur « enregistrer » ?'],
        ['מָה קוֹרֶה אִם הָאִינְטֶרְנֶט נֶחְתָּךְ בְּדִיּוּק בָּרֶגַע הַזֶּה?', 'ma koré im hainternet nekhtakh bediyouk baréga hazé ?', 'Que se passe-t-il si Internet se coupe exactement à ce moment-là ?'],
        ['מָה קוֹרֶה אִם מִישֶׁהוּ מַכְנִיס מִסְפָּר שָׁלִילִי לְשָׂדֶה שֶׁל מִשְׁקָל?', 'ma koré im mishéhou makhnis mispar shlili lessadé shel mishkal ?', 'Que se passe-t-il si quelqu’un entre un nombre négatif dans le champ du poids ?'],
        ['בְּכָל גִּרְסָה אֲנִי מַרִיצָה בֵּין שְׁמוֹנֶה מֵאוֹת לְאֶלֶף בְּדִיקוֹת.', 'bekhol guirsa ani meritsa bein shmoné meot leélef bdikot.', 'À chaque version je lance entre huit cents et mille tests.'],
        ['רֻבָּן אוֹטוֹמָטִיּוֹת, אֲבָל מֵאָה וַחֲמִשִּׁים אֲנִי עוֹשָׂה בַּיָּדַיִם.', 'rouban otomatiyot, aval méa vakhamishim ani ossa bayadayim.', 'La plupart sont automatiques, mais cent cinquante je les fais à la main.'],
        ['הַבְּדִיקוֹת הַיְּדָנִיּוֹת הֵן הַחֲשׁוּבוֹת, כִּי מְכוֹנָה לֹא יוֹדַעַת לִהְיוֹת עֲיֵפָה.', 'habdikot hayedaniyot hen hakhashouvot, ki mekhona lo yodaat lihyot ayefa.', 'Les tests manuels sont les importants, parce qu’une machine ne sait pas être fatiguée.'],
        ['אָחוֹת בְּמִשְׁמֶרֶת לַיְלָה כֵּן יוֹדַעַת.', 'akhot bemishméret laila ken yodaat.', 'Une infirmière de garde la nuit, elle, le sait.'],
        ['בַּשָּׁנָה שֶׁעָבְרָה מָצָאתִי מֵאָה שְׁמוֹנִים וּשְׁנַיִם בָּאגִים.', 'bashana sheavra matsati méa shmonim oushnayim baguim.', 'L’année dernière j’ai trouvé cent quatre-vingt-deux bugs.'],
        ['מֵהֶם, שִׁשָּׁה הָיוּ חֲמוּרִים וּשְׁנַיִם הָיוּ מְסֻכָּנִים.', 'mehem, shisha hayou khamourim oushnayim hayou messoukanim.', 'Sur ce nombre, six étaient graves et deux étaient dangereux.'],
        ['כֻּלָּם תֻּקְּנוּ לִפְנֵי הַשִּׁחְרוּר, כִּי כָּכָה זֶה אָמוּר לַעֲבֹד.', 'koulam toukenou lifnei hashikhrour, ki kakha zé amour laavod.', 'Tous ont été corrigés avant la livraison, parce que c’est comme ça que ça doit marcher.'],
        ['אֲנִי אוֹהֶבֶת אֶת הָעֲבוֹדָה הַזֹּאת, וְזֶה לֹא דָּבָר שֶׁאֲנִי אוֹמֶרֶת בְּקַלּוּת.', 'ani ohévet et haavoda hazot, vezé lo davar sheani oméret bekalout.', 'J’aime ce travail, et ce n’est pas une chose que je dis facilement.'],
        ['כְּשֶׁהָיִיתִי בַּת עֶשְׂרִים וְשֵׁשׁ עָבַדְתִּי בְּשִׁוּוּק וְהָיִיתִי אֻמְלָלָה.', 'kshehayiti bat esrim veshesh avadti beshivouk vehayiti oumlala.', 'Quand j’avais vingt-six ans je travaillais dans le marketing et j’étais malheureuse.'],
        ['אַבָּא שֶׁלִּי אָמַר לִי אָז מִשְׁפָּט שֶׁבִּגְלָלוֹ הֶחְלַפְתִּי מִקְצוֹעַ.', 'aba sheli amar li az mishpat shebiglalo hekhlafti miktsoa.', 'Mon père m’a dit alors une phrase à cause de laquelle j’ai changé de métier.'],
        ['"תִּמְצְאִי עֲבוֹדָה שֶׁבָּהּ אַתְּ יוֹדַעַת בָּעֶרֶב מָה עָשִׂית."', '« timtsei avoda shebá at yodaat baérev ma assit. »', '« Trouve un travail où le soir tu sais ce que tu as fait. »'],
        ['הוּא הָיָה דַּפָּס. בִּדְפוּס אַתָּה יוֹדֵעַ בָּעֶרֶב מָה עָשִׂיתָ.', 'hou haya dapas. bidfous ata yodéa baérev ma assita.', 'Il était imprimeur. Dans l’imprimerie on sait le soir ce qu’on a fait.'],
        ['בְּיוֹם שֵׁנִי בַּבֹּקֶר הִתְחַלְתִּי אֶת הַסִּבּוּב הָאַחֲרוֹן שֶׁל הַבְּדִיקוֹת.', 'beyom sheni baboker hitkhalti et hassivouv haakharon shel habdikot.', 'Lundi matin j’ai commencé le dernier tour de tests.'],
        ['תִּשְׁעָה יָמִים זֶה מְעַט מְאוֹד, אֲבָל זֶה מַסְפִּיק.', 'tish-a yamim zé meat meod, aval zé maspik.', 'Neuf jours c’est très peu, mais c’est suffisant.']
      ],
      quiz: [
        { q: 'En quoi consiste vraiment le travail de Hila ?', opts: ['Imaginer le pire qui puisse arriver', 'Corriger les fautes d’orthographe', 'Écrire le code'], a: 0 },
        { q: 'Pourquoi les tests manuels comptent-ils ?', opts: ['Une machine ne sait pas être fatiguée, une infirmière de nuit si', 'Ils vont plus vite', 'Ils coûtent moins cher'], a: 0 },
        { q: 'Quelle phrase de son père a changé son métier ?', opts: ['« Trouve un travail où le soir tu sais ce que tu as fait »', '« Ne travaille jamais pour les autres »', '« L’argent n’est pas tout »'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'La réunion de neuf heures', titreHe: 'הַיְשִׁיבָה שֶׁל תֵּשַׁע',
      phrases: [
        ['בְּכָל יוֹם שֵׁנִי יֵשׁ יְשִׁיבָה בְּתֵשַׁע, וְהִיא נִמְשֶׁכֶת חֲצִי שָׁעָה.', 'bekhol yom sheni yesh yeshiva betésha, vehi nimshékhet khatsi shaa.', 'Chaque lundi il y a une réunion à neuf heures, et elle dure une demi-heure.'],
        ['הַפַּעַם הִיא נִמְשְׁכָה שָׁעָה וָרֶבַע.', 'hapaam hi nimshekha shaa varéva.', 'Cette fois elle a duré une heure et quart.'],
        ['יוֹנָתָן עָמַד מֵאָחוֹרֵי הַכִּסֵּא שֶׁלּוֹ, וְלֹא הִתְיַשֵּׁב אַף פַּעַם.', 'Yonatan amad meakhorei hakissé shelo, veló hityashev af paam.', 'Yonatan se tenait debout derrière sa chaise, et ne s’est pas assis une seule fois.'],
        ['הוּא אָמַר שֶׁהָעִסְקָה בְּשָׁלָב מִתְקַדֵּם וְשֶׁהַכֹּל מִתְפַּתֵּחַ יָפֶה.', 'hou amar shehaïska beshalav mitkadem veshehakol mitpatéakh yafé.', 'Il a dit que l’affaire est à un stade avancé et que tout se développe bien.'],
        ['אַחַר כָּךְ הוּא אָמַר אֶת הַמִּשְׁפָּט שֶׁבִּגְלָלוֹ הִתְכַּנַּסְנוּ.', 'akhar kakh hou amar et hamishpat shebiglalo hitkanasnou.', 'Puis il a dit la phrase à cause de laquelle nous étions réunis.'],
        ['"הַקּוֹנִים בּוֹדְקִים אוֹתָנוּ עַכְשָׁו. הֵם רוֹצִים לִרְאוֹת שִׁחְרוּר אֶחָד בַּזְּמַן."', '« hakonim bodkim otanou akhshav. hem rotsim lirot shikhrour ekhad bazman. »', '« Les acheteurs nous examinent en ce moment. Ils veulent voir une livraison à l’heure. »'],
        ['"אִם נְאַחֵר, זֶה לֹא יְבַטֵּל אֶת הָעִסְקָה. זֶה יְשַׁנֶּה אֶת הַמְּחִיר."', '« im neakher, zé lo yevatel et haïska. zé yeshané et hamkhir. »', '« Si nous sommes en retard, ça n’annulera pas l’affaire. Ça changera le prix. »'],
        ['"וּמְחִיר נָמוּךְ יוֹתֵר אוֹמֵר פָּחוֹת מִשְׂרוֹת."', '« oumkhir namoukh yoter omer pakhot misrot. »', '« Et un prix plus bas veut dire moins de postes. »'],
        ['בַּחֶדֶר הָיוּ אַרְבָּעִים וּשְׁנַיִם אֲנָשִׁים וְאַף אֶחָד לֹא זָז.', 'bakhéder hayou arbaim oushnayim anashim veaf ekhad lo zaz.', 'Dans la salle il y avait quarante-deux personnes et personne n’a bougé.'],
        ['זֶה לֹא הָיָה אִיּוּם. יוֹנָתָן הוּא בֶּן אָדָם הָגוּן.', 'zé lo haya iyoum. Yonatan hou ben adam hagoun.', 'Ce n’était pas une menace. Yonatan est quelqu’un de correct.'],
        ['הוּא פָּשׁוּט אָמַר לָנוּ אֶת הָאֱמֶת, וְזֶה הָיָה גָּרוּעַ יוֹתֵר.', 'hou pashout amar lanou et haémet, vezé haya garoua yoter.', 'Il nous a simplement dit la vérité, et c’était pire.'],
        ['אַחֲרֵי הַיְשִׁיבָה נִגַּשׁ אֵלַי רָן, רֹאשׁ צֶוֶת הַפִּתּוּחַ.', 'akharei hayeshiva nigash elai Ran, rosh tsévet hapitouakh.', 'Après la réunion, Ran, le chef de l’équipe de développement, est venu me voir.'],
        ['רָן בֶּן אַרְבָּעִים וָשֵׁשׁ, שְׁלוֹשָׁה יְלָדִים, וּמַשְׁכַּנְתָּא בְּמוֹדִיעִין.', 'Ran ben arbaim vashesh, shlosha yeladim, oumashkanta beModiin.', 'Ran a quarante-six ans, trois enfants, et un crédit immobilier à Modiine.'],
        ['הוּא שָׁאַל, בְּלִי לְחַיֵּךְ: "יֵשׁ לָךְ מַשֶּׁהוּ פָּתוּחַ?"', 'hou shaal, bli lekhayekh : « yesh lakh mashéhou patouakh ? »', 'Il a demandé, sans sourire : « Tu as quelque chose d’ouvert ? »'],
        ['אָמַרְתִּי שֶׁיֵּשׁ שְׁלוֹשָׁה בָּאגִים קְטַנִּים וְשֶׁכֻּלָּם יְתֻקְּנוּ הַשָּׁבוּעַ.', 'amarti sheyesh shlosha baguim ktanim vesheh-koulam yetoukenou hashavoua.', 'J’ai dit qu’il y avait trois petits bugs et que tous seraient corrigés cette semaine.'],
        ['הוּא נָשַׁם וְאָמַר: "יוֹפִי. בּוֹאִי נִסְגֹּר אֶת זֶה בְּשֶׁקֶט."', 'hou nasham veamar : « yofi. boi nisgor et zé beshéket. »', 'Il a respiré et a dit : « Parfait. Fermons ça tranquillement. »'],
        ['"בְּשֶׁקֶט" זֹאת מִלָּה שֶׁאֲנִי שׁוֹמַעַת הַרְבֵּה בַּחֹדֶשׁ הָאַחֲרוֹן.', '« beshéket » zot mila sheani shomaat harbé bakhodesh haakharon.', '« Tranquillement » est un mot que j’entends beaucoup depuis un mois.'],
        ['חָזַרְתִּי לַשֻּׁלְחָן וְהִמְשַׁכְתִּי לִבְדֹּק.', 'khazarti lashoulkhan vehimshakhti livdok.', 'Je suis retournée à mon bureau et j’ai continué à tester.'],
        ['בְּאַרְבַּע אַחַר הַצָּהֳרַיִם סִיַּמְתִּי אֶת הַבְּדִיקוֹת הָאוֹטוֹמָטִיּוֹת. הַכֹּל עָבַר.', 'bearba akhar hatsohorayim siyamti et habdikot haotomatiyot. hakol avar.', 'À quatre heures de l’après-midi j’ai fini les tests automatiques. Tout est passé.'],
        ['נִשְׁאֲרוּ רַק הַבְּדִיקוֹת שֶׁלִּי, אֵלֶּה שֶׁאֲנִי עוֹשָׂה לְאַט.', 'nisharou rak habdikot sheli, élé sheani ossa leat.', 'Il ne restait que mes tests à moi, ceux que je fais lentement.']
      ],
      quiz: [
        { q: 'Que dit Yonatan sur un retard ?', opts: ['Il ne tuerait pas l’affaire mais ferait baisser le prix, donc le nombre de postes', 'Il annulerait tout', 'Il n’aurait aucune importance'], a: 0 },
        { q: 'Que demande Ran à Hila ?', opts: ['Si elle a quelque chose d’ouvert', 'De travailler le week-end', 'De parler aux acheteurs'], a: 0 },
        { q: 'Quel mot Hila entend-elle beaucoup ?', opts: ['« Tranquillement »', '« Urgent »', '« Impossible »'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'Il a été décidé', titreHe: 'הֻחְלַט',
      phrases: [
        ['בְּיוֹם שְׁלִישִׁי נִשְׁלַח מֵיְל לְכָל הָעוֹבְדִים, בְּעִבְרִית וּבְאַנְגְּלִית.', 'beyom shlishi nishlakh meil lekhol haovdim, beïvrit ouveanglit.', 'Mardi un courriel a été envoyé à tous les employés, en hébreu et en anglais.'],
        ['הַכּוֹתֶרֶת הָיְתָה: "עִדְכּוּן בְּנוֹשֵׂא הַמִּבְנֶה הָאִרְגּוּנִי".', 'hakotéret hayta : « idkoun benossé hamivné haïrgouni ».', 'Le titre était : « Mise à jour concernant la structure organisationnelle ».'],
        ['כְּשֶׁכּוֹתֶרֶת נִשְׁמַעַת כָּכָה, הַתֹּכֶן אַף פַּעַם לֹא טוֹב.', 'kshe-kotéret nishmaat kakha, hatokhen af paam lo tov.', 'Quand un titre sonne comme ça, le contenu n’est jamais bon.'],
        ['בַּמֵּיְל הָיָה כָּתוּב: "הֻחְלַט עַל אִחוּד שֶׁל מִסְפַּר תַּפְקִידִים."', 'bameil haya katouv : « houkhlat al ikhoud shel mispar tafkidim. »', 'Dans le courriel il était écrit : « Il a été décidé de fusionner un certain nombre de postes. »'],
        ['שִׂמְתִּי לֵב שֶׁכָּתוּב "הֻחְלַט" וְלֹא "הֶחְלַטְנוּ".', 'samti lev shekatouv « houkhlat » veló « hekhlatnou ».', 'J’ai remarqué qu’il était écrit « il a été décidé » et non « nous avons décidé ».'],
        ['בְּעִבְרִית אֶפְשָׁר לְהַגִּיד דְּבָרִים בְּלִי לְהַגִּיד מִי עָשָׂה אוֹתָם.', 'beïvrit efshar lehaguid dvarim bli lehaguid mi assa otam.', 'En hébreu on peut dire des choses sans dire qui les a faites.'],
        ['זֶה שִׁמּוּשִׁי מְאוֹד בְּמֵילִים שֶׁל חֲבָרוֹת.', 'zé shimoushi meod bemeilim shel khavarot.', 'C’est très pratique dans les courriels d’entreprise.'],
        ['הַמֵּיְל אָמַר שֶׁהַהַחְלָטוֹת יִתְקַבְּלוּ עַד סוֹף הַחֹדֶשׁ.', 'hameil amar shehahakhlatot yitkablou ad sof hakhodesh.', 'Le courriel disait que les décisions seraient prises d’ici la fin du mois.'],
        ['וְשֶׁהַהַנְהָלָה מַעֲרִיכָה מְאוֹד אֶת הַמַּאֲמָץ שֶׁל הַצְּוָתִים.', 'veshehahanhala maarikha meod et hamaamats shel hatsvatim.', 'Et que « la direction apprécie beaucoup l’effort des équipes ».'],
        ['בַּמִּטְבָּחוֹן, בַּהַפְסָקָה, מָנוּ אֶת הַשֵּׁמוֹת.', 'bamitbakhon, bahafsaka, manou et hashemot.', 'Dans la cuisine, à la pause, on a compté les noms.'],
        ['שְׁתֵּי בּוֹדְקוֹת. שְׁלוֹשָׁה מְפַתְּחִים. כָּל הַצֶּוֶת שֶׁל הַתְּמִיכָה.', 'shtei bodkot. shlosha mefatkhim. kol hatsévet shel hatmikha.', 'Deux testeuses. Trois développeurs. Toute l’équipe du support.'],
        ['אֲנִי אַחַת מִשְּׁתֵּי הַבּוֹדְקוֹת.', 'ani akhat mishtei habodkot.', 'Je suis l’une des deux testeuses.'],
        ['הַשְּׁנִיָּה, נוֹעָה, בַּת עֶשְׂרִים וְאַרְבַּע, הִתְקַבְּלָה לִפְנֵי שִׁבְעָה חֳדָשִׁים.', 'hashniya, Noa, bat esrim vearba, hitkabla lifnei shiv-a khodashim.', 'L’autre, Noa, vingt-quatre ans, a été embauchée il y a sept mois.'],
        ['הִיא שָׁאֲלָה אוֹתִי אִם לְדַעְתִּי צָרִיךְ לְהַתְחִיל לְחַפֵּשׂ.', 'hi shaala oti im ledati tsarikh lehatkhil lekhapes.', 'Elle m’a demandé si selon moi il fallait commencer à chercher.'],
        ['אָמַרְתִּי שֶׁכֵּן, כִּי זֶה מָה שֶׁאֲנִי הָיִיתִי רוֹצָה שֶׁיַּגִּידוּ לִי.', 'amarti sheken, ki zé ma sheani hayiti rotsa sheyaguidou li.', 'J’ai dit oui, parce que c’est ce que j’aurais voulu qu’on me dise.'],
        ['בָּעֶרֶב הִתְקַשַּׁרְתִּי לְאַבָּא, כְּמוֹ בְּכָל יוֹם שְׁלִישִׁי.', 'baérev hitkasharti leaba, kmo bekhol yom shlishi.', 'Le soir j’ai appelé papa, comme chaque mardi.'],
        ['הוּא בֶּן שִׁשִּׁים וּשְׁמוֹנֶה וְגָר לְבַד בְּפֶתַח תִּקְוָה מֵאָז שֶׁאִמָּא נִפְטְרָה.', 'hou ben shishim ushmoné vegar levad bePétakh Tikva meaz sheima niftera.', 'Il a soixante-huit ans et vit seul à Petah Tikva depuis la mort de maman.'],
        ['סִפַּרְתִּי לוֹ עַל הַמֵּיְל, וְהוּא שָׁתַק הַרְבֵּה זְמַן.', 'siparti lo al hameil, vehou shatak harbé zman.', 'Je lui ai parlé du courriel, et il s’est tu longtemps.'],
        ['אַחַר כָּךְ הוּא אָמַר: "בְּאַלְפַּיִם וָשֶׁבַע שָׁלַחְתִּי מֵיְל כָּזֶה לְשִׁשָּׁה אֲנָשִׁים."', 'akhar kakh hou amar : « bealpayim vashéva shalakhti meil kazé leshisha anashim. »', 'Puis il a dit : « En deux mille sept j’ai envoyé un courriel comme ça à six personnes. »'],
        ['"וְגַם אֲנִי כָּתַבְתִּי הֻחְלַט," הוּא אָמַר. "זֶה הַדָּבָר הֲכִי פַּחְדָנִי שֶׁעָשִׂיתִי."', '« vegam ani katavti houkhlat, » hou amar. « zé hadavar hakhi pakhdani sheassiti. »', '« Et moi aussi j’ai écrit "il a été décidé" », a-t-il dit. « C’est la chose la plus lâche que j’aie faite. »']
      ],
      quiz: [
        { q: 'Que remarque Hila dans le courriel ?', opts: ['Il dit « il a été décidé » et non « nous avons décidé »', 'Il est écrit seulement en anglais', 'Il nomme les personnes licenciées'], a: 0 },
        { q: 'Combien y a-t-il de testeuses dans l’équipe ?', opts: ['Deux : Hila et Noa', 'Une seule', 'Quatre'], a: 0 },
        { q: 'Que dit le père de Hila ?', opts: ['Qu’il a écrit le même mot en 2007 et que c’est sa pire lâcheté', 'Qu’elle doit démissionner', 'Qu’il ne comprend pas'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'Quarante noms', titreHe: 'אַרְבָּעִים שֵׁמוֹת',
      phrases: [
        ['בְּיוֹם רְבִיעִי הֵבִיאוּ לַמִּשְׂרָד שְׁנֵי אֲנָשִׁים מִבּוֹסְטוֹן.', 'beyom revi-i heviou lamisrad shnei anashim miBoston.', 'Mercredi deux personnes de Boston sont venues au bureau.'],
        ['אֶחָד הָיָה בָּחוּר צָעִיר עִם מַחְשֵׁב קָטָן, וְהַשֵּׁנִי הָיָה מְבֻגָּר וְשָׁתַק.', 'ekhad haya bakhour tsair im makhshev katan, vehasheni haya mevougar veshatak.', 'L’un était un jeune homme avec un petit ordinateur, l’autre était plus âgé et se taisait.'],
        ['הֵם יָשְׁבוּ בַּחֶדֶר הַגָּדוֹל כָּל הַיּוֹם וְקָרְאוּ לַאֲנָשִׁים אֶחָד אֶחָד.', 'hem yashvou bakhéder hagadol kol hayom vekarou laanashim ekhad ekhad.', 'Ils se sont assis dans la grande salle toute la journée et ont appelé les gens un par un.'],
        ['קָרְאוּ לָזֶה "שִׂיחַת הֶכֵּרוּת", אֲבָל כֻּלָּם הֵבִינוּ מָה זֶה.', 'karou lazé « sikhat hekérout », aval koulam hevinou ma zé.', 'Ils ont appelé ça « entretien de connaissance », mais tout le monde a compris ce que c’était.'],
        ['אוֹתִי קָרְאוּ בְּאַחַת עֶשְׂרֵה וְעֶשְׂרִים, לְעֶשְׂרִים דַּקּוֹת.', 'oti karou beakhat esré veesrim, leesrim dakot.', 'Moi, on m’a appelée à onze heures vingt, pour vingt minutes.'],
        ['שָׁאֲלוּ אוֹתִי כַּמָּה בְּדִיקוֹת אוֹטוֹמָטִיּוֹת יֵשׁ וְכַמָּה זְמַן לוֹקֵחַ סִבּוּב מָלֵא.', 'shaalou oti kama bdikot otomatiyot yesh vekama zman lokéakh sivouv malé.', 'Ils m’ont demandé combien il y a de tests automatiques et combien de temps prend un tour complet.'],
        ['עָנִיתִי בְּדִיּוּק, כִּי אֵלֶּה מִסְפָּרִים שֶׁאֲנִי יוֹדַעַת בְּעַל פֶּה.', 'aniti bediyouk, ki élé misparim sheani yodaat beal pé.', 'J’ai répondu précisément, parce que ce sont des chiffres que je connais par cœur.'],
        ['הַבָּחוּר הַצָּעִיר כָּתַב, וְהַמְּבֻגָּר הִסְתַּכֵּל עָלַי.', 'habakhour hatsair katav, vehamvougar histakel alai.', 'Le jeune écrivait, et le plus âgé me regardait.'],
        ['בַּסּוֹף הוּא שָׁאַל שְׁאֵלָה אַחַת: "מָה הַדָּבָר הַכִּי מְסֻכָּן בַּמַּעֲרֶכֶת?"', 'basof hou shaal sheela akhat : « ma hadavar hakhi messoukan bamaarékhet ? »', 'À la fin il a posé une seule question : « Quelle est la chose la plus dangereuse dans le système ? »'],
        ['זֹאת שְׁאֵלָה טוֹבָה, וְאַף אֶחָד בַּחֶבְרָה לֹא שָׁאַל אוֹתִי אוֹתָהּ מֵעוֹלָם.', 'zot sheela tova, veaf ekhad bakhevra lo shaal oti ota meolam.', 'C’est une bonne question, et personne dans la société ne me l’a jamais posée.'],
        ['אָמַרְתִּי: "הַחֵלֶק שֶׁמְּחַשֵּׁב מִנּוּן לְפִי מִשְׁקָל, כִּי אִם הוּא טוֹעֶה אַף אֶחָד לֹא רוֹאֶה."', 'amarti : « hakhélek shemekhashev minoun lefi mishkal, ki im hou toé af ekhad lo roé. »', 'J’ai dit : « La partie qui calcule la dose selon le poids, parce que si elle se trompe personne ne le voit. »'],
        ['הוּא הִנְהֵן וְלֹא אָמַר כְּלוּם, וְאַחַר כָּךְ אָמַר תּוֹדָה.', 'hou hinhen veló amar kloum, veakhar kakh amar toda.', 'Il a hoché la tête et n’a rien dit, puis il a dit merci.'],
        ['יָצָאתִי מֵהַחֶדֶר וְנוֹעָה חִכְּתָה בַּמִּסְדְּרוֹן.', 'yatsati mehakhéder veNoa khikta bamisdéron.', 'Je suis sortie de la salle et Noa attendait dans le couloir.'],
        ['הִיא שָׁאֲלָה אֵיךְ הָיָה, וְאָמַרְתִּי שֶׁהָיָה בְּסֵדֶר.', 'hi shaala eikh haya, veamarti shehaya beséder.', 'Elle a demandé comment ça s’était passé, et j’ai dit que c’était bien.'],
        ['בַּשָּׁעָה חָמֵשׁ הִסְתַּיְּמוּ הַשִּׂיחוֹת וְהַשְּׁנַיִם הָלְכוּ.', 'bashaa khamesh histayemou hassikhot vehashnayim halkhou.', 'À cinq heures les entretiens se sont terminés et les deux sont partis.'],
        ['רָן אָמַר לִי שֶׁשָּׁמַע שֶׁהֵם מְדַבְּרִים עַל אַרְבָּעִים שֵׁמוֹת.', 'Ran amar li sheshama shehem medabrim al arbaim shemot.', 'Ran m’a dit qu’il avait entendu qu’ils parlaient de quarante noms.'],
        ['אַרְבָּעִים מִתּוֹךְ אַרְבָּעִים וּשְׁמוֹנָה.', 'arbaim mitokh arbaim ushmona.', 'Quarante sur quarante-huit.'],
        ['שָׁאַלְתִּי אוֹתוֹ אִם הוּא בָּטוּחַ, וְהוּא אָמַר שֶׁלֹּא, וְשֶׁלֹּא אַגִּיד לְאַף אֶחָד.', 'shaalti oto im hou batouakh, vehou amar sheló, vesheló aguid leaf ekhad.', 'Je lui ai demandé s’il était sûr, et il a dit non, et de ne le dire à personne.'],
        ['חָזַרְתִּי הַבַּיְתָה בְּשֶׁבַע וְלֹא אָכַלְתִּי אֲרוּחַת עֶרֶב.', 'khazarti habayta beshéva veló akhalti aroukhat érev.', 'Je suis rentrée à sept heures et je n’ai pas dîné.'],
        ['נִשְׁאֲרוּ חֲמִשָּׁה יָמִים עַד הַשִּׁחְרוּר, וְלִי נִשְׁאֲרוּ אַרְבָּעִים בְּדִיקוֹת.', 'nisharou khamisha yamim ad hashikhrour, veli nisharou arbaim bdikot.', 'Il restait cinq jours avant la livraison, et à moi quarante tests.'],
      ],
      quiz: [
        { q: 'Que sont les « entretiens de connaissance » ?', opts: ['Des entretiens des acheteurs avec chaque employé', 'Une formation', 'Une fête d’équipe'], a: 0 },
        { q: 'Quelle question l’Américain le plus âgé pose-t-il ?', opts: ['Quelle est la chose la plus dangereuse dans le système', 'Combien elle gagne', 'Depuis quand elle travaille là'], a: 0 },
        { q: 'Combien de noms Ran a-t-il entendus ?', opts: ['Quarante sur quarante-huit', 'Six', 'Aucun'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'L’imprimerie de mon père', titreHe: 'בֵּית הַדְּפוּס שֶׁל אַבָּא',
      phrases: [
        ['בְּיוֹם חֲמִישִׁי בָּעֶרֶב נָסַעְתִּי לְפֶתַח תִּקְוָה.', 'beyom khamishi baérev nassati lePétakh Tikva.', 'Jeudi soir je suis allée à Petah Tikva.'],
        ['אַבָּא בִּשֵּׁל מָרָק, כִּי זֶה הַדָּבָר הַיָּחִיד שֶׁהוּא יוֹדֵעַ לְבַשֵּׁל.', 'aba bishel marak, ki zé hadavar hayakhid shehou yodéa levashel.', 'Papa avait fait une soupe, parce que c’est la seule chose qu’il sache cuisiner.'],
        ['בֵּית הַדְּפוּס שֶׁלּוֹ נִסְגַּר בְּאַלְפַּיִם וָתֵשַׁע, אַחֲרֵי שְׁלוֹשִׁים וְאַחַת שָׁנִים.', 'beit hadfous shelo nisgar bealpayim vatésha, akharei shloshim veakhat shanim.', 'Son imprimerie a fermé en deux mille neuf, après trente et un ans.'],
        ['הוּא פָּתַח אוֹתוֹ בְּגִיל עֶשְׂרִים, אַחֲרֵי הַצָּבָא, עִם הֶלְוָאָה.', 'hou patakh oto beguil esrim, akharei hatsava, im halvaa.', 'Il l’avait ouverte à vingt ans, après l’armée, avec un prêt.'],
        ['הִדְפִּיסוּ שָׁם הַכֹּל: הַזְמָנוֹת לַחֲתֻנּוֹת, תַּפְרִיטִים, סְפָרִים קְטַנִּים.', 'hidpissou sham hakol : hazmanot lakhatounot, tafritim, sfarim ktanim.', 'On y imprimait de tout : faire-part de mariage, menus, petits livres.'],
        ['בְּשָׁנִים הַטּוֹבוֹת עָבְדוּ אֶצְלוֹ אַחַד עָשָׂר אֲנָשִׁים.', 'beshanim hatovot avdou etslo akhad asar anashim.', 'Dans les bonnes années, onze personnes travaillaient chez lui.'],
        ['בְּאַלְפַּיִם וָשֶׁבַע הוּא פִּטֵּר שִׁשָּׁה, וּבְאַלְפַּיִם וָתֵשַׁע אֶת הָאַחֲרוֹנִים.', 'bealpayim vashéva hou piter shisha, ouvealpayim vatésha et haakhronim.', 'En deux mille sept il en a licencié six, et en deux mille neuf les derniers.'],
        ['אֲנִי זוֹכֶרֶת אֶת הַשָּׁנִים הָאֵלֶּה כִּי הָיִיתִי בַּת שְׁתֵּים עֶשְׂרֵה וְאַרְבַּע עֶשְׂרֵה.', 'ani zokhéret et hashanim haélé ki hayiti bat shteim esré vearba esré.', 'Je me souviens de ces années parce que j’avais douze ans et quatorze ans.'],
        ['זֶה לֹא הָיָה בִּגְלַל הַמַּשְׁבֵּר. זֶה הָיָה בִּגְלַל שֶׁאֲנָשִׁים הִפְסִיקוּ לְהַדְפִּיס.', 'zé lo haya biglal hamashber. zé haya biglal she-anashim hifsikou lehadpis.', 'Ce n’était pas à cause de la crise. C’était parce que les gens ont arrêté d’imprimer.'],
        ['שָׁאַלְתִּי אוֹתוֹ בָּעֶרֶב הַהוּא עַל הַמֵּיְל שֶׁהוּא שָׁלַח בְּאַלְפַּיִם וָשֶׁבַע.', 'shaalti oto baérev hahou al hameil shehou shalakh bealpayim vashéva.', 'Ce soir-là je l’ai interrogé sur le courriel qu’il avait envoyé en deux mille sept.'],
        ['הוּא אָמַר שֶׁהוּא כָּתַב אוֹתוֹ בַּלַּיְלָה וְשָׁלַח אוֹתוֹ בְּשֵׁשׁ בַּבֹּקֶר.', 'hou amar shehou katav oto balaila veshalakh oto beshesh baboker.', 'Il a dit qu’il l’avait écrit la nuit et envoyé à six heures du matin.'],
        ['"כְּדֵי שֶׁלֹּא אֶצְטָרֵךְ לִרְאוֹת אֶת הַפָּנִים שֶׁלָּהֶם כְּשֶׁהֵם קוֹרְאִים."', '« kedei sheló etstarekh lirot et hapanim shelahem kshehem korim. »', '« Pour ne pas avoir à voir leurs visages pendant qu’ils lisent. »'],
        ['"וְאַחַר כָּךְ?" שָׁאַלְתִּי.', '« veakhar kakh ? » shaalti.', '« Et après ? » ai-je demandé.'],
        ['"אַחַר כָּךְ הֵם בָּאוּ בְּשֶׁבַע וָרֶבַע וְכֻלָּנוּ עָבַדְנוּ עוֹד יוֹם שָׁלֵם יַחַד."', '« akhar kakh hem baou beshéva varéva vekoulanou avadnou od yom shalem yakhad. »', '« Après ils sont arrivés à sept heures et quart et nous avons tous travaillé encore une journée entière ensemble. »'],
        ['סִפַּרְתִּי לוֹ עַל הַלַּחַץ בַּחֶבְרָה וְעַל מָה שֶׁיּוֹנָתָן אָמַר.', 'siparti lo al halakhats bakhevra veal ma sheYonatan amar.', 'Je lui ai parlé de la pression dans la société et de ce que Yonatan avait dit.'],
        ['הוּא שָׁאַל שְׁאֵלָה אַחַת: "וְהַתּוֹכְנָה בְּסֵדֶר?"', 'hou shaal sheela akhat : « vehatokhna beséder ? »', 'Il a posé une seule question : « Et le logiciel va bien ? »'],
        ['אָמַרְתִּי שֶׁכֵּן, שֶׁעַד עַכְשָׁו הַכֹּל עָבַר.', 'amarti sheken, shead akhshav hakol avar.', 'J’ai dit que oui, que jusqu’à maintenant tout passait.'],
        ['"אָז אֵין לָךְ בְּעָיָה," הוּא אָמַר, וְהִגִּישׁ לִי עוֹד מָרָק.', '« az ein lakh beaya, » hou amar, vehiguish li od marak.', '« Alors tu n’as pas de problème », a-t-il dit, et il m’a resservi de la soupe.'],
        ['לִפְנֵי שֶׁנָּסַעְתִּי הוּא נָתַן לִי מַשֶּׁהוּ קָטָן, עָטוּף בִּנְיָר.', 'lifnei shenassati hou natan li mashéhou katan, atouf benyar.', 'Avant mon départ il m’a donné quelque chose de petit, enveloppé dans du papier.'],
        ['"תִּפְתְּחִי בַּבַּיִת," הוּא אָמַר. "זֶה מִבֵּית הַדְּפוּס."', '« tiftekhi babayit, » hou amar. « zé mibeit hadfous. »', '« Tu l’ouvriras chez toi », a-t-il dit. « Ça vient de l’imprimerie. »']
      ],
      quiz: [
        { q: 'Pourquoi l’imprimerie a-t-elle fermé ?', opts: ['Parce que les gens ont arrêté d’imprimer', 'À cause d’un incendie', 'Parce qu’il a pris sa retraite'], a: 0 },
        { q: 'Pourquoi avait-il envoyé son courriel à six heures du matin ?', opts: ['Pour ne pas voir les visages pendant la lecture', 'Pour partir en voyage', 'Parce qu’il travaillait la nuit'], a: 0 },
        { q: 'Quelle est sa seule question à Hila ?', opts: ['« Et le logiciel va bien ? »', '« Combien tu gagnes ? »', '« Tu vas démissionner ? »'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'Les lettres de plomb', titreHe: 'אוֹתִיּוֹת הָעוֹפֶרֶת',
      phrases: [
        ['פָּתַחְתִּי אֶת הַחֲבִילָה בַּבַּיִת, בְּאַחַת עֶשְׂרֵה בַּלַּיְלָה.', 'patakhti et hakhavila babayit, beakhat esré balaila.', 'J’ai ouvert le paquet chez moi, à onze heures du soir.'],
        ['בִּפְנִים הָיוּ שָׁלוֹשׁ אוֹתִיּוֹת עוֹפֶרֶת מִבֵּית הַדְּפוּס הַיָּשָׁן.', 'bifnim hayou shalosh otiyot oféret mibeit hadfous hayashan.', 'Dedans il y avait trois lettres en plomb de l’ancienne imprimerie.'],
        ['ה׳, י׳, ל׳ — הָאוֹתִיּוֹת הָרִאשׁוֹנוֹת שֶׁל הַשֵּׁם שֶׁלִּי.', 'hé, youd, lamed — haotiyot harishonot shel hashem sheli.', 'Hé, youd, lamed — les premières lettres de mon nom.'],
        ['הֵן כְּבֵדוֹת מְאוֹד, הַרְבֵּה יוֹתֵר מִמָּה שֶׁאֶפְשָׁר לַחְשֹׁב.', 'hen kvedot meod, harbé yoter mima sheefshar lakhshov.', 'Elles sont très lourdes, bien plus qu’on ne pourrait le croire.'],
        ['כְּשֶׁהָיִיתִי יַלְדָּה הָיִיתִי בָּאָה לַדְּפוּס בְּיוֹם שִׁשִּׁי אַחַר הַצָּהֳרַיִם.', 'kshehayiti yalda hayiti baa ladfous beyom shishi akhar hatsohorayim.', 'Quand j’étais petite je venais à l’imprimerie le vendredi après-midi.'],
        ['אַבָּא הָיָה נוֹתֵן לִי לְסַדֵּר אוֹתִיּוֹת בְּקֻפְסָה, וְזֶה הָיָה מִשְׂחָק.', 'aba haya noten li lessader otiyot bekoupsa, vezé haya miskhak.', 'Papa me laissait ranger des lettres dans une boîte, et c’était un jeu.'],
        ['רַק הַרְבֵּה אַחַר כָּךְ הֵבַנְתִּי שֶׁזֹּאת הָיְתָה עֲבוֹדָה אֲמִתִּית שֶׁעָשִׂיתִי בְּחִנָּם.', 'rak harbé akhar kakh hevanti shezot hayta avoda amitit sheassiti bekhinam.', 'Ce n’est que bien plus tard que j’ai compris que c’était un vrai travail que je faisais gratuitement.'],
        ['בִּדְפוּס עוֹפֶרֶת אִי אֶפְשָׁר לְתַקֵּן אַחֲרֵי שֶׁהִדְפַּסְתָּ.', 'bidfous oféret i efshar letaken akharei shehidpasta.', 'Dans l’imprimerie au plomb on ne peut pas corriger après avoir imprimé.'],
        ['אֶלֶף דַּפִּים מֻדְפָּסִים עִם טָעוּת הֵם אֶלֶף דַּפִּים לַפַּח.', 'élef dapim moudpassim im taout hem élef dapim lapakh.', 'Mille pages imprimées avec une faute, c’est mille pages à la poubelle.'],
        ['לָכֵן בַּדְּפוּס בּוֹדְקִים אַרְבַּע פְּעָמִים לִפְנֵי שֶׁמַּתְחִילִים.', 'lakhen badfous bodkim arba peamim lifnei shematkhilim.', 'C’est pourquoi en imprimerie on vérifie quatre fois avant de commencer.'],
        ['אַבָּא קָרָא לָזֶה "הַבְּדִיקָה הָרְבִיעִית", וְהִיא הָיְתָה תָּמִיד שֶׁלּוֹ.', 'aba kara lazé « habdika harvi-it », vehi hayta tamid shelo.', 'Papa appelait ça « la quatrième vérification », et c’était toujours la sienne.'],
        ['פַּעַם אַחַת, בְּאַלְפַּיִם וּשְׁמוֹנֶה, הוּא לֹא עָשָׂה אוֹתָהּ.', 'paam akhat, bealpayim ushmoné, hou lo assa ota.', 'Une fois, en deux mille huit, il ne l’a pas faite.'],
        ['הִדְפִּיסוּ אַרְבַּע מֵאוֹת הַזְמָנוֹת לַחֲתֻנָּה עִם תַּאֲרִיךְ לֹא נָכוֹן.', 'hidpissou arba meot hazmanot lakhatouna im taarikh lo nakhon.', 'On a imprimé quatre cents faire-part de mariage avec une date fausse.'],
        ['הַחֲתֻנָּה הָיְתָה בְּעוֹד תִּשְׁעָה יָמִים.', 'hakhatouna hayta beod tish-a yamim.', 'Le mariage était dans neuf jours.'],
        ['הוּא הִדְפִּיס אֶת הַכֹּל מֵחָדָשׁ בְּלַיְלָה אֶחָד, עַל חֶשְׁבּוֹנוֹ.', 'hou hidpis et hakol mekhadash belaila ekhad, al kheshbono.', 'Il a tout réimprimé en une nuit, à ses frais.'],
        ['זֶה עָלָה לוֹ קְצָת פָּחוֹת מִמַּשְׂכֹּרֶת חֹדֶשׁ שֶׁל עוֹבֵד.', 'zé ala lo ktsat pakhot mimaskoret khodesh shel oved.', 'Ça lui a coûté un peu moins qu’un mois de salaire d’un employé.'],
        ['אִמָּא כָּעֲסָה עָלָיו שָׁבוּעַ שָׁלֵם.', 'ima kaassa alav shavoua shalem.', 'Maman lui en a voulu une semaine entière.'],
        ['הוּא אָמַר לָהּ מִשְׁפָּט שֶׁשָּׁמַעְתִּי מֵהַחֶדֶר שֶׁלִּי, וְלֹא שָׁכַחְתִּי אוֹתוֹ.', 'hou amar la mishpat sheshamati mehakhéder sheli, veló shakhakhti oto.', 'Il lui a dit une phrase que j’ai entendue depuis ma chambre, et que je n’ai pas oubliée.'],
        ['"אֲנִי לֹא מוֹסֵר דָּבָר לֹא נָכוֹן. זֶה כָּל מָה שֶׁיֵּשׁ לִי."', '« ani lo mosser davar lo nakhon. zé kol ma sheyesh li. »', '« Je ne livre pas une chose fausse. C’est tout ce que j’ai. »'],
        ['שַׂמְתִּי אֶת שְׁלוֹשׁ הָאוֹתִיּוֹת עַל הַשֻּׁלְחָן וְהָלַכְתִּי לִישֹׁן.', 'samti et shalosh haotiyot al hashoulkhan vehalakhti lishon.', 'J’ai posé les trois lettres sur la table et je suis allée me coucher.']
      ],
      quiz: [
        { q: 'Que contenait le paquet ?', opts: ['Trois lettres de plomb aux initiales de son nom', 'Une photo', 'De l’argent'], a: 0 },
        { q: 'Qu’est-ce que « la quatrième vérification » ?', opts: ['Le dernier contrôle avant de lancer l’impression, que faisait le père', 'Un contrôle fiscal', 'Un test du logiciel'], a: 0 },
        { q: 'Quelle phrase Hila n’a-t-elle pas oubliée ?', opts: ['« Je ne livre pas une chose fausse »', '« L’argent passe avant tout »', '« Personne ne le saura »'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Ce qu’on garde', titreHe: 'מָה שֶׁשּׁוֹמְרִים',
      phrases: [
        ['בְּיוֹם רִאשׁוֹן נִשְׁאֲרוּ שְׁלוֹשָׁה יָמִים עַד הַשִּׁחְרוּר.', 'beyom rishon nisharou shlosha yamim ad hashikhrour.', 'Dimanche il restait trois jours avant la livraison.'],
        ['הִגַּעְתִּי בְּשֶׁבַע וָחֵצִי, לִפְנֵי כֻּלָּם, כִּי רָצִיתִי שֶׁקֶט.', 'higati beshéva vakhétsi, lifnei koulam, ki ratsiti shéket.', 'Je suis arrivée à sept heures et demie, avant tout le monde, parce que je voulais du calme.'],
        ['נִשְׁאֲרוּ לִי שְׁתֵּים עֶשְׂרֵה בְּדִיקוֹת יְדָנִיּוֹת, וְהֵן הַכְּבֵדוֹת.', 'nisharou li shteim esré bdikot yedaniyot, vehen hakvedot.', 'Il me restait douze tests manuels, et ce sont les lourds.'],
        ['הַבְּדִיקָה מִסְפַּר שְׁלוֹשִׁים וָשֶׁבַע נִקְרֵאת "מִשְׁקָל מִשְׁתַּנֶּה".', 'habdika mispar shloshim vashéva nikret « mishkal mishtané ».', 'Le test numéro trente-sept s’appelle « poids variable ».'],
        ['הִיא בּוֹדֶקֶת מָה קוֹרֶה כְּשֶׁמְּשַׁנִּים אֶת הַמִּשְׁקָל שֶׁל חוֹלֶה בְּאֶמְצַע טִפּוּל.', 'hi bodéket ma koré kshe-meshanim et hamishkal shel kholé beemtsa tipoul.', 'Il teste ce qui se passe quand on change le poids d’un patient au milieu d’un traitement.'],
        ['זֶה קוֹרֶה בִּמְצִיאוּת: יְלָדִים, אֲנָשִׁים אַחֲרֵי נִתּוּחַ, חוֹלִים קָשִׁים.', 'zé koré bimtsiout : yeladim, anashim akharei nitouakh, kholim kashim.', 'Ça arrive dans la réalité : des enfants, des gens après une opération, des malades graves.'],
        ['הֵרַצְתִּי אֶת הַבְּדִיקָה בַּדֶּרֶךְ הָרְגִילָה וְהִיא עָבְרָה.', 'heratsti et habdika badérekh harguila vehi avra.', 'J’ai lancé le test de la manière habituelle et il est passé.'],
        ['אַחַר כָּךְ עָשִׂיתִי מַשֶּׁהוּ שֶׁלֹּא כָּתוּב בְּשׁוּם מָקוֹם.', 'akhar kakh assiti mashéhou sheló katouv beshoum makom.', 'Puis j’ai fait quelque chose qui n’est écrit nulle part.'],
        ['שִׁנִּיתִי אֶת הַמִּשְׁקָל, וּמִיָּד אַחֲרֵי זֶה סָגַרְתִּי אֶת הַחַלּוֹן בְּלִי לִשְׁמֹר.', 'shiniti et hamishkal, oumiyad akharei zé sagarti et hakhalon bli lishmor.', 'J’ai changé le poids, et tout de suite après j’ai fermé la fenêtre sans enregistrer.'],
        ['זֶה מָה שֶׁאָחוֹת עֲיֵפָה עוֹשָׂה בְּאַרְבַּע לִפְנוֹת בֹּקֶר.', 'zé ma she-akhot ayefa ossa bearba lifnot boker.', 'C’est ce qu’une infirmière fatiguée fait à quatre heures du matin.'],
        ['פָּתַחְתִּי שׁוּב אֶת הַתִּיק שֶׁל הַחוֹלֶה וְהִסְתַּכַּלְתִּי עַל הַמִּנּוּן.', 'patakhti shouv et hatik shel hakholé vehistakalti al haminoun.', 'J’ai rouvert le dossier du patient et j’ai regardé la dose.'],
        ['הַמִּסְפָּר שֶׁהוֹפִיעַ בַּמָּסָךְ לֹא הָיָה הַמִּסְפָּר הַנָּכוֹן.', 'hamispar shehofia bamassakh lo haya hamispar hanakhon.', 'Le nombre affiché à l’écran n’était pas le bon nombre.'],
        ['הוּא הָיָה הַמִּנּוּן הֶחָדָשׁ, אֲבָל הַמִּשְׁקָל שֶׁנִּרְשַׁם הָיָה הַיָּשָׁן.', 'hou haya haminoun hekhadash, aval hamishkal shenirsham haya hayashan.', 'C’était la nouvelle dose, mais le poids enregistré était l’ancien.'],
        ['הִסְתַּכַּלְתִּי עַל הַמָּסָךְ עֶשְׂרִים שְׁנִיּוֹת בְּלִי לָזוּז.', 'histakalti al hamassakh esrim shniyot bli lazouz.', 'J’ai regardé l’écran vingt secondes sans bouger.'],
        ['אַחַר כָּךְ עָשִׂיתִי אֶת זֶה שׁוּב, וְקִבַּלְתִּי אֶת אוֹתָהּ תּוֹצָאָה.', 'akhar kakh assiti et zé shouv, vekibalti et ota totsaa.', 'Puis je l’ai refait, et j’ai obtenu le même résultat.'],
        ['עָשִׂיתִי אֶת זֶה שֶׁבַע פְּעָמִים. שֵׁשׁ פְּעָמִים זֶה קָרָה.', 'assiti et zé shéva peamim. shesh peamim zé kara.', 'Je l’ai fait sept fois. Six fois c’est arrivé.'],
        ['הַפַּעַם שֶׁבָּהּ זֶה לֹא קָרָה הִיא הַפַּעַם שֶׁבָּהּ חִכִּיתִי שְׁתֵּי שְׁנִיּוֹת יוֹתֵר.', 'hapaam shebá zé lo kara hi hapaam shebá khikiti shtei shniyot yoter.', 'La fois où ça n’est pas arrivé est celle où j’ai attendu deux secondes de plus.'],
        ['בְּמִלִּים אֲחֵרוֹת: הַבָּאג מוֹפִיעַ כְּשֶׁעוֹבְדִים מַהֵר.', 'bemilim akherot : habag mofia kshe-ovdim maher.', 'Autrement dit : le bug apparaît quand on travaille vite.'],
        ['כְּלוֹמַר בְּדִיּוּק כְּשֶׁהַמַּעֲרֶכֶת הֲכִי צְרִיכָה לַעֲבֹד.', 'klomar bediyouk kshehamaarékhet hakhi tsrikha laavod.', 'C’est-à-dire exactement quand le système a le plus besoin de fonctionner.'],
        ['הִסְתַּכַּלְתִּי עַל הַשָּׁעוֹן. הָיְתָה שָׁעָה שְׁמוֹנֶה וַחֲמִשִּׁים.', 'histakalti al hashaon. hayta shaa shmoné vakhamishim.', 'J’ai regardé l’heure. Il était huit heures cinquante.']
      ],
      quiz: [
        { q: 'Que teste le test trente-sept ?', opts: ['Ce qui se passe quand on change le poids en cours de traitement', 'La vitesse du système', 'La page d’accueil'], a: 0 },
        { q: 'Qu’a fait Hila en plus du test prévu ?', opts: ['Elle a fermé la fenêtre sans enregistrer, comme une infirmière fatiguée', 'Elle a redémarré le serveur', 'Elle a appelé l’hôpital'], a: 0 },
        { q: 'Quand le bug apparaît-il ?', opts: ['Quand on travaille vite', 'Quand on travaille lentement', 'Une fois sur cent'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Le bug', titreHe: 'הַבַּאג',
      phrases: [
        ['בְּתֵשַׁע וְרֶבַע כָּתַבְתִּי אֶת הַדּוּחַ, כְּמוֹ שֶׁצָּרִיךְ.', 'betésha veréva katavti et hadouakh, kmo shetsarikh.', 'À neuf heures et quart j’ai écrit le rapport, comme il faut.'],
        ['כָּתַבְתִּי אֶת הַשְּׁלַבִּים בְּדִיּוּק, כְּדֵי שֶׁכָּל אֶחָד יוּכַל לַחְזֹר עֲלֵיהֶם.', 'katavti et hashlabim bediyouk, kedei shekol ekhad youkhal lakhzor alehem.', 'J’ai écrit les étapes exactement, pour que n’importe qui puisse les refaire.'],
        ['סִוַּגְתִּי אֶת הַבַּאג כְּקָרִיטִי, וְזֶה קָרָה לִי שָׁלוֹשׁ פְּעָמִים בְּחָמֵשׁ שָׁנִים.', 'sivagti et habag kekriti, vezé kara li shalosh peamim bekhamesh shanim.', 'J’ai classé le bug en « critique », et ça m’est arrivé trois fois en cinq ans.'],
        ['לֹא לָחַצְתִּי עַל "שְׁלַח". יָשַׁבְתִּי מוּל הַמָּסָךְ עֶשְׂרִים דַּקּוֹת.', 'lo lakhatsti al « shlakh ». yashavti moul hamassakh esrim dakot.', 'Je n’ai pas cliqué sur « envoyer ». Je suis restée devant l’écran vingt minutes.'],
        ['חָשַׁבְתִּי עַל הַדְּבָרִים שֶׁאֲנִי יוֹדַעַת, וְהֵם הָיוּ בְּרוּרִים לְגַמְרֵי.', 'khashavti al hadvarim sheani yodaat, vehem hayou brourim legamrei.', 'J’ai pensé aux choses que je sais, et elles étaient parfaitement claires.'],
        ['בַּאג קָרִיטִי שְׁלוֹשָׁה יָמִים לִפְנֵי שִׁחְרוּר אוֹמֵר דְּחִיָּה.', 'bag kriti shlosha yamim lifnei shikhrour omer dkhiya.', 'Un bug critique trois jours avant une livraison veut dire un report.'],
        ['דְּחִיָּה אוֹמֶרֶת שֶׁהַקּוֹנִים רוֹאִים חֶבְרָה שֶׁלֹּא עוֹמֶדֶת בִּזְמַנִּים.', 'dkhiya oméret shehakonim roïm khevra sheló omédet bizmanim.', 'Un report veut dire que les acheteurs voient une société qui ne tient pas les délais.'],
        ['וְזֶה אוֹמֵר מְחִיר נָמוּךְ יוֹתֵר, וְזֶה אוֹמֵר פָּחוֹת אֲנָשִׁים.', 'vezé omer mekhir namoukh yoter, vezé omer pakhot anashim.', 'Et ça veut dire un prix plus bas, et ça veut dire moins de gens.'],
        ['חָשַׁבְתִּי עַל רָן וְעַל הַמַּשְׁכַּנְתָּא שֶׁלּוֹ בְּמוֹדִיעִין.', 'khashavti al Ran veal hamashkanta shelo beModiin.', 'J’ai pensé à Ran et à son crédit à Modiine.'],
        ['חָשַׁבְתִּי עַל נוֹעָה, שֶׁהִיא בַּת עֶשְׂרִים וְאַרְבַּע וְזֹאת הָעֲבוֹדָה הָרִאשׁוֹנָה שֶׁלָּהּ.', 'khashavti al Noa, shehi bat esrim vearba vezot haavoda harishona shela.', 'J’ai pensé à Noa, qui a vingt-quatre ans et dont c’est le premier emploi.'],
        ['וְחָשַׁבְתִּי גַּם מַחֲשָׁבָה שֶׁאֲנִי לֹא גֵּאָה בָּהּ.', 'vekhashavti gam makhshava sheani lo guea ba.', 'Et j’ai eu aussi une pensée dont je ne suis pas fière.'],
        ['חָשַׁבְתִּי שֶׁאוּלַי אֶפְשָׁר לִכְתֹּב "בֵּינוֹנִי" בִּמְקוֹם "קָרִיטִי".', 'khashavti sheoulai efshar likhtov « beinoni » bimkom « kriti ».', 'J’ai pensé qu’on pourrait peut-être écrire « moyen » à la place de « critique ».'],
        ['אַף אֶחָד לֹא הָיָה יוֹדֵעַ, כִּי הַסִּוּוּג הוּא שֶׁלִּי בִּלְבַד.', 'af ekhad lo haya yodéa, ki hassivoug hou sheli bilvad.', 'Personne ne l’aurait su, parce que le classement n’appartient qu’à moi.'],
        ['הַבַּאג הָיָה מִתְתַּקֵּן בַּגִּרְסָה הַבָּאָה, בְּעוֹד חֲצִי שָׁנָה.', 'habag haya mittaken baguirsa habaa, beod khatsi shana.', 'Le bug aurait été corrigé à la version suivante, dans six mois.'],
        ['בְּמֶשֶׁךְ חֲצִי שָׁנָה תִּשְׁעָה בָּתֵּי חוֹלִים הָיוּ מְשַׁנִּים מִשְׁקָל כַּמָּה פְּעָמִים בְּיוֹם.', 'bemeshekh khatsi shana tish-a batei kholim hayou meshanim mishkal kama peamim beyom.', 'Pendant six mois, neuf hôpitaux auraient changé des poids plusieurs fois par jour.'],
        ['אוּלַי כְּלוּם לֹא הָיָה קוֹרֶה. בֶּאֱמֶת אוּלַי.', 'oulai kloum lo haya koré. beemet oulai.', 'Peut-être que rien ne serait arrivé. Vraiment peut-être.'],
        ['קָמְתִּי, הֵבֵאתִי מַיִם, וְחָזַרְתִּי לַכִּסֵּא.', 'kamti, heveti mayim, vekhazarti lakissé.', 'Je me suis levée, j’ai pris de l’eau, et je suis revenue à ma chaise.'],
        ['שָׁלוֹשׁ אוֹתִיּוֹת עוֹפֶרֶת הָיוּ מֻנָּחוֹת עַל הַשֻּׁלְחָן שֶׁלִּי בַּבַּיִת, לֹא פֹּה.', 'shalosh otiyot oféret hayou mounakhot al hashoulkhan sheli babayit, lo po.', 'Trois lettres de plomb étaient posées sur ma table chez moi, pas ici.'],
        ['זֶה לֹא שִׁנָּה כְּלוּם. יָדַעְתִּי בְּדִיּוּק מָה אֲנִי עוֹשָׂה.', 'zé lo shina kloum. yadati bediyouk ma ani ossa.', 'Ça n’a rien changé. Je savais exactement ce que je faisais.'],
        ['בְּתֵשַׁע וְאַרְבָּעִים וְשֶׁבַע לָחַצְתִּי עַל "שְׁלַח".', 'betésha vearbaim veshéva lakhatsti al « shlakh ».', 'À neuf heures quarante-sept j’ai cliqué sur « envoyer ».']
      ],
      quiz: [
        { q: 'Comment Hila classe-t-elle le bug ?', opts: ['« Critique »', '« Moyen »', '« À voir plus tard »'], a: 0 },
        { q: 'Quelle pensée n’est-elle pas fière d’avoir eue ?', opts: ['Écrire « moyen » au lieu de « critique »', 'Démissionner sur-le-champ', 'Prévenir les journaux'], a: 0 },
        { q: 'Que fait-elle à neuf heures quarante-sept ?', opts: ['Elle clique sur « envoyer »', 'Elle efface le rapport', 'Elle appelle son père'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'La nuit du vendredi', titreHe: 'לֵיל שִׁשִּׁי',
      phrases: [
        ['רָן בָּא לַשֻּׁלְחָן שֶׁלִּי אַחֲרֵי אַרְבַּע דַּקּוֹת.', 'Ran ba lashoulkhan sheli akharei arba dakot.', 'Ran est venu à mon bureau après quatre minutes.'],
        ['הוּא לֹא כָּעַס. זֶה הָיָה הַדָּבָר הֲכִי קָשֶׁה.', 'hou lo kaas. zé haya hadavar hakhi kashé.', 'Il n’était pas en colère. C’était le plus dur.'],
        ['הוּא אָמַר: "אַתְּ בְּטוּחָה?" וְאָמַרְתִּי שֶׁכֵּן, וְהֶרְאֵיתִי לוֹ.', 'hou amar : « at btoukha ? » veamarti sheken, vehereti lo.', 'Il a dit : « Tu es sûre ? » et j’ai dit oui, et je lui ai montré.'],
        ['הוּא עָשָׂה אֶת זֶה בְּעַצְמוֹ שָׁלוֹשׁ פְּעָמִים, וְזֶה קָרָה שָׁלוֹשׁ פְּעָמִים.', 'hou assa et zé beatsmo shalosh peamim, vezé kara shalosh peamim.', 'Il l’a fait lui-même trois fois, et c’est arrivé trois fois.'],
        ['הוּא הִתְיַשֵּׁב עַל הַשֻּׁלְחָן, הִסְתַּכֵּל עַל הַחַלּוֹן, וְאָמַר: "אוֹקֵיי."', 'hou hityashev al hashoulkhan, histakel al hakhalon, veamar : « okei. »', 'Il s’est assis sur le bureau, a regardé la fenêtre, et a dit : « D’accord. »'],
        ['בְּעֶשֶׂר וָחֵצִי כֻּלָּם כְּבָר יָדְעוּ.', 'beéser vakhétsi koulam kvar yadou.', 'À dix heures et demie tout le monde savait déjà.'],
        ['יוֹנָתָן קָרָא לִי לַחֶדֶר שֶׁלּוֹ וְשָׁאַל אוֹתִי שְׁתֵּי שְׁאֵלוֹת.', 'Yonatan kara li lakhéder shelo veshaal oti shtei sheelot.', 'Yonatan m’a appelée dans son bureau et m’a posé deux questions.'],
        ['הָרִאשׁוֹנָה: "כַּמָּה זְמַן לוֹקֵחַ לְתַקֵּן?" עָנִיתִי שֶׁאֲנִי לֹא מְפַתַּחַת.', 'harishona : « kama zman lokéakh letaken ? » aniti sheani lo mefatakhat.', 'La première : « Combien de temps ça prend à corriger ? » J’ai dit que je ne suis pas développeuse.'],
        ['הַשְּׁנִיָּה: "הָיִית יְכוֹלָה לֹא לִמְצֹא אֶת זֶה?"', 'hashniya : « hayit yekhola lo limtso et zé ? »', 'La seconde : « Tu aurais pu ne pas le trouver ? »'],
        ['עָנִיתִי: "כֵּן. וְגַם אָחוֹת בְּמִשְׁמֶרֶת לַיְלָה הָיְתָה יְכוֹלָה לֹא לִמְצֹא."', 'aniti : « ken. vegam akhot bemishméret laila hayta yekhola lo limtso. »', 'J’ai répondu : « Oui. Et une infirmière de nuit aussi aurait pu ne pas le trouver. »'],
        ['הוּא הִנְהֵן וְאָמַר לִי לָלֶכֶת, וְאַחַר כָּךְ סָגַר אֶת הַדֶּלֶת.', 'hou hinhen veamar li lalékhet, veakhar kakh sagar et hadélet.', 'Il a hoché la tête et m’a dit d’y aller, puis il a fermé la porte.'],
        ['בָּעֶרֶב הַהוּא נִשְׁאֲרוּ בַּמִּשְׂרָד אַחַד עָשָׂר אֲנָשִׁים.', 'baérev hahou nisharou bamisrad akhad asar anashim.', 'Ce soir-là, onze personnes sont restées au bureau.'],
        ['לֹא בִּקְּשׁוּ מֵאִתָּנוּ לְהִשָּׁאֵר. פָּשׁוּט אַף אֶחָד לֹא הָלַךְ.', 'lo bikshou meitanou lehishaer. pashout af ekhad lo halakh.', 'On ne nous a pas demandé de rester. Simplement personne n’est parti.'],
        ['הַתִּקּוּן עַצְמוֹ הָיָה קָטָן: אַרְבַּע שׁוּרוֹת קוֹד.', 'hatikoun atsmo haya katan : arba shourot kod.', 'La correction elle-même était petite : quatre lignes de code.'],
        ['הַבְּדִיקָה שֶׁל הַתִּקּוּן לָקְחָה אַחַת עֶשְׂרֵה שָׁעוֹת, כִּי בָּדַקְנוּ הַכֹּל מֵחָדָשׁ.', 'habdika shel hatikoun lakkha akhat esré shaot, ki badaknou hakol mekhadash.', 'La vérification de la correction a pris onze heures, parce que nous avons tout revérifié.'],
        ['זֹאת הַבְּדִיקָה הָרְבִיעִית, בְּמִלִּים אֲחֵרוֹת.', 'zot habdika harvi-it, bemilim akherot.', 'C’est la quatrième vérification, autrement dit.'],
        ['בְּאַרְבַּע לִפְנוֹת בֹּקֶר, בְּיוֹם שִׁשִּׁי, נוֹעָה נִרְדְּמָה עַל הַסַּפָּה.', 'bearba lifnot boker, beyom shishi, Noa nirdema al hassapa.', 'À quatre heures du matin, le vendredi, Noa s’est endormie sur le canapé.'],
        ['רָן הֵכִין קָפֶה גָּרוּעַ וְאָמַר שֶׁזֹּאת מְסֹרֶת.', 'Ran hekhin kafé garoua veamar shezot massoret.', 'Ran a fait un mauvais café et a dit que c’était une tradition.'],
        ['בְּשֵׁשׁ וְעֶשְׂרִים הַבְּדִיקוֹת עָבְרוּ, כֻּלָּן.', 'beshesh veesrim habdikot avrou, koulan.', 'À six heures vingt les tests sont passés, tous.'],
        ['הַגִּרְסָה שֻׁחְרְרָה בְּאִחוּר שֶׁל יוֹם וָחֵצִי.', 'haguirsa shoukhrera beïkhour shel yom vakhétsi.', 'La version a été livrée avec un jour et demi de retard.']
      ],
      quiz: [
        { q: 'Comment réagit Ran ?', opts: ['Il vérifie lui-même, puis dit « D’accord »', 'Il se met en colère', 'Il efface le rapport'], a: 0 },
        { q: 'Que répond Hila à la question « Tu aurais pu ne pas le trouver ? »', opts: ['Oui, et une infirmière de nuit aussi aurait pu ne pas le trouver', 'Non, jamais', 'Elle ne répond pas'], a: 0 },
        { q: 'Combien de temps a pris la vérification de la correction ?', opts: ['Onze heures', 'Quatre minutes', 'Trois jours'], a: 0 }
      ]
    },
    {
      num: 11, titre: 'Le message', titreHe: 'הַהוֹדָעָה',
      phrases: [
        ['הָעִסְקָה נִסְגְּרָה בָּרִאשׁוֹן לַחֹדֶשׁ, כְּמוֹ שֶׁתֻּכְנַן.', 'haïska nisguera barishon lakhodesh, kmo shetoukhnan.', 'Le rachat s’est conclu le premier du mois, comme prévu.'],
        ['הָאִחוּר שֶׁל יוֹם וָחֵצִי הוּזְכַּר בִּפְגִישָׁה, וְלֹא שִׁנָּה אֶת הַמְּחִיר.', 'haïkhour shel yom vakhétsi houzkar bifguisha, veló shina et hamkhir.', 'Le retard d’un jour et demi a été mentionné en réunion, et n’a pas changé le prix.'],
        ['אֲנִי לֹא יוֹדַעַת אִם זֶה בִּגְלַל שֶׁהָאִחוּר הָיָה קָטָן אוֹ בִּגְלַל סִבָּה אַחֶרֶת.', 'ani lo yodaat im zé biglal shehaïkhour haya katan o biglal siba akhéret.', 'Je ne sais pas si c’est parce que le retard était petit ou pour une autre raison.'],
        ['הַפִּטּוּרִים הִתְקַבְּלוּ שְׁלוֹשָׁה שָׁבוּעוֹת אַחַר כָּךְ.', 'hapitourim hitkablou shlosha shavouot akhar kakh.', 'Les licenciements ont été décidés trois semaines plus tard.'],
        ['לֹא אַרְבָּעִים. שְׁמוֹנָה עָשָׂר.', 'lo arbaim. shmona asar.', 'Pas quarante. Dix-huit.'],
        ['כָּל הַצֶּוֶת שֶׁל הַתְּמִיכָה הָלַךְ, וְזֶה הָיָה הַחֵלֶק הֲכִי גָּרוּעַ.', 'kol hatsévet shel hatmikha halakh, vezé haya hakhélek hakhi garoua.', 'Toute l’équipe du support est partie, et c’était la pire partie.'],
        ['נוֹעָה נִשְׁאֲרָה. רָן נִשְׁאַר. אֲנִי נִשְׁאַרְתִּי.', 'Noa nishara. Ran nishar. ani nisharti.', 'Noa est restée. Ran est resté. Je suis restée.'],
        ['אֵין לִי דֶּרֶךְ לָדַעַת אִם זֶה קָשׁוּר לְמָה שֶׁעָשִׂיתִי, וְזֶה לֹא מְשַׁנֶּה.', 'ein li dérekh ladaat im zé kashour lema sheassiti, vezé lo meshané.', 'Je n’ai aucun moyen de savoir si c’est lié à ce que j’ai fait, et ça ne change rien.'],
        ['בְּאֶמְצַע מַאי קִבַּלְתִּי מֵיְל מִכְּתֹבֶת שֶׁלֹּא הִכַּרְתִּי.', 'beemtsa mai kibalti meil mikhtovet sheló hikarti.', 'À la mi-mai j’ai reçu un courriel d’une adresse que je ne connaissais pas.'],
        ['הוּא הָיָה מֵהָאִישׁ הַמְּבֻגָּר מִבּוֹסְטוֹן, זֶה שֶׁשָּׁאַל אֶת הַשְּׁאֵלָה.', 'hou haya mehaïsh hamvougar miBoston, zé sheshaal et hasheela.', 'Il venait de l’homme plus âgé de Boston, celui qui avait posé la question.'],
        ['בַּמֵּיְל הָיוּ שָׁלוֹשׁ שׁוּרוֹת בְּאַנְגְּלִית.', 'bameil hayou shalosh shourot beanglit.', 'Dans le courriel il y avait trois lignes en anglais.'],
        ['"רָאִיתִי אֶת הַדּוּחַ שֶׁלָּךְ מֵהָעֶשְׂרִים וּשְׁמוֹנֶה. זֶה הָיָה הַדָּבָר הֲכִי מְשַׁכְנֵעַ שֶׁרָאִינוּ אֶצְלְכֶם."', '« raiti et hadouakh shelakh mehaesrim ushmoné. zé haya hadavar hakhi meshakhnéa sheraïnou etslekhem. »', '« J’ai vu votre rapport du vingt-huit. C’est la chose la plus convaincante que nous ayons vue chez vous. »'],
        ['קָרָאתִי אֶת זֶה אַרְבַּע פְּעָמִים וְאָז מָחַקְתִּי אֶת הַטְּיוּטָה שֶׁל הַתְּשׁוּבָה.', 'karati et zé arba peamim veaz makhakti et hatyouta shel hatshouva.', 'Je l’ai lu quatre fois puis j’ai effacé le brouillon de ma réponse.'],
        ['כָּתַבְתִּי בַּסּוֹף שְׁתֵּי מִלִּים: "תּוֹדָה רַבָּה."', 'katavti basof shtei milim : « toda raba. »', 'J’ai fini par écrire deux mots : « Merci beaucoup. »'],
        ['בְּאוֹתוֹ עֶרֶב נָסַעְתִּי לְפֶתַח תִּקְוָה וְסִפַּרְתִּי לְאַבָּא הַכֹּל.', 'beoto érev nassati lePétakh Tikva vessiparti leaba hakol.', 'Ce soir-là je suis allée à Petah Tikva et j’ai tout raconté à papa.'],
        ['סִפַּרְתִּי לוֹ גַּם עַל הַמַּחֲשָׁבָה שֶׁהָיְתָה לִי, זֹאת שֶׁאֲנִי לֹא גֵּאָה בָּהּ.', 'siparti lo gam al hamakhshava shehayta li, zot sheani lo guea ba.', 'Je lui ai parlé aussi de la pensée que j’ai eue, celle dont je ne suis pas fière.'],
        ['הוּא שָׁמַע עַד הַסּוֹף וְאָמַר: "כָּל אֶחָד חוֹשֵׁב אֶת זֶה. זֹאת לֹא הַשְּׁאֵלָה."', 'hou shama ad hassof veamar : « kol ekhad khoshev et zé. zot lo hasheela. »', 'Il a écouté jusqu’au bout et a dit : « Tout le monde y pense. Ce n’est pas la question. »'],
        ['שָׁאַלְתִּי מָה כֵּן הַשְּׁאֵלָה.', 'shaalti ma ken hasheela.', 'J’ai demandé quelle était la question, alors.'],
        ['"כַּמָּה זְמַן לָקַח לָךְ מֵהָרֶגַע שֶׁחָשַׁבְתְּ עַד הָרֶגַע שֶׁשָּׁלַחְתְּ."', '« kama zman lakakh lakh meharéga shekhashavt ad haréga sheshalakht. »', '« Combien de temps il t’a fallu entre le moment où tu l’as pensé et celui où tu as envoyé. »'],
        ['אָמַרְתִּי: "עֶשְׂרִים דַּקּוֹת." הוּא אָמַר: "זֶה מְהִירוּת טוֹבָה."', 'amarti : « esrim dakot. » hou amar : « zé mehirout tova. »', 'J’ai dit : « Vingt minutes. » Il a dit : « C’est une bonne vitesse. »']
      ],
      quiz: [
        { q: 'Combien de personnes ont finalement été licenciées ?', opts: ['Dix-huit', 'Quarante', 'Aucune'], a: 0 },
        { q: 'Que dit le courriel de Boston ?', opts: ['Que son rapport était la chose la plus convaincante vue chez eux', 'Qu’elle est licenciée', 'Qu’elle doit venir à Boston'], a: 0 },
        { q: 'Quelle est, selon le père, la vraie question ?', opts: ['Combien de temps entre la pensée et l’envoi', 'Si elle a eu peur', 'Combien elle a gagné'], a: 0 }
      ]
    },
    {
      num: 12, titre: 'La dernière version', titreHe: 'הַגִּרְסָה הָאַחֲרוֹנָה',
      phrases: [
        ['עָבְרוּ שִׁבְעָה חֳדָשִׁים מֵאָז הַשִּׁחְרוּר הַהוּא.', 'avrou shiv-a khodashim meaz hashikhrour hahou.', 'Sept mois ont passé depuis cette livraison.'],
        ['הַחֶבְרָה נִקְרֵאת עַכְשָׁו בְּשֵׁם אַחֵר, וְיֵשׁ לָנוּ לוֹגוֹ חָדָשׁ.', 'hakhevra nikret akhshav beshem akher, veyesh lanou logo khadash.', 'La société porte maintenant un autre nom, et nous avons un nouveau logo.'],
        ['הַצֶּוֶת שֶׁלִּי גָּדַל: אֲנַחְנוּ אַרְבָּעָה בּוֹדְקִים, וַאֲנִי מְנַהֶלֶת אוֹתָם.', 'hatsévet sheli gadal : anakhnou arbaa bodkim, vaani menahélet otam.', 'Mon équipe a grandi : nous sommes quatre testeurs, et je les dirige.'],
        ['הַדָּבָר הָרִאשׁוֹן שֶׁאֲנִי אוֹמֶרֶת לְבוֹדֵק חָדָשׁ הוּא לֹא עַל כְּלֵי בְּדִיקָה.', 'hadavar harishon sheani oméret levodek khadash hou lo al klei bdika.', 'La première chose que je dis à un nouveau testeur ne porte pas sur les outils.'],
        ['אֲנִי אוֹמֶרֶת: "הַסִּוּוּג הוּא שֶׁלְּךָ. אַף אֶחָד לֹא יִבְדֹּק אוֹתְךָ."', 'ani oméret : « hassivoug hou shelkha. af ekhad lo yivdok otkha. »', 'Je dis : « Le classement t’appartient. Personne ne te contrôlera. »'],
        ['"וְזֶה בְּדִיּוּק מָה שֶׁהוֹפֵךְ אוֹתוֹ לְקָשֶׁה."', '« vezé bediyouk ma shehofekh oto lekashé. »', '« Et c’est exactement ce qui le rend difficile. »'],
        ['שְׁלוֹשׁ אוֹתִיּוֹת הָעוֹפֶרֶת עוֹמְדוֹת עַל הַשֻּׁלְחָן שֶׁלִּי בַּמִּשְׂרָד.', 'shalosh otiyot haoféret omdot al hashoulkhan sheli bamisrad.', 'Les trois lettres de plomb sont posées sur mon bureau au travail.'],
        ['אֲנָשִׁים שׁוֹאֲלִים מָה זֶה, וַאֲנִי אוֹמֶרֶת שֶׁזֶּה מִבֵּית דְּפוּס יָשָׁן.', 'anashim shoalim ma zé, vaani oméret shezé mibeit dfous yashan.', 'Les gens demandent ce que c’est, et je dis que ça vient d’une vieille imprimerie.'],
        ['זֶה נָכוֹן, וְזֶה גַּם לֹא כָּל הַסִּפּוּר, וְזֶה בְּסֵדֶר.', 'zé nakhon, vezé gam lo kol hassipour, vezé beséder.', 'C’est vrai, et ce n’est pas toute l’histoire, et c’est très bien.'],
        ['אַבָּא הָיָה אֶצְלִי בַּמִּשְׂרָד פַּעַם אַחַת, בְּיוֹם שִׁשִּׁי.', 'aba haya etsli bamisrad paam akhat, beyom shishi.', 'Papa est venu une fois à mon bureau, un vendredi.'],
        ['הוּא הִסְתַּכֵּל עַל הַמְּסַכִּים, עַל הַכִּסְאוֹת, עַל הַמִּטְבָּחוֹן.', 'hou histakel al hamssakim, al hakissaot, al hamitbakhon.', 'Il a regardé les écrans, les chaises, la cuisine.'],
        ['אָמַר שֶׁזֶּה שֶׁקֶט מְאוֹד לְעוּמַת בֵּית דְּפוּס.', 'amar shezé shéket meod leoumat beit dfous.', 'Il a dit que c’est très silencieux par rapport à une imprimerie.'],
        ['וְאָז הוּא שָׁאַל אֵיפֹה רוֹאִים מָה שֶׁעָשִׂינוּ.', 'veaz hou shaal eifo roïm ma sheassinou.', 'Et puis il a demandé où on voit ce qu’on a fait.'],
        ['זֹאת שְׁאֵלָה טוֹבָה וְאֵין לִי עָלֶיהָ תְּשׁוּבָה טוֹבָה.', 'zot sheela tova veein li aléha tshouva tova.', 'C’est une bonne question et je n’ai pas de bonne réponse.'],
        ['הֶרְאֵיתִי לוֹ מָסָךְ שֶׁל אָחוֹת בְּבֵית חוֹלִים בְּצָפוֹן הָאָרֶץ.', 'hereti lo massakh shel akhot beveit kholim betsfon haarets.', 'Je lui ai montré l’écran d’une infirmière dans un hôpital du nord du pays.'],
        ['אָמַרְתִּי: "בְּכָל לַיְלָה מִישֶׁהִי מַכְנִיסָה פֹּה מִסְפָּר, וְהוּא נָכוֹן."', 'amarti : « bekhol laila mishéhi makhnissa po mispar, vehou nakhon. »', 'J’ai dit : « Chaque nuit quelqu’une entre ici un chiffre, et il est juste. »'],
        ['הוּא אָמַר: "אָז זֶה אוֹתוֹ דָּבָר." וְלֹא הִמְשַׁכְנוּ.', 'hou amar : « az zé oto davar. » veló himshakhnou.', 'Il a dit : « Alors c’est la même chose. » Et nous n’avons pas continué.'],
        ['הַגִּרְסָה הַבָּאָה יוֹצֵאת בְּעוֹד תִּשְׁעָה יָמִים.', 'haguirsa habaa yotset beod tish-a yamim.', 'La prochaine version sort dans neuf jours.'],
        ['יֵשׁ לִי אַרְבָּעִים וּשְׁתַּיִם בְּדִיקוֹת פְּתוּחוֹת וּבַאג אֶחָד שֶׁאֲנִי לֹא אוֹהֶבֶת.', 'yesh li arbaim oushtayim bdikot ptoukhot ouvag ekhad sheani lo ohévet.', 'J’ai quarante-deux tests ouverts et un bug que je n’aime pas.'],
        ['אֲנִי אֶבְדֹּק אוֹתוֹ מָחָר בַּבֹּקֶר, וְאַחַר כָּךְ אֶכְתֹּב מָה שֶׁמָּצָאתִי.', 'ani evdok oto makhar baboker, veakhar kakh ekhtov ma shematsati.', 'Je le testerai demain matin, et ensuite j’écrirai ce que j’ai trouvé.']
      ],
      quiz: [
        { q: 'Que dit Hila à chaque nouveau testeur ?', opts: ['Que le classement lui appartient et que personne ne le contrôlera', 'Qu’il faut aller vite', 'Qu’il faut éviter les bugs critiques'], a: 0 },
        { q: 'Que demande son père en visitant le bureau ?', opts: ['Où l’on voit ce qu’on a fait', 'Combien elle gagne', 'Pourquoi c’est si bruyant'], a: 0 },
        { q: 'Comment se termine le roman ?', opts: ['Elle testera un bug demain matin et écrira ce qu’elle a trouvé', 'Elle démissionne', 'Elle part pour Boston'], a: 0 }
      ]
    }
  ]
};
