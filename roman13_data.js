/* Treizième roman : « Cinquante mètres » (חֲמִשִּׁים מֶטֶר), une piscine de Jérusalem.
   Niveau A2 : phrases plus longues, présent et passé mêlés. Son terrain de grammaire à lui :
   LA COMPARAISON — יוֹתֵר מִ, פָּחוֹת מִ, מַהֵר מִמֶּנִּי, הֲכִי, הַטּוֹב בְּיוֹתֵר, כְּמוֹ,
   אוֹתוֹ דָּבָר, כָּל כָּךְ, מֵאֲשֶׁר, פִּי שְׁנַיִם, כַּמָּה שֶׁ.
   Dix chapitres de vingt phrases. Narratrice : une fille de quinze ans. */
const ROMAN13 = {
  id: 'mayim',
  titre: 'Cinquante mètres',
  titreHe: 'חֲמִשִּׁים מֶטֶר',
  em: '🏊',
  niveau: 'A2',
  accroche: 'Trois dixièmes de seconde, c’est un demi-corps d’avance.',
  resume: "Shira a quinze ans et nage le cinquante mètres nage libre. Son record tient depuis sept mois. Puis arrive Lior, de Haïfa, plus rapide qu’elle — et une vieille photo montre que sa mère, à son âge, nageait dans le même couloir.",
  chapitres: [
    {
      num: 1, titre: 'Cinquante mètres', titreHe: 'חֲמִשִּׁים מֶטֶר',
      phrases: [
        ['שְׁמִי שִׁירָה וַאֲנִי בַּת חֲמֵשׁ עֶשְׂרֵה.', 'shmi Shira vaani bat khamesh esré.', "Je m'appelle Shira et j'ai quinze ans."],
        ['אֲנִי שַׂחְיָנִית. אֲנִי שׂוֹחָה חֲמִשִּׁים מֶטֶר חָפְשִׁי.', 'ani sakhyanit. ani sokha khamishim méter khofshi.', 'Je suis nageuse. Je nage le cinquante mètres nage libre.'],
        ['חֲמִשִּׁים מֶטֶר זֶה קָצָר מְאוֹד.', 'khamishim méter zé katsar meod.', 'Cinquante mètres, c’est très court.'],
        ['זֶה קָצָר יוֹתֵר מִכָּל מֶרְחָק אַחֵר בַּבְּרֵכָה.', 'zé katsar yoter mikol merkhak akher babreikha.', 'C’est plus court que toutes les autres distances de la piscine.'],
        ['יֵשׁ שַׂחְיָנִיּוֹת שֶׁשּׂוֹחוֹת אֶלֶף וַחֲמֵשׁ מֵאוֹת מֶטֶר.', 'yesh sakhyaniyot shesokhot élef vakhamesh meot méter.', 'Il y a des nageuses qui nagent mille cinq cents mètres.'],
        ['הֵן חֲזָקוֹת מִמֶּנִּי, אֲבָל אֲנִי מְהִירָה מֵהֶן.', 'hen khazakot miméni, aval ani mehira mehen.', 'Elles sont plus fortes que moi, mais je suis plus rapide qu’elles.'],
        ['אֲנִי קָמָה כָּל בֹּקֶר בְּחָמֵשׁ וָרֶבַע.', 'ani kama kol boker bekhamesh varéva.', 'Je me lève tous les matins à cinq heures et quart.'],
        ['פּוֹתְחִים אֶת הַבְּרֵכָה בְּחָמֵשׁ וָחֵצִי.', 'potkhim et habreikha bekhamesh vakhétsi.', 'On ouvre la piscine à cinq heures et demie.'],
        ['הַמַּיִם קָרִים יוֹתֵר בַּבֹּקֶר מֵאֲשֶׁר בָּעֶרֶב.', 'hamayim karim yoter baboker measher baérev.', "L'eau est plus froide le matin que le soir."],
        ['אֲנִי שׂוֹחָה שָׁעָה וָחֵצִי לִפְנֵי בֵּית הַסֵּפֶר.', 'ani sokha shaa vakhétsi lifnei veit haséfer.', "Je nage une heure et demie avant l'école."],
        ['אַחֲרֵי בֵּית הַסֵּפֶר אֲנִי שׂוֹחָה עוֹד שָׁעָה.', 'akharei veit haséfer ani sokha od shaa.', "Après l'école je nage encore une heure."],
        ['זֶה אוֹתוֹ דָּבָר כָּל יוֹם, חוּץ מִשַּׁבָּת.', 'zé oto davar kol yom, khouts mishabat.', 'C’est la même chose tous les jours, sauf le samedi.'],
        ['הַחֲבֵרוֹת שֶׁלִּי אוֹמְרוֹת שֶׁזֶּה מְשַׁעֲמֵם.', 'hakhaverot sheli omrot shezé meshaamem.', 'Mes copines disent que c’est ennuyeux.'],
        ['בִּשְׁבִילִי זֶה הַדָּבָר הֲכִי מְעַנְיֵן בָּעוֹלָם.', 'bishvili zé hadavar hakhi mean-yen baolam.', 'Pour moi c’est la chose la plus intéressante du monde.'],
        ['בְּתוֹךְ הַמַּיִם אֵין רַעַשׁ וְאֵין אֲנָשִׁים.', 'betokh hamayim ein raash veein anashim.', 'Dans l’eau il n’y a pas de bruit et pas de gens.'],
        ['יֵשׁ רַק הַקּוֹל שֶׁל הַנְּשִׁימָה שֶׁלִּי.', 'yesh rak hakol shel hanshima sheli.', 'Il y a seulement le bruit de ma respiration.'],
        ['לַמְּאַמֵּן שֶׁלִּי קוֹרְאִים דּוֹב.', 'lameamen sheli korim Dov.', 'Mon entraîneur s’appelle Dov.'],
        ['הוּא עוֹמֵד בַּצַּד עִם שְׁעוֹן עֶצֶר.', 'hou omed batsad im shon étser.', 'Il se tient sur le bord avec un chronomètre.'],
        ['הוּא לֹא אוֹמֵר "יָפֶה". הוּא אוֹמֵר מִסְפָּר.', 'hou lo omer « yafé ». hou omer mispar.', 'Il ne dit pas « bien ». Il dit un chiffre.'],
        ['הַמִּסְפָּר שֶׁלִּי הַיּוֹם: עֶשְׂרִים וּשְׁמוֹנֶה וָשֵׁשׁ.', 'hamispar sheli hayom : esrim ushmoné vashesh.', 'Mon chiffre aujourd’hui : vingt-huit six.']
      ],
      quiz: [
        { q: 'Quelle distance nage Shira ?', opts: ['Cinquante mètres nage libre', 'Mille cinq cents mètres', 'Cent mètres dos'], a: 0 },
        { q: 'Que dit son entraîneur Dov quand elle sort de l’eau ?', opts: ['Un chiffre', '« Bien »', 'Rien du tout'], a: 0 },
        { q: 'Pourquoi aime-t-elle être dans l’eau ?', opts: ['Il n’y a ni bruit ni gens', 'Elle y retrouve ses copines', 'L’eau est chaude'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'Vingt-huit et quatre', titreHe: 'עֶשְׂרִים וּשְׁמוֹנֶה וְאַרְבַּע',
      phrases: [
        ['הַזְּמַן הֲכִי טוֹב שֶׁלִּי הוּא עֶשְׂרִים וּשְׁמוֹנֶה וְאַרְבַּע.', 'hazman hakhi tov sheli hou esrim ushmoné vearba.', 'Mon meilleur temps est vingt-huit quatre.'],
        ['עָשִׂיתִי אוֹתוֹ בְּאַפְּרִיל, בְּתַחֲרוּת בְּתֵל אָבִיב.', 'assiti oto beapril, betakharout beTel Aviv.', 'Je l’ai fait en avril, à une compétition à Tel-Aviv.'],
        ['מֵאָז עָבְרוּ שִׁבְעָה חֳדָשִׁים וְלֹא שִׁפַּרְתִּי אוֹתוֹ.', 'meaz avrou shiva khodashim veló shiparti oto.', 'Depuis, sept mois ont passé et je ne l’ai pas amélioré.'],
        ['עֲשִׂירִית שְׁנִיָּה נִשְׁמַעַת כְּלוּם.', 'assirit shniya nishmaat kloum.', 'Un dixième de seconde, ça a l’air de rien.'],
        ['בַּבְּרֵכָה עֲשִׂירִית הִיא חֲצִי גּוּף.', 'babreikha assirit hi khatsi gouf.', 'Dans la piscine, un dixième c’est un demi-corps.'],
        ['בַּתַּחֲרוּת הָאַחֲרוֹנָה הִגַּעְתִּי רְבִיעִית.', 'batakharout haakharona higati revi-it.', 'À la dernière compétition je suis arrivée quatrième.'],
        ['הַשְּׁלִישִׁית הָיְתָה מְהִירָה מִמֶּנִּי בְּשָׁלוֹשׁ עֲשִׂירִיּוֹת.', 'hashlishit hayta mehira miméni beshalosh assiriyot.', 'La troisième était plus rapide que moi de trois dixièmes.'],
        ['שָׁלוֹשׁ עֲשִׂירִיּוֹת זֶה פָּחוֹת מֵהַזְּמַן שֶׁל נְשִׁימָה אַחַת.', 'shalosh assiriyot zé pakhot mehazman shel neshima akhat.', 'Trois dixièmes, c’est moins que le temps d’une respiration.'],
        ['אִמָּא שֶׁלִּי אוֹמֶרֶת שֶׁזֶּה לֹא כָּל כָּךְ חָשׁוּב.', 'ima sheli oméret shezé lo kol kakh khashouv.', 'Ma mère dit que ce n’est pas si important.'],
        ['אֲנִי חוֹשֶׁבֶת שֶׁהִיא פָּשׁוּט לֹא מְבִינָה.', 'ani khoshévet shehi pashout lo mevina.', 'Je pense qu’elle ne comprend simplement pas.'],
        ['דּוֹב אוֹמֵר שֶׁאֲנִי מַתְחִילָה מַהֵר מִדַּי.', 'Dov omer sheani matkhila maher miday.', 'Dov dit que je pars trop vite.'],
        ['הוּא אוֹמֵר שֶׁאֲנִי נִגְמֶרֶת בְּאַרְבָּעִים מֶטֶר.', 'hou omer sheani nigméret bearbaim méter.', 'Il dit que je m’éteins à quarante mètres.'],
        ['הוּא צוֹדֵק. הַמֶּטְרִים הָאַחֲרוֹנִים הֵם הֲכִי קָשִׁים.', 'hou tsodek. hametrim haakharonim hem hakhi kashim.', 'Il a raison. Les derniers mètres sont les plus durs.'],
        ['בְּיוֹם חֲמִישִׁי עָשִׂיתִי עֶשְׂרִים וּשְׁמוֹנֶה וָתֵשַׁע.', 'beyom khamishi assiti esrim ushmoné vatésha.', 'Jeudi j’ai fait vingt-huit neuf.'],
        ['זֶה גָּרוּעַ יוֹתֵר מִשָּׁבוּעַ שֶׁעָבַר.', 'zé garoua yoter mishavoua sheavar.', 'C’est pire que la semaine dernière.'],
        ['יָצָאתִי מֵהַמַּיִם וְלֹא דִּבַּרְתִּי עִם אַף אֶחָד.', 'yatsati mehamayim veló dibarti im af ekhad.', 'Je suis sortie de l’eau et je n’ai parlé à personne.'],
        ['בַּמִּקְלַחַת בָּכִיתִי קְצָת.', 'bamiklakhat bakhiti ktsat.', 'Sous la douche j’ai un peu pleuré.'],
        ['בַּמַּיִם אַף אֶחָד לֹא רוֹאֶה שֶׁאַתְּ בּוֹכָה. זֶה הַיִּתְרוֹן הַגָּדוֹל.', 'bamayim af ekhad lo roé sheat bokha. zé hayitron hagadol.', 'Dans l’eau personne ne voit que tu pleures. C’est le grand avantage.'],
        ['בָּעֶרֶב כָּתַבְתִּי בַּמַּחְבֶּרֶת שְׁתֵּי מִלִּים.', 'baérev katavti bamakhbéret shtei milim.', 'Le soir j’ai écrit deux mots dans mon cahier.'],
        ['"עֶשְׂרִים וָשֶׁבַע. מָתַי?"', '« esrim vashéva. matai ? »', '« Vingt-sept. Quand ? »']
      ],
      quiz: [
        { q: 'Quel est le record de Shira ?', opts: ['Vingt-huit secondes et quatre dixièmes', 'Vingt-sept secondes', 'Vingt-huit secondes et neuf'], a: 0 },
        { q: 'Que lui reproche Dov ?', opts: ['Elle part trop vite', 'Elle part trop lentement', 'Elle respire mal'], a: 0 },
        { q: 'Que représente un dixième de seconde dans la piscine ?', opts: ['Un demi-corps', 'Un mètre', 'Rien du tout'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'La nouvelle', titreHe: 'הַחֲדָשָׁה',
      phrases: [
        ['בְּנוֹבֶמְבֶּר הִגִּיעָה בַּחוּרָה חֲדָשָׁה לַקְּבוּצָה.', 'benovember higuia bakhoura khadasha lakvoutsa.', 'En novembre, une nouvelle fille est arrivée dans le groupe.'],
        ['קוֹרְאִים לָהּ לִיאוֹר וְהִיא בָּאָה מֵחֵיפָה.', 'korim la Lior vehi baa meKheifa.', 'Elle s’appelle Lior et elle vient de Haïfa.'],
        ['הִיא בַּת שֵׁשׁ עֶשְׂרֵה, שָׁנָה אַחַת יוֹתֵר מִמֶּנִּי.', 'hi bat shesh esré, shana akhat yoter miméni.', 'Elle a seize ans, un an de plus que moi.'],
        ['הִיא גְּבוֹהָה מִמֶּנִּי בְּרֹאשׁ.', 'hi gvoha miméni berosh.', 'Elle est plus grande que moi d’une tête.'],
        ['בַּיּוֹם הָרִאשׁוֹן הִיא לֹא דִּבְּרָה עִם אַף אַחַת.', 'bayom harishon hi lo dibra im af akhat.', 'Le premier jour, elle n’a parlé à personne.'],
        ['הִיא נִכְנְסָה לַמַּיִם לִפְנֵי כֻּלָּן וְיָצְאָה אַחֲרֵי כֻּלָּן.', 'hi nikhnessa lamayim lifnei koulan veyatsa akharei koulan.', 'Elle est entrée dans l’eau avant tout le monde et sortie après tout le monde.'],
        ['דּוֹב מָדַד לָהּ חֲמִשִּׁים מֶטֶר בְּיוֹם שְׁלִישִׁי.', 'Dov madad la khamishim méter beyom shlishi.', 'Dov lui a chronométré un cinquante mètres le mardi.'],
        ['עָמַדְתִּי לְיַד הַקִּיר וְהִסְתַּכַּלְתִּי.', 'amadti leyad hakir vehistakalti.', 'Je me suis tenue près du mur et j’ai regardé.'],
        ['הִיא נִכְנְסָה לַמַּיִם כְּמוֹ סַכִּין.', 'hi nikhnessa lamayim kmo sakin.', 'Elle est entrée dans l’eau comme un couteau.'],
        ['הִיא לֹא נָשְׁמָה בְּעֶשְׂרִים וַחֲמִשָּׁה הַמֶּטְרִים הָרִאשׁוֹנִים.', 'hi lo nashma beesrim vakhamisha hametrim harishonim.', 'Elle n’a pas respiré pendant les vingt-cinq premiers mètres.'],
        ['דּוֹב הִסְתַּכֵּל עַל הַשָּׁעוֹן וְלֹא אָמַר כְּלוּם.', 'Dov histakel al hashaon veló amar kloum.', 'Dov a regardé le chronomètre et n’a rien dit.'],
        ['שָׁאַלְתִּי אוֹתוֹ: "כַּמָּה?"', 'shaalti oto : « kama ? »', 'Je lui ai demandé : « Combien ? »'],
        ['"עֶשְׂרִים וָשֶׁבַע וּשְׁמוֹנֶה," הוּא אָמַר בְּשֶׁקֶט.', '« esrim vashéva ushmoné, » hou amar beshéket.', '« Vingt-sept huit », a-t-il dit doucement.'],
        ['זֶה שֵׁשׁ עֲשִׂירִיּוֹת מַהֵר יוֹתֵר מֵהַשִּׂיא שֶׁלִּי.', 'zé shesh assiriyot maher yoter mehasi sheli.', 'C’est six dixièmes plus rapide que mon record.'],
        ['לֹא אָמַרְתִּי כְּלוּם. חָזַרְתִּי לַמַּיִם.', 'lo amarti kloum. khazarti lamayim.', 'Je n’ai rien dit. Je suis retournée dans l’eau.'],
        ['שָׂחִיתִי חָזָק יוֹתֵר מֵאֲשֶׁר אֵי פַּעַם.', 'sakhiti khazak yoter measher ei paam.', 'J’ai nagé plus fort que jamais.'],
        ['עָשִׂיתִי עֶשְׂרִים וְתֵשַׁע וְאַרְבַּע. גָּרוּעַ.', 'assiti esrim vatésha vearba. garoua.', 'J’ai fait vingt-neuf quatre. Mauvais.'],
        ['כְּשֶׁאַתְּ כּוֹעֶסֶת אַתְּ שׂוֹחָה לְאַט יוֹתֵר.', 'kshe-at koésset at sokha leat yoter.', 'Quand tu es en colère, tu nages plus lentement.'],
        ['זֶה הַדָּבָר הָרִאשׁוֹן שֶׁדּוֹב לִמֵּד אוֹתִי.', 'zé hadavar harishon sheDov limed oti.', 'C’est la première chose que Dov m’a apprise.'],
        ['שָׁכַחְתִּי אוֹתוֹ בְּדִיּוּק בַּיּוֹם הֲכִי חָשׁוּב.', 'shakhakhti oto bediyouk bayom hakhi khashouv.', 'Je l’ai oubliée exactement le jour le plus important.']
      ],
      quiz: [
        { q: 'D’où vient Lior ?', opts: ['De Haïfa', 'De Tel-Aviv', 'De Jérusalem'], a: 0 },
        { q: 'Quel temps fait Lior ?', opts: ['Vingt-sept huit', 'Vingt-huit quatre', 'Vingt-neuf quatre'], a: 0 },
        { q: 'Que se passe-t-il quand Shira nage en colère ?', opts: ['Elle nage plus lentement', 'Elle nage plus vite', 'Elle ne respire plus'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'Plus vite que moi', titreHe: 'מַהֵר מִמֶּנִּי',
      phrases: [
        ['בַּשָּׁבוּעַ שֶׁאַחֲרֵי זֶה לֹא דִּבַּרְתִּי עִם לִיאוֹר.', 'bashavoua sheakharei zé lo dibarti im Lior.', 'La semaine d’après je n’ai pas parlé à Lior.'],
        ['הִיא שׂוֹחָה בְּמַסְלוּל אַרְבַּע וַאֲנִי בְּמַסְלוּל שָׁלוֹשׁ.', 'hi sokha bemaslul arba vaani bemaslul shalosh.', 'Elle nage dans le couloir quatre et moi dans le trois.'],
        ['כָּל בֹּקֶר אֲנִי רוֹאָה אוֹתָהּ עוֹבֶרֶת אוֹתִי.', 'kol boker ani roa ota ovéret oti.', 'Chaque matin je la vois me dépasser.'],
        ['הִיא לֹא עוֹשָׂה אֶת זֶה בְּכַוָּנָה. זֶה פָּשׁוּט קוֹרֶה.', 'hi lo ossa et zé bekhavana. zé pashout koré.', 'Elle ne le fait pas exprès. Ça arrive, c’est tout.'],
        ['אִמָּא שׁוֹאֶלֶת אוֹתִי בָּעֶרֶב אֵיךְ הָיָה בָּאִמּוּן.', 'ima shoélet oti baérev eikh haya baimoun.', 'Le soir, maman me demande comment s’est passé l’entraînement.'],
        ['אֲנִי עוֹנָה "בְּסֵדֶר" וְהוֹלֶכֶת לַחֶדֶר שֶׁלִּי.', 'ani ona « beséder » veholékhet lakhéder sheli.', 'Je réponds « ça va » et je vais dans ma chambre.'],
        ['בְּיוֹם רְבִיעִי דּוֹב עָצַר אוֹתִי בַּמַּדְרֵגוֹת.', 'beyom revii Dov atsar oti bamadregot.', 'Mercredi, Dov m’a arrêtée dans l’escalier.'],
        ['"אַתְּ שׂוֹחָה נֶגְדָּהּ," הוּא אָמַר.', '« at sokha negda, » hou amar.', '« Tu nages contre elle », a-t-il dit.'],
        ['"אֲנִי שׂוֹחָה נֶגֶד הַשָּׁעוֹן," עָנִיתִי.', '« ani sokha néged hashaon, » aniti.', '« Je nage contre le chronomètre », ai-je répondu.'],
        ['"לֹא נָכוֹן. אַתְּ שׂוֹחָה נֶגְדָּהּ, וְזֶה אִטִּי יוֹתֵר."', '« lo nakhon. at sokha negda, vezé iti yoter. »', '« Faux. Tu nages contre elle, et c’est plus lent. »'],
        ['בְּיוֹם חֲמִישִׁי לִיאוֹר בָּאָה אֵלַי בַּמִּקְלַחַת.', 'beyom khamishi Lior baa elai bamiklakhat.', 'Jeudi, Lior est venue me voir aux douches.'],
        ['"יֵשׁ לָךְ הַתְחָלָה יוֹתֵר טוֹבָה מִשֶּׁלִּי," הִיא אָמְרָה.', '« yesh lakh hatkhala yoter tova misheli, » hi amra.', '« Tu as un meilleur départ que moi », a-t-elle dit.'],
        ['חָשַׁבְתִּי שֶׁהִיא צוֹחֶקֶת עָלַי.', 'khashavti shehi tsokhéket alai.', 'J’ai cru qu’elle se moquait de moi.'],
        ['"אֲנִי רְצִינִית," הִיא אָמְרָה. "תִּרְאִי בַּוִּידֵאוֹ."', '« ani retsinit, » hi amra. « tiri bavideo. »', '« Je suis sérieuse », a-t-elle dit. « Regarde la vidéo. »'],
        ['יָשַׁבְנוּ עַל הַסַּפְסָל וְהִסְתַּכַּלְנוּ בַּטֶּלֶפוֹן שֶׁלָּהּ.', 'yashavnou al hasafsal vehistakalnou batélefon shela.', 'Nous nous sommes assises sur le banc et nous avons regardé sur son téléphone.'],
        ['הִיא צָדְקָה. הַהַתְחָלָה שֶׁלִּי מְהִירָה מִשֶּׁלָּהּ.', 'hi tsadka. hahatkhala sheli mehira mishela.', 'Elle avait raison. Mon départ est plus rapide que le sien.'],
        ['"וְהַסִּיּוּם שֶׁלָּךְ טוֹב יוֹתֵר מִשֶּׁלִּי," אָמַרְתִּי.', '« vehasiyoum shelakh tov yoter misheli, » amarti.', '« Et ta fin est meilleure que la mienne », ai-je dit.'],
        ['זֹאת הָיְתָה הַשִּׂיחָה הָרִאשׁוֹנָה שֶׁלָּנוּ.', 'zot hayta hassikha harishona shelanou.', 'C’était notre première conversation.'],
        ['הִיא נִמְשְׁכָה אַרְבָּעִים דַּקּוֹת.', 'hi nimshekha arbaim dakot.', 'Elle a duré quarante minutes.'],
        ['בַּבַּיִת אָמַרְתִּי לְאִמָּא שֶׁהָיָה בְּסֵדֶר, וְהַפַּעַם זֶה הָיָה נָכוֹן.', 'babayit amarti leima shehaya beséder, vehapaam zé haya nakhon.', 'À la maison j’ai dit à maman que ça allait, et cette fois c’était vrai.']
      ],
      quiz: [
        { q: 'Que reproche Dov à Shira ?', opts: ['Elle nage contre Lior, pas contre le chrono', 'Elle s’entraîne trop', 'Elle part trop tard'], a: 0 },
        { q: 'Que dit Lior à Shira aux douches ?', opts: ['Que Shira a un meilleur départ', 'Que Shira devrait arrêter', 'Qu’elle veut changer de couloir'], a: 0 },
        { q: 'Combien de temps dure leur première conversation ?', opts: ['Quarante minutes', 'Quatre minutes', 'Deux heures'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'Dov', titreHe: 'דּוֹב',
      phrases: [
        ['דּוֹב הוּא הַמְּאַמֵּן שֶׁלִּי כְּבָר שֵׁשׁ שָׁנִים.', 'Dov hou hameamen sheli kvar shesh shanim.', 'Dov est mon entraîneur depuis six ans.'],
        ['הוּא בֶּן שִׁשִּׁים וּשְׁמוֹנֶה וְהוּא עוֹד נִכְנָס לַמַּיִם.', 'hou ben shishim ushmoné vehou od nikhnas lamayim.', 'Il a soixante-huit ans et il entre encore dans l’eau.'],
        ['הוּא מְדַבֵּר פָּחוֹת מִכָּל מְאַמֵּן אַחֵר בַּבְּרֵכָה.', 'hou medaber pakhot mikol meamen akher babreikha.', 'Il parle moins que tous les autres entraîneurs de la piscine.'],
        ['כְּשֶׁהוּא מְדַבֵּר, כֻּלָּם מַקְשִׁיבִים.', 'kshehou medaber, koulam makshivim.', 'Quand il parle, tout le monde écoute.'],
        ['הוּא בָּא לָאָרֶץ מֵאוּקְרָאִינָה בְּגִיל עֶשְׂרִים וְאַרְבַּע.', 'hou ba laarets meOukraina beguil esrim vearba.', 'Il est arrivé en Israël d’Ukraine à vingt-quatre ans.'],
        ['הוּא הָיָה שַׂחְיָן טוֹב מְאוֹד, אוֹמְרִים.', 'hou haya sakhyan tov meod, omrim.', 'Il était un très bon nageur, à ce qu’on dit.'],
        ['הוּא אַף פַּעַם לֹא מְדַבֵּר עַל זֶה.', 'hou af paam lo medaber al zé.', 'Il n’en parle jamais.'],
        ['בַּמִּשְׂרָד שֶׁלּוֹ יֵשׁ תְּמוּנָה אַחַת בִּלְבַד.', 'bamisrad sheló yesh tmouna akhat bilvad.', 'Dans son bureau il n’y a qu’une seule photo.'],
        ['בַּתְּמוּנָה יֵשׁ שְׁמוֹנֶה בָּחוּרוֹת בְּבִגְדֵי יָם.', 'batmouna yesh shmoné bakhourot bevigdei yam.', 'Sur la photo il y a huit filles en maillot de bain.'],
        ['הַתְּמוּנָה יְשָׁנָה. הַצְּבָעִים בָּהּ כִּמְעַט נֶעֶלְמוּ.', 'hatmouna yeshana. hatsvaïm ba kimat néelmou.', 'La photo est vieille. Les couleurs ont presque disparu.'],
        ['בְּיוֹם רִאשׁוֹן נִכְנַסְתִּי לְבַקֵּשׁ מַגֶּבֶת.', 'beyom rishon nikhnasti levakesh maguévet.', 'Dimanche, je suis entrée demander une serviette.'],
        ['דּוֹב לֹא הָיָה שָׁם, וְהִסְתַּכַּלְתִּי עַל הַתְּמוּנָה מִקָּרוֹב.', 'Dov lo haya sham, vehistakalti al hatmouna mikarov.', 'Dov n’était pas là, et j’ai regardé la photo de près.'],
        ['הַבָּחוּרָה הַשְּׁנִיָּה מִשְּׂמֹאל דּוֹמָה לְמִישֶׁהִי שֶׁאֲנִי מַכִּירָה.', 'habakhoura hashniya mismol doma lemishéhi sheani makira.', 'La deuxième fille en partant de la gauche ressemble à quelqu’un que je connais.'],
        ['הִיא דּוֹמָה לִי יוֹתֵר מִדַּי.', 'hi doma li yoter miday.', 'Elle me ressemble beaucoup trop.'],
        ['מֵאֲחוֹרֵי הַתְּמוּנָה כָּתוּב תַּאֲרִיךְ: יוּנִי, אֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וְשָׁלוֹשׁ.', 'meakhorei hatmouna katouv taarikh : youni, élef tsha meot tishim veshalosh.', 'Derrière la photo il y a une date : juin mille neuf cent quatre-vingt-treize.'],
        ['בְּתִשְׁעִים וְשָׁלוֹשׁ אִמָּא שֶׁלִּי הָיְתָה בַּת חֲמֵשׁ עֶשְׂרֵה.', 'betishim veshalosh ima sheli hayta bat khamesh esré.', 'En quatre-vingt-treize, ma mère avait quinze ans.'],
        ['בְּדִיּוּק הַגִּיל שֶׁלִּי הַיּוֹם.', 'bediyouk haguil sheli hayom.', 'Exactement mon âge aujourd’hui.'],
        ['שַׂמְתִּי אֶת הַתְּמוּנָה בַּמָּקוֹם וְיָצָאתִי מַהֵר.', 'samti et hatmouna bamakom veyatsati maher.', 'J’ai remis la photo à sa place et je suis sortie vite.'],
        ['כָּל הַדֶּרֶךְ הַבַּיְתָה חָשַׁבְתִּי עַל זֶה.', 'kol hadérekh habayta khashavti al zé.', 'Tout le chemin du retour j’y ai pensé.'],
        ['בַּבַּיִת לֹא שָׁאַלְתִּי כְּלוּם.', 'babayit lo shaalti kloum.', 'À la maison je n’ai rien demandé.']
      ],
      quiz: [
        { q: 'Quel âge a Dov ?', opts: ['Soixante-huit ans', 'Vingt-quatre ans', 'Cinquante ans'], a: 0 },
        { q: 'Que trouve Shira dans son bureau ?', opts: ['Une vieille photo de huit nageuses', 'Un chronomètre cassé', 'Des médailles'], a: 0 },
        { q: 'De quand date la photo ?', opts: ['De juin 1993', 'De juin 2003', 'De l’an dernier'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'La photo de ma mère', titreHe: 'הַתְּמוּנָה שֶׁל אִמָּא',
      phrases: [
        ['חִכִּיתִי שְׁלוֹשָׁה יָמִים וְאָז שָׁאַלְתִּי.', 'khikiti shlosha yamim veaz shaalti.', 'J’ai attendu trois jours, puis j’ai demandé.'],
        ['זֶה הָיָה בְּשַׁבָּת, אַחֲרֵי אֲרוּחַת צָהֳרַיִם.', 'zé haya beShabat, akharei aroukhat tsohorayim.', 'C’était un samedi, après le déjeuner.'],
        ['"אִמָּא, אַתְּ שָׂחִית פַּעַם בַּבְּרֵכָה שֶׁלָּנוּ?"', '« ima, at sakhit paam babreikha shelanou ? »', '« Maman, tu as nagé dans notre piscine ? »'],
        ['הִיא הִנִּיחָה אֶת הַכּוֹס וְלֹא עָנְתָה מִיָּד.', 'hi hinikha et hakos veló anta miyad.', 'Elle a posé son verre et n’a pas répondu tout de suite.'],
        ['"מִי אָמַר לָךְ?" הִיא שָׁאֲלָה.', '« mi amar lakh ? » hi shaala.', '« Qui te l’a dit ? » a-t-elle demandé.'],
        ['"אַף אֶחָד. רָאִיתִי תְּמוּנָה."', '« af ekhad. raiti tmouna. »', '« Personne. J’ai vu une photo. »'],
        ['הִיא קָמָה וְהָלְכָה לַמִּטְבָּח.', 'hi kama vehalkha lamitbakh.', 'Elle s’est levée et elle est allée à la cuisine.'],
        ['חִכִּיתִי. הַשֶּׁקֶט הָיָה אָרֹךְ מְאוֹד.', 'khikiti. hashéket haya arokh meod.', 'J’ai attendu. Le silence a été très long.'],
        ['הִיא חָזְרָה עִם קֻפְסָה שֶׁל נַעֲלַיִם.', 'hi khazra im koupsa shel naalayim.', 'Elle est revenue avec une boîte à chaussures.'],
        ['בַּקֻּפְסָה הָיוּ אַרְבַּע מֶדַלְיוֹת וּשְׁתֵּי תְּמוּנוֹת.', 'bakoupsa hayou arba medalyot oushtei tmounot.', 'Dans la boîte il y avait quatre médailles et deux photos.'],
        ['"שָׂחִיתִי שֶׁבַע שָׁנִים," הִיא אָמְרָה. "עַד גִּיל שְׁבַע עֶשְׂרֵה."', '« sakhiti shéva shanim, » hi amra. « ad guil shva esré. »', '« J’ai nagé sept ans », a-t-elle dit. « Jusqu’à dix-sept ans. »'],
        ['"הַזְּמַן הֲכִי טוֹב שֶׁלִּי הָיָה עֶשְׂרִים וּשְׁמוֹנֶה וְאֶחָד."', '« hazman hakhi tov sheli haya esrim ushmoné veekhad. »', '« Mon meilleur temps était vingt-huit un. »'],
        ['עֶשְׂרִים וּשְׁמוֹנֶה וְאֶחָד. מַהֵר יוֹתֵר מִמֶּנִּי.', 'esrim ushmoné veekhad. maher yoter miméni.', 'Vingt-huit un. Plus rapide que moi.'],
        ['"לָמָּה לֹא סִפַּרְתְּ לִי אַף פַּעַם?"', '« lama lo siparet li af paam ? »', '« Pourquoi tu ne me l’as jamais raconté ? »'],
        ['"כִּי לֹא רָצִיתִי שֶׁתִּשְׂחִי בִּגְלָלִי," הִיא אָמְרָה.', '« ki lo ratsiti shetiskhi biglali, » hi amra.', '« Parce que je ne voulais pas que tu nages à cause de moi », a-t-elle dit.'],
        ['הִסְתַּכַּלְתִּי עָלֶיהָ כְּאִלּוּ רָאִיתִי אוֹתָהּ בַּפַּעַם הָרִאשׁוֹנָה.', 'histakalti aléha keilou raiti ota bapaam harishona.', 'Je l’ai regardée comme si je la voyais pour la première fois.'],
        ['כָּל הַשָּׁנִים חָשַׁבְתִּי שֶׁהִיא לֹא מְבִינָה.', 'kol hashanim khashavti shehi lo mevina.', 'Toutes ces années j’ai cru qu’elle ne comprenait pas.'],
        ['הִיא הֵבִינָה טוֹב יוֹתֵר מִכָּל אֶחָד אַחֵר.', 'hi hevina tov yoter mikol ekhad akher.', 'Elle comprenait mieux que n’importe qui.'],
        ['"וְדוֹב?" שָׁאַלְתִּי.', '« veDov ? » shaalti.', '« Et Dov ? » ai-je demandé.'],
        ['"דּוֹב הָיָה הַמְּאַמֵּן שֶׁלִּי," הִיא אָמְרָה. "זֶה הַכֹּל."', '« Dov haya hameamen sheli, » hi amra. « zé hakol. »', '« Dov était mon entraîneur », a-t-elle dit. « C’est tout. »']
      ],
      quiz: [
        { q: 'Qu’y a-t-il dans la boîte à chaussures ?', opts: ['Quatre médailles et deux photos', 'Des lettres', 'Un maillot de bain'], a: 0 },
        { q: 'Quel était le meilleur temps de sa mère ?', opts: ['Vingt-huit un', 'Vingt-huit quatre', 'Vingt-sept huit'], a: 0 },
        { q: 'Pourquoi la mère n’avait-elle rien dit ?', opts: ['Pour que Shira ne nage pas à cause d’elle', 'Elle avait oublié', 'C’était un secret de Dov'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'Pourquoi elle a arrêté', titreHe: 'לָמָּה הִיא הִפְסִיקָה',
      phrases: [
        ['"זֶה לֹא הַכֹּל," אָמַרְתִּי. "לָמָּה הִפְסַקְתְּ?"', '« zé lo hakol, » amarti. « lama hifsaket ? »', '« Ce n’est pas tout », ai-je dit. « Pourquoi as-tu arrêté ? »'],
        ['הִיא לָקְחָה אֶת הַתְּמוּנָה הַשְּׁנִיָּה מֵהַקֻּפְסָה.', 'hi lakkha et hatmouna hashniya mehakoupsa.', 'Elle a pris la deuxième photo de la boîte.'],
        ['בַּתְּמוּנָה הִיא עוֹמֶדֶת עַל הַדּוּכָן, בַּמָּקוֹם הַשֵּׁנִי.', 'batmouna hi omédet al hadoukhan, bamakom hasheni.', 'Sur la photo elle est sur le podium, à la deuxième place.'],
        ['"זֹאת אֲלִיפוּת יִשְׂרָאֵל, תִּשְׁעִים וַחֲמֵשׁ," הִיא אָמְרָה.', '« zot alifout Yisrael, tishim vakhamesh, » hi amra.', '« C’est le championnat d’Israël, quatre-vingt-quinze », a-t-elle dit.'],
        ['"הִגַּעְתִּי שְׁנִיָּה בְּשָׁלוֹשׁ עֲשִׂירִיּוֹת."', '« higati shniya beshalosh assiriyot. »', '« Je suis arrivée deuxième à trois dixièmes. »'],
        ['"וְאָז?" שָׁאַלְתִּי.', '« veaz ? » shaalti.', '« Et alors ? » ai-je demandé.'],
        ['"וְאָז הִתְאַמַּנְתִּי יוֹתֵר מִכֻּלָּן בַּשָּׁנָה שֶׁאַחֲרֵי."', '« veaz hitamanti yoter mikoulan bashana sheakharei. »', '« Et alors je me suis entraînée plus que toutes les autres l’année suivante. »'],
        ['"יוֹתֵר מִדַּי. הַכָּתֵף שֶׁלִּי נִשְׁבְּרָה."', '« yoter miday. hakatef sheli nishbera. »', '« Trop. Mon épaule a lâché. »'],
        ['"עָשִׂיתִי שְׁנֵי נִתּוּחִים וְזֶה לֹא עָזַר."', '« assiti shnei nitoukhim vezé lo azar. »', '« J’ai eu deux opérations et ça n’a pas aidé. »'],
        ['"בְּגִיל שְׁבַע עֶשְׂרֵה וָחֵצִי יָצָאתִי מֵהַמַּיִם וְלֹא חָזַרְתִּי."', '« beguil shva esré vakhétsi yatsati mehamayim veló khazarti. »', '« À dix-sept ans et demi je suis sortie de l’eau et je ne suis pas revenue. »'],
        ['שָׁאַלְתִּי אִם הִיא מִצְטַעֶרֶת.', 'shaalti im hi mitstaéret.', 'Je lui ai demandé si elle regrettait.'],
        ['"אֲנִי מִצְטַעֶרֶת עַל הַשָּׁנָה הַזֹּאת," הִיא אָמְרָה.', '« ani mitstaéret al hashana hazot, » hi amra.', '« Je regrette cette année-là », a-t-elle dit.'],
        ['"לֹא עַל הַמֶּדַלְיָה. עַל הַשָּׁנָה."', '« lo al hamedalya. al hashana. »', '« Pas la médaille. L’année. »'],
        ['"רָצִיתִי לִהְיוֹת טוֹבָה מִכֻּלָּם וְשָׁכַחְתִּי לָמָּה הִתְחַלְתִּי."', '« ratsiti lihyot tova mikoulam veshakhakhti lama hitkhalti. »', '« Je voulais être meilleure que tout le monde et j’ai oublié pourquoi j’avais commencé. »'],
        ['בַּלַּיְלָה לֹא יָשַׁנְתִּי טוֹב.', 'balayla lo yashanti tov.', 'La nuit je n’ai pas bien dormi.'],
        ['חָשַׁבְתִּי עַל הַכָּתֵף שֶׁלָּהּ וְעַל הַכָּתֵף שֶׁלִּי.', 'khashavti al hakatef shela veal hakatef sheli.', 'J’ai pensé à son épaule et à la mienne.'],
        ['בַּבֹּקֶר שָׂחִיתִי פָּחוֹת מֵהָרָגִיל.', 'baboker sakhiti pakhot meharaguil.', 'Le matin j’ai nagé moins que d’habitude.'],
        ['דּוֹב שָׁאַל אוֹתִי אִם אֲנִי חוֹלָה.', 'Dov shaal oti im ani khola.', 'Dov m’a demandé si j’étais malade.'],
        ['"אֲנִי יוֹדַעַת עַל אִמָּא," אָמַרְתִּי לוֹ.', '« ani yodaat al ima, » amarti lo.', '« Je sais, pour maman », lui ai-je dit.'],
        ['הוּא הִנְהֵן וְלֹא אָמַר כְּלוּם, כְּמוֹ תָּמִיד.', 'hou hinhen veló amar kloum, kmo tamid.', 'Il a hoché la tête et n’a rien dit, comme toujours.']
      ],
      quiz: [
        { q: 'Pourquoi la mère de Shira a-t-elle arrêté de nager ?', opts: ['Son épaule a lâché', 'Elle n’aimait plus ça', 'Elle a déménagé'], a: 0 },
        { q: 'Que regrette-t-elle ?', opts: ['L’année où elle s’est trop entraînée', 'La médaille perdue', 'Son entraîneur'], a: 0 },
        { q: 'Comment réagit Dov quand Shira lui dit qu’elle sait ?', opts: ['Il hoche la tête sans rien dire', 'Il explique tout', 'Il se fâche'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Le même couloir', titreHe: 'אוֹתוֹ מַסְלוּל',
      phrases: [
        ['חֹדֶשׁ לִפְנֵי הָאֲלִיפוּת דּוֹב שִׁנָּה הַכֹּל.', 'khodesh lifnei haalifout Dov shina hakol.', 'Un mois avant le championnat, Dov a tout changé.'],
        ['הוּא הֶעֱבִיר אוֹתִי לְמַסְלוּל אַרְבַּע, לְיַד לִיאוֹר.', 'hou heevir oti lemaslul arba, leyad Lior.', 'Il m’a mise dans le couloir quatre, à côté de Lior.'],
        ['"מֵהַיּוֹם אַתֶּן שׂוֹחוֹת בְּיַחַד," הוּא אָמַר.', '« mehayom aten sokhot beyakhad, » hou amar.', '« À partir d’aujourd’hui vous nagez ensemble », a-t-il dit.'],
        ['חָשַׁבְתִּי שֶׁזֶּה רַעְיוֹן נוֹרָא.', 'khashavti shezé rayon nora.', 'J’ai pensé que c’était une idée terrible.'],
        ['בַּשָּׁבוּעַ הָרִאשׁוֹן זֶה בֶּאֱמֶת הָיָה נוֹרָא.', 'bashavoua harishon zé beemet haya nora.', 'La première semaine, c’était vraiment terrible.'],
        ['בַּשָּׁבוּעַ הַשֵּׁנִי הִתְחַלְנוּ לִסְפֹּר בְּיַחַד.', 'bashavoua hasheni hitkhalnou lispor beyakhad.', 'La deuxième semaine nous avons commencé à compter ensemble.'],
        ['לִיאוֹר נוֹשֶׁמֶת כָּל שְׁלוֹשׁ תְּנוּעוֹת. אֲנִי כָּל שְׁתַּיִם.', 'Lior noshémet kol shalosh tnouot. ani kol shtayim.', 'Lior respire toutes les trois brassées. Moi toutes les deux.'],
        ['נִסִּיתִי לִנְשֹׁם כָּל שָׁלוֹשׁ וְכִמְעַט טָבַעְתִּי.', 'nissiti linshom kol shalosh vekhimat tavati.', 'J’ai essayé de respirer toutes les trois et j’ai failli couler.'],
        ['הִיא צָחֲקָה כָּל כָּךְ חָזָק שֶׁדּוֹב צָעַק עָלֵינוּ.', 'hi tsakhaka kol kakh khazak sheDov tsaak aleinou.', 'Elle a tellement ri que Dov a crié après nous.'],
        ['אַחֲרֵי שְׁבוּעַיִם נָשַׁמְתִּי כָּל שָׁלוֹשׁ בְּלִי לַחְשֹׁב.', 'akharei shvouayim nashamti kol shalosh bli lakhshov.', 'Au bout de deux semaines je respirais toutes les trois sans y penser.'],
        ['הַזְּמַן שֶׁלִּי יָרַד לְעֶשְׂרִים וּשְׁמוֹנֶה וְאֶחָד.', 'hazman sheli yarad leesrim ushmoné veekhad.', 'Mon temps est descendu à vingt-huit un.'],
        ['זֶה בְּדִיּוּק הַזְּמַן שֶׁל אִמָּא.', 'zé bediyouk hazman shel ima.', 'C’est exactement le temps de ma mère.'],
        ['לֹא אָמַרְתִּי לְאַף אֶחָד כַּמָּה זֶה חָשׁוּב לִי.', 'lo amarti leaf ekhad kama zé khashouv li.', 'Je n’ai dit à personne à quel point c’était important pour moi.'],
        ['לִיאוֹר יָרְדָה לְעֶשְׂרִים וָשֶׁבַע וְחָמֵשׁ.', 'Lior yarda leesrim vashéva vekhamesh.', 'Lior est descendue à vingt-sept cinq.'],
        ['הִיא עוֹד מְהִירָה מִמֶּנִּי, וְזֶה כְּבָר לֹא מַפְרִיעַ לִי.', 'hi od mehira miméni, vezé kvar lo mafria li.', 'Elle est encore plus rapide que moi, et ça ne me dérange plus.'],
        ['דּוֹב אָמַר לָנוּ מִשְׁפָּט אֶחָד בְּסוֹף הַחֹדֶשׁ.', 'Dov amar lanou mishpat ekhad besof hakhodesh.', 'Dov nous a dit une seule phrase à la fin du mois.'],
        ['"שַׂחְיָנִית טוֹבָה הוֹפֶכֶת אֶת מִי שֶׁלְּיָדָהּ לְטוֹבָה יוֹתֵר."', '« sakhyanit tova hofékhet et mi sheleyada letova yoter. »', '« Une bonne nageuse rend meilleure celle qui est à côté d’elle. »'],
        ['זֶה הַמִּשְׁפָּט הֲכִי אָרֹךְ שֶׁשָּׁמַעְתִּי מִמֶּנּוּ בְּשֵׁשׁ שָׁנִים.', 'zé hamishpat hakhi arokh sheshamati miménou beshesh shanim.', 'C’est la phrase la plus longue que je lui aie entendue en six ans.'],
        ['בָּעֶרֶב סִפַּרְתִּי לְאִמָּא עַל הַמַּסְלוּל.', 'baérev siparti leima al hamaslul.', 'Le soir j’ai raconté à maman pour le couloir.'],
        ['הִיא אָמְרָה: "דּוֹב עָשָׂה לִי אֶת אוֹתוֹ דָּבָר בְּדִיּוּק."', 'hi amra : « Dov assa li et oto davar bediyouk. »', 'Elle a dit : « Dov m’a fait exactement la même chose. »']
      ],
      quiz: [
        { q: 'Que change Dov un mois avant le championnat ?', opts: ['Il met Shira dans le couloir de Lior', 'Il double les entraînements', 'Il change les horaires'], a: 0 },
        { q: 'À quel temps Shira descend-elle ?', opts: ['Vingt-huit un, le temps de sa mère', 'Vingt-sept cinq', 'Vingt-huit quatre'], a: 0 },
        { q: 'Que dit Dov à la fin du mois ?', opts: ['Une bonne nageuse rend meilleure celle d’à côté', 'Qu’il faut s’entraîner plus', 'Qu’il part à la retraite'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Le championnat', titreHe: 'הָאֲלִיפוּת',
      phrases: [
        ['הָאֲלִיפוּת הָיְתָה בְּנֶתַנְיָה, בְּיוֹם שִׁשִּׁי בְּאֶמְצַע מַרְס.', 'haalifout hayta beNetanya, beyom shishi beemtsa mars.', 'Le championnat avait lieu à Netanya, un vendredi à la mi-mars.'],
        ['נָסַעְנוּ בָּאוֹטוֹבּוּס שָׁעָה וְאַרְבָּעִים דַּקּוֹת.', 'nassanou baotobous shaa vearbaim dakot.', 'Nous avons voyagé en bus une heure quarante.'],
        ['אִמָּא בָּאָה אִתִּי. זֹאת הַפַּעַם הָרִאשׁוֹנָה.', 'ima baa iti. zot hapaam harishona.', 'Maman est venue avec moi. C’est la première fois.'],
        ['הַבְּרֵכָה בְּנֶתַנְיָה גְּדוֹלָה פִּי שְׁנַיִם מִשֶּׁלָּנוּ.', 'habreikha beNetanya gdola pi shnayim mishelanou.', 'La piscine de Netanya est deux fois plus grande que la nôtre.'],
        ['יֵשׁ שָׁם אַרְבַּע מֵאוֹת אֲנָשִׁים וְהַרְבֵּה רַעַשׁ.', 'yesh sham arba meot anashim veharbé raash.', 'Il y a quatre cents personnes et beaucoup de bruit.'],
        ['בַּמִּשְׂחֶה הַמֻּקְדָּם עָשִׂיתִי עֶשְׂרִים וּשְׁמוֹנֶה וּשְׁתַּיִם.', 'bamiskhé hamoukdam assiti esrim ushmoné oushtayim.', 'Aux séries j’ai fait vingt-huit deux.'],
        ['זֶה הִכְנִיס אוֹתִי לַגְּמָר, בְּמַסְלוּל שְׁתַּיִם.', 'zé hikhnis oti lagmar, bemaslul shtayim.', 'Ça m’a qualifiée pour la finale, dans le couloir deux.'],
        ['לִיאוֹר קִבְּלָה אֶת מַסְלוּל אַרְבַּע, הַמַּסְלוּל הֲכִי טוֹב.', 'Lior kibla et maslul arba, hamaslul hakhi tov.', 'Lior a eu le couloir quatre, le meilleur couloir.'],
        ['לִפְנֵי הַגְּמָר יָשַׁבְנוּ בְּיַחַד בְּלִי לְדַבֵּר.', 'lifnei hagmar yashavnou beyakhad bli ledaber.', 'Avant la finale, nous sommes restées assises ensemble sans parler.'],
        ['הִיא נָתְנָה לִי חֲצִי בָּנָנָה. זֶה הַמִּנְהָג שֶׁלָּהּ.', 'hi natna li khatsi banana. zé haminhag shela.', 'Elle m’a donné une demi-banane. C’est son habitude.'],
        ['עַל דּוּכַן הַזִּנּוּק חָשַׁבְתִּי עַל הַכָּתֵף שֶׁל אִמָּא.', 'al doukhan hazinouk khashavti al hakatef shel ima.', 'Sur le plot de départ, j’ai pensé à l’épaule de ma mère.'],
        ['אַחַר כָּךְ חָשַׁבְתִּי עַל כְּלוּם, וְזֶה הָיָה טוֹב יוֹתֵר.', 'akhar kakh khashavti al kloum, vezé haya tov yoter.', 'Ensuite je n’ai plus pensé à rien, et c’était mieux.'],
        ['הַהַתְחָלָה שֶׁלִּי הָיְתָה הֲכִי טוֹבָה בַּמִּשְׂחֶה.', 'hahatkhala sheli hayta hakhi tova bamiskhé.', 'Mon départ a été le meilleur de la course.'],
        ['בַּחֲמִשָּׁה וְעֶשְׂרִים מֶטֶר הָיִיתִי רִאשׁוֹנָה.', 'bakhamisha veesrim méter hayiti rishona.', 'À vingt-cinq mètres j’étais première.'],
        ['בְּאַרְבָּעִים מֶטֶר לִיאוֹר עָבְרָה אוֹתִי.', 'bearbaim méter Lior avra oti.', 'À quarante mètres Lior m’a dépassée.'],
        ['לֹא הִסְתַּכַּלְתִּי עָלֶיהָ. נָשַׁמְתִּי כָּל שָׁלוֹשׁ.', 'lo histakalti aléha. nashamti kol shalosh.', 'Je ne l’ai pas regardée. J’ai respiré toutes les trois.'],
        ['נָגַעְתִּי בַּקִּיר וְלֹא רָאִיתִי כְּלוּם.', 'nagati bakir veló raiti kloum.', 'J’ai touché le mur et je n’ai rien vu.'],
        ['הַמִּשְׁקָפַיִם שֶׁלִּי הָיוּ מְלֵאִים מַיִם.', 'hamishkafayim sheli hayou meleïm mayim.', 'Mes lunettes étaient pleines d’eau.'],
        ['שָׁמַעְתִּי אֶת הָאֲנָשִׁים צוֹעֲקִים אֲבָל לֹא יָדַעְתִּי לָמָּה.', 'shamati et haanashim tsoakim aval lo yadati lama.', 'J’ai entendu les gens crier mais je ne savais pas pourquoi.'],
        ['הֵרַמְתִּי אֶת הָרֹאשׁ וְהִסְתַּכַּלְתִּי עַל הַלּוּחַ.', 'heramti et harosh vehistakalti al haluakh.', 'J’ai levé la tête et j’ai regardé le tableau.']
      ],
      quiz: [
        { q: 'Où a lieu le championnat ?', opts: ['À Netanya', 'À Jérusalem', 'À Haïfa'], a: 0 },
        { q: 'Qui accompagne Shira pour la première fois ?', opts: ['Sa mère', 'Lior', 'Personne'], a: 0 },
        { q: 'Que fait Lior avant la finale ?', opts: ['Elle lui donne une demi-banane', 'Elle lui parle longuement', 'Elle change de couloir'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'Vingt-sept et neuf', titreHe: 'עֶשְׂרִים וָשֶׁבַע וָתֵשַׁע',
      phrases: [
        ['עַל הַלּוּחַ הָיָה כָּתוּב: מָקוֹם שֵׁנִי. שִׁירָה לֵוִי.', 'al haluakh haya katouv : makom sheni. Shira Levi.', 'Sur le tableau il y avait écrit : deuxième place. Shira Levi.'],
        ['וְאַחֲרֵי הַשֵּׁם: עֶשְׂרִים וָשֶׁבַע וָתֵשַׁע.', 'veakharei hashem : esrim vashéva vatésha.', 'Et après le nom : vingt-sept neuf.'],
        ['קָרָאתִי אֶת זֶה שָׁלוֹשׁ פְּעָמִים.', 'karati et zé shalosh peamim.', 'Je l’ai lu trois fois.'],
        ['יָרַדְתִּי חֲמֵשׁ עֲשִׂירִיּוֹת בְּמִשְׂחֶה אֶחָד.', 'yaradti khamesh assiriyot bemiskhé ekhad.', 'J’ai gagné cinq dixièmes en une seule course.'],
        ['לִיאוֹר עָשְׂתָה עֶשְׂרִים וָשֶׁבַע וְאַרְבַּע וְנִצְּחָה.', 'Lior asta esrim vashéva vearba venitskha.', 'Lior a fait vingt-sept quatre et elle a gagné.'],
        ['הִיא הִגִּיעָה אֵלַי בַּמַּיִם לִפְנֵי שֶׁיָּצְאָה.', 'hi higuia elai bamayim lifnei sheyatsa.', 'Elle est venue vers moi dans l’eau avant de sortir.'],
        ['הִיא לֹא אָמְרָה כְּלוּם. הִיא רַק שָׂמָה לִי יָד עַל הָרֹאשׁ.', 'hi lo amra kloum. hi rak sama li yad al harosh.', 'Elle n’a rien dit. Elle m’a juste posé une main sur la tête.'],
        ['יָצָאתִי מֵהַמַּיִם וְחִפַּשְׂתִּי אֶת אִמָּא בַּיָּצִיעַ.', 'yatsati mehamayim vekhipasti et ima bayatsia.', 'Je suis sortie de l’eau et j’ai cherché maman dans les gradins.'],
        ['הִיא עָמְדָה בַּשּׁוּרָה הָרִאשׁוֹנָה וּבָכְתָה.', 'hi amda bashoura harishona ouvakhta.', 'Elle était debout au premier rang et elle pleurait.'],
        ['דּוֹב עָמַד לְיָדָהּ, וְגַם הוּא לֹא אָמַר כְּלוּם.', 'Dov amad leyada, vegam hou lo amar kloum.', 'Dov était debout à côté d’elle, et lui non plus n’a rien dit.'],
        ['בָּאוֹטוֹבּוּס חֲזָרָה יָשַׁנְתִּי עַל הַכָּתֵף שֶׁל אִמָּא.', 'baotobous khazara yashanti al hakatef shel ima.', 'Dans le bus du retour j’ai dormi sur l’épaule de maman.'],
        ['בַּבַּיִת שַׂמְנוּ אֶת הַמֶּדַלְיָה שֶׁלִּי בַּקֻּפְסָה שֶׁלָּהּ.', 'babayit samnou et hamedalya sheli bakoupsa shela.', 'À la maison nous avons mis ma médaille dans sa boîte à elle.'],
        ['עַכְשָׁו יֵשׁ שָׁם חָמֵשׁ.', 'akhshav yesh sham khamesh.', 'Maintenant il y en a cinq.'],
        ['בְּיוֹם רִאשׁוֹן חָזַרְתִּי לַבְּרֵכָה בְּחָמֵשׁ וָרֶבַע בַּבֹּקֶר.', 'beyom rishon khazarti labreikha bekhamesh varéva baboker.', 'Dimanche je suis retournée à la piscine à cinq heures et quart du matin.'],
        ['הַמַּיִם הָיוּ קָרִים בְּדִיּוּק כְּמוֹ תָּמִיד.', 'hamayim hayou karim bediyouk kmo tamid.', 'L’eau était froide exactement comme toujours.'],
        ['לִיאוֹר כְּבָר הָיְתָה בַּמַּיִם, בְּמַסְלוּל אַרְבַּע.', 'Lior kvar hayta bamayim, bemaslul arba.', 'Lior était déjà dans l’eau, dans le couloir quatre.'],
        ['נִכְנַסְתִּי לְיָדָהּ בְּלִי לְהַגִּיד שָׁלוֹם.', 'nikhnasti leyada bli lehaguid shalom.', 'Je suis entrée à côté d’elle sans dire bonjour.'],
        ['עֶשְׂרִים וָשֶׁבַע וָתֵשַׁע זֶה לֹא הַסּוֹף.', 'esrim vashéva vatésha zé lo hasof.', 'Vingt-sept neuf, ce n’est pas la fin.'],
        ['יֵשׁ עוֹד עֲשִׂירִיּוֹת בַּמַּיִם, וַאֲנִי בַּת חֲמֵשׁ עֶשְׂרֵה.', 'yesh od assiriyot bamayim, vaani bat khamesh esré.', 'Il reste des dixièmes dans l’eau, et j’ai quinze ans.'],
        ['הַפַּעַם אֲנִי זוֹכֶרֶת לָמָּה הִתְחַלְתִּי.', 'hapaam ani zokhéret lama hitkhalti.', 'Cette fois je me souviens pourquoi j’ai commencé.']
      ],
      quiz: [
        { q: 'Quel temps fait Shira en finale ?', opts: ['Vingt-sept neuf', 'Vingt-huit un', 'Vingt-sept quatre'], a: 0 },
        { q: 'Où finit sa médaille ?', opts: ['Dans la boîte de sa mère', 'Au mur de sa chambre', 'Chez Dov'], a: 0 },
        { q: 'Comment finit le roman ?', opts: ['Elle se souvient pourquoi elle a commencé', 'Elle arrête de nager', 'Elle change de club'], a: 0 }
      ]
    }
  ]
};
