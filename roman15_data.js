/* Quinzième roman : « Le piano de la rue Hertzl » (הַפְּסַנְתֵּר מֵרְחוֹב הֶרְצְל), Tel-Aviv.
   Niveau B1 : phrases longues, temps emboîtés dans une même phrase. Son terrain de grammaire à lui :
   RACONTER LOIN DANS LE PASSÉ — l'habitude passée (הָיְתָה מְנַגֶּנֶת, הָיִינוּ הוֹלְכִים),
   l'antériorité (כְּבָר הָיָה, עוֹד לִפְנֵי שֶׁ, עַד אָז, מֵאָז, בְּאוֹתָהּ תְּקוּפָה, מִסְתַּבֵּר שֶׁ).
   Douze chapitres de vingt phrases. Narrateur : un professeur de musique de quarante-sept ans. */
const ROMAN15 = {
  id: 'psanter',
  titre: 'Le piano de la rue Hertzl',
  titreHe: 'הַפְּסַנְתֵּר מֵרְחוֹב הֶרְצְל',
  em: '🎹',
  niveau: 'B1',
  accroche: 'Vingt-huit ans de loyer pour un garde-meuble, et personne ne savait pourquoi.',
  resume: "Alex est arrivé de Kiev à douze ans, en 1991, avec une mère qui était pianiste et qui est devenue femme de ménage. Trente-cinq ans plus tard, il vide son appartement et trouve une clé qu'il ne reconnaît pas, avec une adresse écrite au dos.",
  chapitres: [
    {
      num: 1, titre: 'La chaise vide', titreHe: 'הַכִּסֵּא הָרֵיק',
      phrases: [
        ['קוֹרְאִים לִי אָלֶכְּס וַאֲנִי בֶּן אַרְבָּעִים וָשֶׁבַע.', 'korim li Alex vaani ben arbaim vashéva.', 'Je m’appelle Alex et j’ai quarante-sept ans.'],
        ['אֲנִי מְלַמֵּד מוּסִיקָה בְּתִיכוֹן בְּתֵל אָבִיב, כְּבָר שְׁמוֹנֶה עֶשְׂרֵה שָׁנָה.', 'ani melamed mousika betikhon beTel Aviv, kvar shmoné esré shana.', 'J’enseigne la musique dans un lycée de Tel-Aviv, depuis déjà dix-huit ans.'],
        ['בַּחֹדֶשׁ שֶׁעָבַר הֶעֱבַרְנוּ אֶת אִמָּא שֶׁלִּי לְבֵית אָבוֹת בְּרָמַת גַּן.', 'bakhodesh sheavar heevarnou et ima sheli leveit avot beRamat Gan.', 'Le mois dernier, nous avons installé ma mère dans une maison de retraite à Ramat Gan.'],
        ['הִיא בַּת שִׁבְעִים וְאַרְבַּע, וּמִזֶּה שְׁנָתַיִם הִיא שׁוֹכַחַת דְּבָרִים שֶׁקָּרוּ אֶתְמוֹל.', 'hi bat shivim vearba, oumizé shnatayim hi shokhakhat dvarim shekarou etmol.', 'Elle a soixante-quatorze ans, et depuis deux ans elle oublie ce qui est arrivé la veille.'],
        ['אֶת מָה שֶׁקָּרָה לִפְנֵי אַרְבָּעִים שָׁנָה הִיא זוֹכֶרֶת מְצֻיָּן.', 'et ma shekara lifnei arbaim shana hi zokhéret metsouyan.', 'Ce qui s’est passé il y a quarante ans, elle s’en souvient parfaitement.'],
        ['הַדִּירָה שֶׁלָּהּ בִּרְחוֹב דִּיזֶנְגּוֹף נִשְׁאֲרָה רֵיקָה, וְהָיִינוּ צְרִיכִים לְפַנּוֹת אוֹתָהּ.', 'hadira shela birkhov Dizengof nishara reika, vehayinou tsrikhim lefanot ota.', 'Son appartement de la rue Dizengoff est resté vide, et nous devions le débarrasser.'],
        ['אֲחוֹתִי גָּרָה בְּבֶרְלִין, לָכֵן הָעֲבוֹדָה הַזֹּאת נָפְלָה עָלַי.', 'akhoti gara beBerlin, lakhen haavoda hazot nafla alai.', 'Ma sœur habite Berlin, donc ce travail m’est tombé dessus.'],
        ['הִגַּעְתִּי בְּיוֹם שִׁשִּׁי בַּבֹּקֶר עִם עֶשְׂרִים קֻפְסְאוֹת קַרְטוֹן.', 'higati beyom shishi baboker im esrim koupsaot karton.', 'Je suis arrivé un vendredi matin avec vingt cartons.'],
        ['הַדִּירָה הָיְתָה קְטַנָּה בְּמִדָּה שֶׁקָּשֶׁה לְהַאֲמִין: חֶדֶר וָחֵצִי.', 'hadira hayta ktana bemida shekashé lehaamin : khéder vakhétsi.', 'L’appartement était petit au point que c’est dur à croire : une pièce et demie.'],
        ['הִיא גָּרָה בּוֹ מֵאָז אֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וְשָׁלוֹשׁ, כְּלוֹמַר שְׁלוֹשִׁים וְשָׁלוֹשׁ שָׁנִים.', 'hi gara bo meaz élef tsha meot tishim veshalosh, klomar shloshim veshalosh shanim.', 'Elle y a vécu depuis mille neuf cent quatre-vingt-treize, c’est-à-dire trente-trois ans.'],
        ['בְּתוֹךְ שָׁעָה אָרַזְתִּי אֶת כָּל הַמִּטְבָּח.', 'betokh shaa arazti et kol hamitbakh.', 'En une heure j’avais emballé toute la cuisine.'],
        ['לֹא הָיָה שָׁם כִּמְעַט כְּלוּם, כִּי הִיא מֵעוֹלָם לֹא קָנְתָה דְּבָרִים.', 'lo haya sham kimat kloum, ki hi meolam lo kanta dvarim.', 'Il n’y avait presque rien, parce qu’elle n’a jamais acheté de choses.'],
        ['בַּסָּלוֹן עָמַד כִּסֵּא עֵץ אֶחָד, מוּל הַקִּיר.', 'basalon amad kissé ets ekhad, moul hakir.', 'Dans le salon il y avait une chaise en bois, face au mur.'],
        ['לֹא מוּל הַטֶּלֶוִיזְיָה וְלֹא מוּל הַחַלּוֹן — מוּל הַקִּיר.', 'lo moul hatelevizya veló moul hakhalon — moul hakir.', 'Pas face à la télévision ni face à la fenêtre — face au mur.'],
        ['כְּשֶׁהָיִיתִי יֶלֶד הִיא הָיְתָה יוֹשֶׁבֶת כָּכָה שָׁעוֹת.', 'kshehayiti yéled hi hayta yoshévet kakha shaot.', 'Quand j’étais enfant, elle restait assise comme ça pendant des heures.'],
        ['חָשַׁבְתִּי אָז שֶׁהִיא עֲצוּבָה, וְלֹא שָׁאַלְתִּי אוֹתָהּ מֵעוֹלָם.', 'khashavti az shehi atsouva, veló shaalti ota meolam.', 'Je pensais alors qu’elle était triste, et je ne le lui ai jamais demandé.'],
        ['עַכְשָׁו, כְּשֶׁהִתְקָרַבְתִּי לַכִּסֵּא, רָאִיתִי מַשֶּׁהוּ שֶׁלֹּא רָאִיתִי קֹדֶם.', 'akhshav, kshehitkaravti lakissé, raiti mashéhou sheló raiti kodem.', 'Maintenant, en m’approchant de la chaise, j’ai vu quelque chose que je n’avais pas vu avant.'],
        ['בָּרִצְפָּה, מִתַּחַת לַכִּסֵּא, הָיוּ שְׁתֵּי שְׁחִיקוֹת קְטַנּוֹת.', 'baritspa, mitakhat lakissé, hayou shtei shkhikot ktanot.', 'Sur le sol, sous la chaise, il y avait deux petites usures.'],
        ['הֵן הָיוּ בְּדִיּוּק בַּמָּקוֹם שֶׁבּוֹ אָדָם שָׂם אֶת הָרַגְלַיִם כְּשֶׁהוּא מְנַגֵּן.', 'hen hayou bediyouk bamakom shebo adam sam et haraglayim kshehou menaguen.', 'Elles étaient exactement là où on pose les pieds quand on joue.'],
        ['בַּדִּירָה הַזֹּאת לֹא הָיָה פְּסַנְתֵּר מֵעוֹלָם.', 'badira hazot lo haya psanter meolam.', 'Dans cet appartement il n’y a jamais eu de piano.']
      ],
      quiz: [
        { q: 'Que fait Alex dans l’appartement de sa mère ?', opts: ['Il le débarrasse après son départ en maison de retraite', 'Il y emménage', 'Il le repeint'], a: 0 },
        { q: 'Comment la chaise est-elle placée ?', opts: ['Face au mur', 'Face à la fenêtre', 'Face à la télévision'], a: 0 },
        { q: 'Qu’y a-t-il d’étrange sous la chaise ?', opts: ['Deux usures là où on pose les pieds pour jouer', 'Une tache d’encre', 'Une clé'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'Kiev, 1991', titreHe: 'קִיֶּיב, אֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וְאַחַת',
      phrases: [
        ['נוֹלַדְתִּי בְּקִיֶּיב בְּאֶלֶף תְּשַׁע מֵאוֹת שִׁבְעִים וָתֵשַׁע.', 'noladti beKiyev beélef tsha meot shivim vatésha.', 'Je suis né à Kiev en mille neuf cent soixante-dix-neuf.'],
        ['אִמָּא שֶׁלִּי, לָרִיסָה, לִמְּדָה פְּסַנְתֵּר בָּאָקָדֶמְיָה לְמוּסִיקָה.', 'ima sheli, Larissa, limda psanter baakadémya lemousika.', 'Ma mère, Larissa, enseignait le piano à l’académie de musique.'],
        ['עַד גִּיל שְׁתֵּים עֶשְׂרֵה חָשַׁבְתִּי שֶׁכָּל אִמָּא בָּעוֹלָם מְנַגֶּנֶת.', 'ad guil shteim esré khashavti shekol ima baolam menaguénet.', 'Jusqu’à douze ans, je croyais que toutes les mères du monde jouaient du piano.'],
        ['בַּבַּיִת שֶׁלָּנוּ עָמַד פְּסַנְתֵּר כָּנָף יָשָׁן שֶׁקִּבְּלָה מִסַּבָּא שֶׁלָּהּ.', 'babayit shelanou amad psanter kanaf yashan shekibla missaba shela.', 'Chez nous il y avait un vieux piano à queue qu’elle tenait de son grand-père.'],
        ['כָּל עֶרֶב, אַחֲרֵי אֲרוּחַת עֶרֶב, הִיא הָיְתָה מְנַגֶּנֶת שָׁעָה.', 'kol érev, akharei aroukhat érev, hi hayta menaguénet shaa.', 'Chaque soir, après le dîner, elle jouait une heure.'],
        ['לֹא בִּשְׁבִיל קָהָל וְלֹא בִּשְׁבִיל תַּלְמִידִים, פָּשׁוּט כִּי כָּכָה הָיָה.', 'lo bishvil kahal veló bishvil talmidim, pashout ki kakha haya.', 'Pas pour un public ni pour des élèves, simplement parce que c’était comme ça.'],
        ['בְּאֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וְאַחַת הֶחְלִיטוּ הַהוֹרִים שֶׁלִּי לַעֲלוֹת לְיִשְׂרָאֵל.', 'beélef tsha meot tishim veakhat hekhlitou hahorim sheli laalot leYisrael.', 'En mille neuf cent quatre-vingt-onze, mes parents ont décidé d’émigrer en Israël.'],
        ['הָיִיתִי בֶּן שְׁתֵּים עֶשְׂרֵה וְלֹא הֵבַנְתִּי לָמָּה עוֹזְבִים בַּיִת שֶׁהַכֹּל בּוֹ בְּסֵדֶר.', 'hayiti ben shteim esré veló hevanti lama ozvim bayit shehakol bo beséder.', 'J’avais douze ans et je ne comprenais pas pourquoi on quitte une maison où tout va bien.'],
        ['מֻתָּר הָיָה לָקַחַת שְׁתֵּי מִזְוָדוֹת לְאָדָם.', 'moutar haya lakakhat shtei mizvadot leadam.', 'On avait le droit d’emporter deux valises par personne.'],
        ['פְּסַנְתֵּר כָּנָף לֹא נִכְנָס לְמִזְוָדָה, וְזֹאת אוּלַי הַמִּלָּה הַכִּי מְיֻתֶּרֶת שֶׁכָּתַבְתִּי אֵי פַּעַם.', 'psanter kanaf lo nikhnas lemizvada, vezot oulai hamila haki meyoutéret shekatavti ei paam.', 'Un piano à queue n’entre pas dans une valise, et c’est peut-être la phrase la plus inutile que j’aie écrite.'],
        ['הִיא מָכְרָה אוֹתוֹ בְּמַרְס, שְׁלוֹשָׁה שָׁבוּעוֹת לִפְנֵי הַטִּיסָה.', 'hi makhra oto bemars, shlosha shavouot lifnei hatissa.', 'Elle l’a vendu en mars, trois semaines avant le vol.'],
        ['אֲנִי זוֹכֵר אֶת הַיּוֹם שֶׁבּוֹ בָּאוּ לָקַחַת אוֹתוֹ.', 'ani zokher et hayom shebo baou lakakhat oto.', 'Je me souviens du jour où ils sont venus le prendre.'],
        ['הָיוּ אַרְבָּעָה גְּבָרִים, וְהֵם הוֹרִידוּ אוֹתוֹ בַּמַּדְרֵגוֹת בְּמֶשֶׁךְ אַרְבָּעִים דַּקּוֹת.', 'hayou arbaa gvarim, vehem horidou oto bamadregot bemeshekh arbaim dakot.', 'Il y avait quatre hommes, et ils l’ont descendu par l’escalier pendant quarante minutes.'],
        ['אִמָּא עָמְדָה בַּמִּרְפֶּסֶת וְהִסְתַּכְּלָה עַל הָרְחוֹב, וְלֹא זָזָה.', 'ima amda bamirpéset vehistakla al harkhov, veló zaza.', 'Maman se tenait au balcon et regardait la rue, et elle ne bougeait pas.'],
        ['אַחֲרֵי שֶׁהֵם נָסְעוּ, הִיא חָזְרָה פְּנִימָה וְהֵכִינָה אֲרוּחַת עֶרֶב כְּמוֹ תָּמִיד.', 'akharei shehem nassou, hi khazra pnima vehekhina aroukhat érev kmo tamid.', 'Après leur départ, elle est rentrée et a préparé le dîner comme toujours.'],
        ['בְּאוֹתוֹ עֶרֶב, בַּפַּעַם הָרִאשׁוֹנָה בְּחַיַּי, לֹא הָיְתָה מוּסִיקָה בַּבַּיִת.', 'beoto érev, bapaam harishona bekhayai, lo hayta mousika babayit.', 'Ce soir-là, pour la première fois de ma vie, il n’y a pas eu de musique à la maison.'],
        ['נָחַתְנוּ בְּיִשְׂרָאֵל בַּחֲמִשָּׁה בְּיוּלִי.', 'nakhatnou beYisrael bakhamisha beyouli.', 'Nous avons atterri en Israël le cinq juillet.'],
        ['בְּשָׁנָה הָרִאשׁוֹנָה גָּרְנוּ חֲמִשָּׁה אֲנָשִׁים בְּדִירָה אַחַת בְּבַת יָם.', 'beshana harishona garnou khamisha anashim bedira akhat beBat Yam.', 'La première année, nous étions cinq dans un seul appartement à Bat Yam.'],
        ['אַבָּא, שֶׁהָיָה מְהַנְדֵּס, מָצָא עֲבוֹדָה בִּשְׁמִירָה.', 'aba, shehaya mehandes, matsa avoda bishmira.', 'Papa, qui était ingénieur, a trouvé un travail de gardien.'],
        ['אִמָּא, שֶׁלִּמְּדָה פְּסַנְתֵּר עֶשְׂרִים שָׁנָה, הִתְחִילָה לְנַקּוֹת בָּתִּים.', 'ima, shelimda psanter esrim shana, hitkhila lenakot batim.', 'Maman, qui avait enseigné le piano vingt ans, a commencé à faire des ménages.']
      ],
      quiz: [
        { q: 'Qu’enseignait Larissa à Kiev ?', opts: ['Le piano, à l’académie de musique', 'Les mathématiques', 'Le russe'], a: 0 },
        { q: 'Qu’est devenu le piano à queue ?', opts: ['Elle l’a vendu trois semaines avant le départ', 'Il est venu en Israël', 'Elle l’a donné à un voisin'], a: 0 },
        { q: 'Quel travail Larissa trouve-t-elle en Israël ?', opts: ['Des ménages', 'Professeure de musique', 'Gardienne'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'Ce qu’elle faisait le matin', titreHe: 'מָה שֶׁהִיא הָיְתָה עוֹשָׂה בַּבֹּקֶר',
      phrases: [
        ['בַּשָּׁנִים שֶׁאַחֲרֵי הָעֲלִיָּה הָיָה לָנוּ סֵדֶר יוֹם קָבוּעַ מְאוֹד.', 'bashanim sheakharei haaliya haya lanou séder yom kavoua meod.', 'Dans les années qui ont suivi notre arrivée, nous avions un emploi du temps très fixe.'],
        ['אִמָּא הָיְתָה קָמָה בְּאַרְבַּע וָחֵצִי, לִפְנֵי שֶׁמִּישֶׁהוּ בַּבַּיִת הִתְעוֹרֵר.', 'ima hayta kama bearba vakhétsi, lifnei shemishéhou babayit hitorer.', 'Maman se levait à quatre heures et demie, avant que personne ne soit réveillé.'],
        ['הִיא הָיְתָה שׁוֹתָה תֵּה, לוֹבֶשֶׁת מְעִיל, וְיוֹצֵאת בְּלִי לְהַגִּיד שָׁלוֹם.', 'hi hayta shota té, lovéshet meïl, veyotset bli lehaguid shalom.', 'Elle buvait un thé, mettait un manteau, et sortait sans dire au revoir.'],
        ['בַּבֹּקֶר הִיא נִקְּתָה שְׁנֵי מִשְׂרָדִים בִּרְחוֹב הֶרְצְל, וְאַחַר כָּךְ בָּתִּים פְּרָטִיִּים.', 'baboker hi nikta shnei misradim birkhov Hertsl, veakhar kakh batim pratiyim.', 'Le matin elle nettoyait deux bureaux rue Hertzl, et ensuite des maisons particulières.'],
        ['בְּאוֹתָהּ תְּקוּפָה חָשַׁבְתִּי שֶׁאֲנִי יוֹדֵעַ בְּדִיּוּק אֵיפֹה הִיא בְּכָל שָׁעָה.', 'beota tkoufa khashavti sheani yodéa bediyouk eifo hi bekhol shaa.', 'À cette époque, je croyais savoir exactement où elle était à chaque heure.'],
        ['הִיא הָיְתָה חוֹזֶרֶת הַבַּיְתָה בְּאַרְבַּע, וְתָמִיד בְּאוֹתָהּ שָׁעָה.', 'hi hayta khozéret habayta bearba, vetamid beota shaa.', 'Elle rentrait à quatre heures, et toujours à la même heure.'],
        ['חוּץ מִיּוֹם שְׁלִישִׁי וְיוֹם חֲמִישִׁי, שֶׁבָּהֶם הִיא הָיְתָה חוֹזֶרֶת בְּשֶׁבַע.', 'khouts miyom shlishi veyom khamishi, shebahem hi hayta khozéret beshéva.', 'Sauf le mardi et le jeudi, où elle rentrait à sept heures.'],
        ['כְּשֶׁשָּׁאַלְנוּ, הִיא אָמְרָה שֶׁיֵּשׁ לָהּ בַּיִת נוֹסָף בַּיָּמִים הָאֵלֶּה.', 'kshe-shaalnou, hi amra sheyesh la bayit nossaf bayamim haélé.', 'Quand nous demandions, elle disait qu’elle avait une maison en plus ces jours-là.'],
        ['זֶה נִשְׁמַע הֶגְיוֹנִי, וְלָכֵן אַף אֶחָד לֹא שָׁאַל פַּעֲמַיִם.', 'zé nishma heguyoni, velakhen af ekhad lo shaal paamayim.', 'Ça paraissait logique, et donc personne n’a demandé deux fois.'],
        ['בַּבַּיִת הִיא לֹא דִּבְּרָה עַל מוּסִיקָה כִּמְעַט בִּכְלָל.', 'babayit hi lo dibra al mousika kimat bikhlal.', 'À la maison elle ne parlait presque jamais de musique.'],
        ['כְּשֶׁהִתְחַלְתִּי לִלְמֹד גִּיטָרָה בְּגִיל חֲמֵשׁ עֶשְׂרֵה, הִיא אָמְרָה "יָפֶה" וְלֹא יוֹתֵר.', 'kshehitkhalti lilmod guitara beguil khamesh esré, hi amra « yafé » veló yoter.', 'Quand j’ai commencé la guitare à quinze ans, elle a dit « bien » et rien de plus.'],
        ['פַּעַם אַחַת, כְּשֶׁהָיִיתִי בֶּן שֵׁשׁ עֶשְׂרֵה, בִּקַּשְׁתִּי מִמֶּנָּה לְלַמֵּד אוֹתִי אַקּוֹרְדִים.', 'paam akhat, kshehayiti ben shesh esré, bikashti miména lelamed oti akordim.', 'Une fois, à seize ans, je lui ai demandé de m’apprendre des accords.'],
        ['הִיא אָמְרָה שֶׁהַיָּדַיִם שֶׁלָּהּ כְּבָר לֹא מַתְאִימוֹת לָזֶה.', 'hi amra shehayadayim shela kvar lo matimot lazé.', 'Elle a dit que ses mains n’étaient plus faites pour ça.'],
        ['הֶאֱמַנְתִּי לָהּ, כִּי בְּגִיל שֵׁשׁ עֶשְׂרֵה מַאֲמִינִים לְאִמָּא.', 'heemanti la, ki beguil shesh esré maaminim leima.', 'Je l’ai crue, parce qu’à seize ans on croit sa mère.'],
        ['הַיָּדַיִם שֶׁלָּהּ בֶּאֱמֶת נִרְאוּ רָעוֹת: עוֹר יָבֵשׁ, אֶצְבָּעוֹת אֲדֻמּוֹת.', 'hayadayim shela beemet nirou raot : or yavesh, etsbaot adoumot.', 'Ses mains avaient vraiment mauvaise mine : peau sèche, doigts rouges.'],
        ['זֶה מָה שֶׁקּוֹרֶה לְיָדַיִם שֶׁשּׁוֹטְפוֹת רִצְפּוֹת עֶשְׂרִים שָׁנָה.', 'zé ma shekoré leyadayim sheshotfot ritspot esrim shana.', 'C’est ce qui arrive à des mains qui lavent des sols pendant vingt ans.'],
        ['רַק הַרְבֵּה אַחֲרֵי זֶה הֵבַנְתִּי שֶׁאֶצְבָּעוֹת אֲדֻמּוֹת הֵן לֹא תָּמִיד סִימָן אֶחָד.', 'rak harbé akharei zé hevanti sheetsbaot adoumot hen lo tamid siman ekhad.', 'Ce n’est que bien plus tard que j’ai compris que des doigts rouges ne sont pas toujours un seul signe.'],
        ['לִפְנֵי אַרְבַּע שָׁנִים, כְּשֶׁאַבָּא מֵת, מָכַרְנוּ אֶת הָאוֹטוֹ וְסִדַּרְנוּ אֶת הַחֶשְׁבּוֹנוֹת.', 'lifnei arba shanim, kshe-aba met, makharnou et haoto vesidarnou et hakheshbonot.', 'Il y a quatre ans, à la mort de papa, nous avons vendu la voiture et mis les comptes en ordre.'],
        ['כְּבָר אָז רָאִיתִי בַּדַּף שֶׁל הַבַּנְק הוֹרָאַת קֶבַע קְטַנָּה שֶׁלֹּא הֵבַנְתִּי.', 'kvar az raiti badaf shel habank horaat kéva ktana sheló hevanti.', 'Déjà à l’époque, j’avais vu sur le relevé bancaire un petit prélèvement automatique que je ne comprenais pas.'],
        ['שָׁאַלְתִּי אוֹתָהּ, וְהִיא אָמְרָה: "זֶה מַשֶּׁהוּ יָשָׁן." וְעָבַרְנוּ לְנוֹשֵׂא אַחֵר.', 'shaalti ota, vehi amra : « zé mashéhou yashan. » veavarnou lenossé akher.', 'Je lui ai demandé, et elle a dit : « C’est quelque chose d’ancien. » Et nous sommes passés à autre chose.']
      ],
      quiz: [
        { q: 'À quelle heure Larissa se levait-elle ?', opts: ['À quatre heures et demie', 'À six heures', 'À sept heures'], a: 0 },
        { q: 'Quels jours rentrait-elle plus tard ?', opts: ['Le mardi et le jeudi', 'Le lundi et le mercredi', 'Le vendredi'], a: 0 },
        { q: 'Qu’avait repéré Alex sur le relevé bancaire ?', opts: ['Un petit prélèvement automatique inexpliqué', 'Un gros retrait', 'Rien du tout'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'La clé jaune', titreHe: 'הַמַּפְתֵּחַ הַצָּהֹב',
      phrases: [
        ['בַּיּוֹם הַשֵּׁנִי שֶׁל הַפִּנּוּי הִגַּעְתִּי לַאֲרוֹן הַבְּגָדִים.', 'bayom hasheni shel hapinouï higati laaron habgadim.', 'Le deuxième jour du déménagement, je suis arrivé à l’armoire.'],
        ['בַּמַּדָּף הָעֶלְיוֹן, מֵאֲחוֹרֵי שְׂמִיכָה, הָיְתָה קֻפְסַת פַּח שֶׁל עוּגִיּוֹת.', 'bamadaf haélyon, meakhorei smikha, hayta koupsat pakh shel ouguiyot.', 'Sur l’étagère du haut, derrière une couverture, il y avait une boîte en fer à biscuits.'],
        ['בְּתוֹכָהּ הָיוּ מִסְמָכִים, תַּצְלוּמִים, וּמַפְתֵּחַ אֶחָד.', 'betokha hayou mismakhim, tatsloumim, oumaftéakh ekhad.', 'Dedans il y avait des papiers, des photos, et une clé.'],
        ['הַמַּפְתֵּחַ הָיָה גָּדוֹל וּמְיֻשָּׁן, וְעָלָיו הָיְתָה תָּוִית צְהֻבָּה מִפְּלַסְטִיק.', 'hamaftéakh haya gadol oumyoushan, vealav hayta tavit tsehouba miplastik.', 'La clé était grande et démodée, et il y avait dessus une étiquette jaune en plastique.'],
        ['עַל הַתָּוִית הָיָה כָּתוּב בִּכְתַב יָד: "הֶרְצְל 44, מַחְסָן 9".', 'al hatavit haya katouv bikhtav yad : « Hertsl arbaim vearba, makhsan tésha ».', 'Sur l’étiquette il était écrit à la main : « Hertzl 44, box 9 ».'],
        ['הַכְּתָב הָיָה שֶׁלָּהּ, אֲבָל צָעִיר מִמָּה שֶׁהִכַּרְתִּי.', 'haktav haya shela, aval tsair mima shehikarti.', 'L’écriture était la sienne, mais plus jeune que celle que je connaissais.'],
        ['יָשַׁבְתִּי עַל הָרִצְפָּה וְהִסְתַּכַּלְתִּי עַל הַמַּפְתֵּחַ הַזֶּה אוּלַי עֶשֶׂר דַּקּוֹת.', 'yashavti al haritspa vehistakalti al hamaftéakh hazé oulai éser dakot.', 'Je me suis assis par terre et j’ai regardé cette clé peut-être dix minutes.'],
        ['רְחוֹב הֶרְצְל הוּא הָרְחוֹב שֶׁבּוֹ הִיא נִקְּתָה מִשְׂרָדִים בִּשְׁנוֹת הַתִּשְׁעִים.', 'rkhov Hertsl hou harkhov shebo hi nikta misradim bishnot hatishim.', 'La rue Hertzl est la rue où elle nettoyait des bureaux dans les années quatre-vingt-dix.'],
        ['חָשַׁבְתִּי שֶׁאוּלַי זֶה מַחְסָן שֶׁל מְנַקִּים, מַשֶּׁהוּ מֵהָעֲבוֹדָה.', 'khashavti sheoulai zé makhsan shel menakim, mashéhou mehaavoda.', 'J’ai pensé que c’était peut-être un local de ménage, quelque chose du travail.'],
        ['בַּקֻּפְסָה הָיוּ גַּם שְׁלוֹשָׁה דַּפִּים מְקֻפָּלִים, וְהֵם עָנוּ עַל הַשְּׁאֵלָה.', 'bakoupsa hayou gam shlosha dapim mekoupalim, vehem anou al hasheela.', 'Dans la boîte il y avait aussi trois feuilles pliées, et elles répondaient à la question.'],
        ['זֶה הָיָה חוֹזֶה שְׂכִירוּת, חָתוּם בְּפֶבְּרוּאָר אֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וּשְׁמוֹנֶה.', 'zé haya khozé skhirout, khatoum befebrouar élef tsha meot tishim ushmoné.', 'C’était un contrat de location, signé en février mille neuf cent quatre-vingt-dix-huit.'],
        ['שׂוֹכֵר: לָרִיסָה פְּלוֹטְקִין. מַחְסָן תֵּשַׁע, שְׁמוֹנָה מֶטֶר מְרֻבָּע.', 'sokher : Larissa Plotkin. makhsan tésha, shmona méter meroubá.', 'Locataire : Larissa Plotkine. Box neuf, huit mètres carrés.'],
        ['מְחִיר: מֵאָה שִׁשִּׁים שְׁקָלִים בְּחֹדֶשׁ, צָמוּד לַמַּדָּד.', 'mekhir : méa shishim shkalim bekhodesh, tsamoud lamadad.', 'Prix : cent soixante shekels par mois, indexé.'],
        ['חִשַּׁבְתִּי מַהֵר: מִתִּשְׁעִים וּשְׁמוֹנֶה עַד הַיּוֹם זֶה עֶשְׂרִים וּשְׁמוֹנֶה שָׁנִים.', 'khishavti maher : mitishim ushmoné ad hayom zé esrim ushmoné shanim.', 'J’ai calculé vite : de quatre-vingt-dix-huit à aujourd’hui ça fait vingt-huit ans.'],
        ['עֶשְׂרִים וּשְׁמוֹנֶה שָׁנִים שֶׁל שְׂכִירוּת, מִמַּשְׂכֹּרֶת שֶׁל מְנַקָּה.', 'esrim ushmoné shanim shel skhirout, mimaskoret shel menaka.', 'Vingt-huit ans de loyer, sur un salaire de femme de ménage.'],
        ['הִתְקַשַּׁרְתִּי לַאֲחוֹתִי לְבֶרְלִין, לַמְרוֹת שֶׁהָיְתָה שָׁם שָׁעָה מְאֻחֶרֶת.', 'hitkasharti laakhoti leBerlin, lamrot shehayta sham shaa meoukhéret.', 'J’ai appelé ma sœur à Berlin, bien qu’il y fût tard.'],
        ['שָׁאַלְתִּי אוֹתָהּ אִם הִיא יוֹדַעַת מָה זֶה "הֶרְצְל 44".', 'shaalti ota im hi yodaat ma zé « Hertsl arbaim vearba ».', 'Je lui ai demandé si elle savait ce qu’était « Hertzl 44 ».'],
        ['הִיא שָׁתְקָה שְׁתֵּי שְׁנִיּוֹת וְאָז אָמְרָה: "אַתָּה בָּטוּחַ שֶׁאַתָּה רוֹצֶה לָדַעַת?"', 'hi shatka shtei shniyot veaz amra : « ata batouakh sheata rotsé ladaat ? »', 'Elle s’est tue deux secondes puis a dit : « Tu es sûr de vouloir savoir ? »'],
        ['אָמַרְתִּי שֶׁכֵּן, וְאָז הִתְבָּרֵר שֶׁגַּם הִיא לֹא יוֹדַעַת.', 'amarti sheken, veaz hitbarer shegam hi lo yodaat.', 'J’ai dit que oui, et alors il s’est avéré qu’elle non plus ne savait pas.'],
        ['"פָּשׁוּט חָשַׁבְתִּי שֶׁאוּלַי אַתָּה כֵּן," הִיא אָמְרָה. "כָּל הַחַיִּים חָשַׁבְתִּי שֶׁיֵּשׁ מַשֶּׁהוּ."', '« pashout khashavti sheoulai ata ken, » hi amra. « kol hakhayim khashavti sheyesh mashéhou. »', '« Je pensais juste que toi, peut-être », a-t-elle dit. « Toute ma vie j’ai pensé qu’il y avait quelque chose. »']
      ],
      quiz: [
        { q: 'Qu’y a-t-il d’écrit sur l’étiquette jaune ?', opts: ['« Hertzl 44, box 9 »', 'Un numéro de téléphone', 'Le nom de sa mère'], a: 0 },
        { q: 'Depuis quand le box est-il loué ?', opts: ['Depuis février 1998, soit vingt-huit ans', 'Depuis 1993', 'Depuis quatre ans'], a: 0 },
        { q: 'Que répond la sœur d’Alex ?', opts: ['Qu’elle ne sait pas, mais qu’elle a toujours senti quelque chose', 'Qu’elle sait tout', 'Qu’il ne faut pas chercher'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'Rue Hertzl 44', titreHe: 'רְחוֹב הֶרְצְל אַרְבָּעִים וְאַרְבַּע',
      phrases: [
        ['נָסַעְתִּי לְשָׁם לְמָחֳרָת, בְּיוֹם רִאשׁוֹן, בְּתֵשַׁע בַּבֹּקֶר.', 'nassati lesham lemokhorat, beyom rishon, betésha baboker.', 'J’y suis allé le lendemain, un dimanche, à neuf heures du matin.'],
        ['הֶרְצְל 44 הוּא בִּנְיָן נָמוּךְ מִשְּׁנוֹת הַחֲמִשִּׁים, עִם חֲצַר בֶּטוֹן מֵאָחוֹר.', 'Hertsl arbaim vearba hou binyan namoukh mishnot hakhamishim, im khatsar béton meakhor.', 'Hertzl 44 est un bâtiment bas des années cinquante, avec une cour en béton derrière.'],
        ['בֶּחָצֵר יֵשׁ שְׁתֵּים עֶשְׂרֵה דְּלָתוֹת בַּרְזֶל, מְמֻסְפָּרוֹת מֵאַחַת עַד שְׁתֵּים עֶשְׂרֵה.', 'bekhatser yesh shteim esré dlatot barzel, memousparot meakhat ad shteim esré.', 'Dans la cour il y a douze portes en fer, numérotées de un à douze.'],
        ['זֶה מָקוֹם שֶׁאַתָּה עוֹבֵר לְיָדוֹ אֶלֶף פַּעַם וְלֹא רוֹאֶה אוֹתוֹ.', 'zé makom sheata over leyado élef paam veló roé oto.', 'C’est un endroit devant lequel on passe mille fois sans le voir.'],
        ['הַמַּחְסָן הַתְּשִׁיעִי נִמְצָא בַּפִּנָּה, מִתַּחַת לְעֵץ פִיקוּס גָּדוֹל.', 'hamakhsan hatshi-i nimtsa bapina, mitakhat leets fikous gadol.', 'Le box numéro neuf est dans le coin, sous un grand ficus.'],
        ['הַמַּפְתֵּחַ נִכְנַס בְּקַלּוּת, וְזֶה הִפְתִּיעַ אוֹתִי יוֹתֵר מִכָּל דָּבָר אַחֵר.', 'hamaftéakh nikhnas bekalout, vezé hiftia oti yoter mikol davar akher.', 'La clé est entrée facilement, et ça m’a surpris plus que tout.'],
        ['מַנְעוּל שֶׁלֹּא פּוֹתְחִים אוֹתוֹ שָׁנִים נִתְקָע; הַמַּנְעוּל הַזֶּה הָיָה מְשֻׁמָּן.', 'manoul sheló potkhim oto shanim nitka ; hamanoul hazé haya meshouman.', 'Une serrure qu’on n’ouvre pas pendant des années se coince ; celle-ci était graissée.'],
        ['מִישֶׁהוּ בָּא לְכָאן בְּאֹפֶן קָבוּעַ, וְלֹא מִזְּמַן.', 'mishéhou ba lekhan beofen kavoua, veló mizman.', 'Quelqu’un venait ici régulièrement, et pas il y a longtemps.'],
        ['פָּתַחְתִּי אֶת הַדֶּלֶת, וְהָאוֹר מֵהֶחָצֵר נִכְנַס פְּנִימָה.', 'patakhti et hadélet, vehaor mehekhatser nikhnas pnima.', 'J’ai ouvert la porte, et la lumière de la cour est entrée.'],
        ['הַמַּחְסָן הָיָה נָקִי לְגַמְרֵי. לֹא הָיָה בּוֹ אָבָק.', 'hamakhsan haya naki legamrei. lo haya bo avak.', 'Le box était parfaitement propre. Il n’y avait pas de poussière.'],
        ['עַל הַקִּיר הַשְּׂמָאלִי הָיָה תָּלוּי לוּחַ שָׁנָה מִשְּׁנַת אַלְפַּיִם וָשֵׁשׁ.', 'al hakir hasmali haya taloui louakh shana mishnat alpayim vashesh.', 'Sur le mur de gauche était accroché un calendrier de deux mille six.'],
        ['בַּפִּנָּה עָמַד כִּסֵּא עֵץ, בְּדִיּוּק כְּמוֹ זֶה שֶׁבַּסָּלוֹן שֶׁלָּהּ.', 'bapina amad kissé ets, bediyouk kmo zé shebasalon shela.', 'Dans le coin il y avait une chaise en bois, exactement comme celle de son salon.'],
        ['וּמוּל הַכִּסֵּא, מְכֻסֶּה בִּשְׂמִיכָה אֲפֹרָה, עָמַד פְּסַנְתֵּר.', 'oumoul hakissé, mekhoussé bismikha afora, amad psanter.', 'Et face à la chaise, couvert d’une couverture grise, il y avait un piano.'],
        ['עָמַדְתִּי בַּדֶּלֶת וְלֹא נִכְנַסְתִּי בְּמֶשֶׁךְ זְמַן שֶׁאֲנִי לֹא יוֹדֵעַ לִמְדֹּד.', 'amadti badélet veló nikhnasti bemeshekh zman sheani lo yodéa limdod.', 'Je suis resté dans l’encadrement et je ne suis pas entré pendant un temps que je ne sais pas mesurer.'],
        ['כְּשֶׁנִּכְנַסְתִּי, הוֹרַדְתִּי אֶת הַשְּׂמִיכָה לְאַט, כְּאִלּוּ מִישֶׁהוּ יָשֵׁן.', 'kshenikhnasti, horadti et hasmikha leat, keilou mishéhou yashen.', 'En entrant, j’ai retiré la couverture lentement, comme si quelqu’un dormait.'],
        ['זֶה הָיָה פְּסַנְתֵּר עוֹמֵד, חוּם כֵּהֶה, תּוֹצֶרֶת גֶּרְמַנְיָה.', 'zé haya psanter omed, khoum kéhé, totséret Guermanya.', 'C’était un piano droit, brun foncé, de fabrication allemande.'],
        ['הַמִּכְסֶה הָיָה פָּתוּחַ, וְעַל הַקְּלִידִים לֹא הָיָה גַּרְגִּיר אָבָק אֶחָד.', 'hamikhssé haya patouakh, veal haklidim lo haya garguir avak ekhad.', 'Le couvercle était ouvert, et sur les touches il n’y avait pas un grain de poussière.'],
        ['עַל הַמַּעֲמָד הָיוּ תָּוִים פְּתוּחִים בְּאֶמְצַע עַמּוּד.', 'al hamaamad hayou tavim ptoukhim beemtsa amoud.', 'Sur le pupitre, des partitions étaient ouvertes au milieu d’une page.'],
        ['לָחַצְתִּי עַל "דוֹ" אֶחָד, בְּאֶצְבַּע אַחַת, כְּמוֹ יֶלֶד.', 'lakhatsti al « do » ekhad, beetsba akhat, kmo yéled.', 'J’ai appuyé sur un do, d’un seul doigt, comme un enfant.'],
        ['הוּא הָיָה מְכֻוָּן.', 'hou haya mekhouvan.', 'Il était accordé.']
      ],
      quiz: [
        { q: 'Qu’est-ce qui surprend Alex au moment d’ouvrir ?', opts: ['La serrure est graissée', 'La porte est ouverte', 'Il n’y a pas de porte'], a: 0 },
        { q: 'Qu’y a-t-il dans le box ?', opts: ['Un piano droit et une chaise en bois', 'Des cartons de ménage', 'Rien'], a: 0 },
        { q: 'Quel est le dernier mot du chapitre ?', opts: ['Le piano était accordé', 'Le piano était cassé', 'Le piano avait disparu'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'Le piano', titreHe: 'הַפְּסַנְתֵּר',
      phrases: [
        ['יָשַׁבְתִּי עַל הַכִּסֵּא שֶׁלָּהּ וְלֹא נָגַעְתִּי בִּכְלוּם עוֹד חֲצִי שָׁעָה.', 'yashavti al hakissé shela veló nagati bikhloum od khatsi shaa.', 'Je me suis assis sur sa chaise et je n’ai rien touché pendant encore une demi-heure.'],
        ['אַחַר כָּךְ הִתְחַלְתִּי לְהִסְתַּכֵּל, כִּי זֶה מָה שֶׁאֲנִי יוֹדֵעַ לַעֲשׂוֹת.', 'akhar kakh hitkhalti lehistakel, ki zé ma sheani yodéa laassot.', 'Puis j’ai commencé à regarder, parce que c’est ce que je sais faire.'],
        ['הַתָּוִים עַל הַמַּעֲמָד הָיוּ שׁוּבֶּרְט, וְהַדַּף הָיָה בָּלוּי בַּקְּצָווֹת.', 'hatavim al hamaamad hayou Shoubert, vehadaf haya baloui baktsavot.', 'Les partitions sur le pupitre étaient du Schubert, et la page était usée sur les bords.'],
        ['מִתַּחַת לַפְּסַנְתֵּר עָמְדָה תֵּבָה שֶׁבָּהּ הָיוּ עוֹד אַרְבָּעִים חוֹבְרוֹת תָּוִים.', 'mitakhat lapsanter amda teva shebá hayou od arbaim khovrot tavim.', 'Sous le piano il y avait une caisse avec quarante autres cahiers de partitions.'],
        ['כֻּלָּן נִקְנוּ בְּיִשְׂרָאֵל, כִּי עַל כֻּלָּן הָיְתָה חוֹתֶמֶת שֶׁל חֲנוּת בְּאַלֶּנְבִּי.', 'koulan niknou beYisrael, ki al koulan hayta khotémet shel khanout beAlenbi.', 'Tous avaient été achetés en Israël, car tous portaient le tampon d’un magasin de la rue Allenby.'],
        ['בְּכָל חוֹבֶרֶת הָיָה תַּאֲרִיךְ קָטָן בְּעִפָּרוֹן, בַּפִּנָּה הַיְמָנִית.', 'bekhol khovéret haya taarikh katan beiparon, bapina hayemanit.', 'Dans chaque cahier il y avait une petite date au crayon, dans le coin droit.'],
        ['הַתַּאֲרִיךְ הַמֻּקְדָּם הָיָה מֵרְס אֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וּשְׁמוֹנֶה.', 'hataarikh hamoukdam haya mars élef tsha meot tishim ushmoné.', 'La date la plus ancienne était mars mille neuf cent quatre-vingt-dix-huit.'],
        ['הַתַּאֲרִיךְ הָאַחֲרוֹן הָיָה נוֹבֶמְבֶּר שֶׁל הַשָּׁנָה שֶׁעָבְרָה.', 'hataarikh haakharon haya november shel hashana sheavra.', 'La plus récente était novembre de l’année dernière.'],
        ['כְּלוֹמַר הִיא נִגְּנָה פֹּה עַד חֹדֶשׁ לִפְנֵי שֶׁעָבְרָה לְבֵית הָאָבוֹת.', 'klomar hi nigna po ad khodesh lifnei sheavra leveit haavot.', 'Autrement dit, elle a joué ici jusqu’à un mois avant d’entrer en maison de retraite.'],
        ['בַּמְּגֵרָה שֶׁל הַתֵּבָה הָיְתָה מַחְבֶּרֶת דַּקָּה עִם כְּרִיכָה שְׁחוֹרָה.', 'bamguéra shel hateva hayta makhbéret daka im krikha shkhora.', 'Dans le tiroir de la caisse il y avait un cahier mince à couverture noire.'],
        ['זֶה הָיָה יוֹמַן תַּרְגּוּל, מֵהַסּוּג שֶׁמּוֹרִים לְמוּסִיקָה מְבַקְשִׁים מִתַּלְמִידִים.', 'zé haya yoman targoul, mehasoug shemorim lemousika mevakshim mitalmidim.', 'C’était un carnet d’exercices, du genre que les professeurs de musique demandent aux élèves.'],
        ['בְּכָל שׁוּרָה: תַּאֲרִיךְ, מֶשֶׁךְ, וּמָה הִיא נִגְּנָה.', 'bekhol shoura : taarikh, méshekh, ouma hi nigna.', 'À chaque ligne : la date, la durée, et ce qu’elle avait joué.'],
        ['"יוֹם ג׳, 17.3.98, שָׁעָה וְרֶבַע, סֻלָּמוֹת. הַיָּדַיִם לֹא זוֹכְרוֹת."', '« yom guimel, shiva asar beshalosh tishim ushmoné, shaa veréva, soulamot. hayadayim lo zokhrot. »', '« Mardi 17.3.98, une heure et quart, gammes. Les mains ne se souviennent pas. »'],
        ['זוֹ הָיְתָה הַשּׁוּרָה הָרִאשׁוֹנָה, וְקָרָאתִי אוֹתָהּ אַרְבַּע פְּעָמִים.', 'zo hayta hashoura harishona, vekarati ota arba peamim.', 'C’était la première ligne, et je l’ai lue quatre fois.'],
        ['בַּשּׁוּרוֹת שֶׁל הַשָּׁנָה הָרִאשׁוֹנָה חָזְרוּ אוֹתָן מִלִּים שׁוּב וָשׁוּב.', 'bashourot shel hashana harishona khazrou otan milim shouv vashouv.', 'Dans les lignes de la première année, les mêmes mots revenaient encore et encore.'],
        ['"אִטִּי." "כּוֹאֵב." "הַזֶּרֶת לֹא עוֹבֶדֶת." "הַיּוֹם הָיָה טוֹב יוֹתֵר."', '« iti. » « koev. » « hazéret lo ovédet. » « hayom haya tov yoter. »', '« Lent. » « Douloureux. » « L’auriculaire ne marche pas. » « Aujourd’hui c’était mieux. »'],
        ['אַחֲרֵי שָׁלוֹשׁ שָׁנִים הַהֶעָרוֹת נֶעֶלְמוּ וְנִשְׁאֲרוּ רַק הַיְצִירוֹת.', 'akharei shalosh shanim hahearot néelmou venisharou rak hayetsirot.', 'Au bout de trois ans, les remarques ont disparu et il n’est resté que les œuvres.'],
        ['הַמַּחְבֶּרֶת הַזֹּאת הָיְתָה הַשְּׁמִינִית בַּסִּדְרָה; הַשֶּׁבַע הָאֲחֵרוֹת הָיוּ בַּתֵּבָה.', 'hamakhbéret hazot hayta hashminit bassidra ; hashéva haakherot hayou bateva.', 'Ce cahier était le huitième de la série ; les sept autres étaient dans la caisse.'],
        ['סָפַרְתִּי בְּעֵרֶךְ אַלְפַּיִם וְשֵׁשׁ מֵאוֹת שׁוּרוֹת.', 'safarti beérekh alpayim veshesh meot shourot.', 'J’ai compté environ deux mille six cents lignes.'],
        ['אַלְפַּיִם וְשֵׁשׁ מֵאוֹת פְּעָמִים שֶׁהִיא בָּאָה לְכָאן, וְאִישׁ מֵאִתָּנוּ לֹא יָדַע.', 'alpayim veshesh meot peamim shehi baa lekhan, veish meitanou lo yada.', 'Deux mille six cents fois qu’elle est venue ici, et aucun de nous ne le savait.']
      ],
      quiz: [
        { q: 'Que contient le cahier noir ?', opts: ['Un journal d’exercices daté', 'Des lettres', 'Des comptes'], a: 0 },
        { q: 'Quelle est la date de la première ligne ?', opts: ['Mardi 17 mars 1998', 'Mars 1993', 'Novembre dernier'], a: 0 },
        { q: 'Combien de fois Larissa est-elle venue, environ ?', opts: ['Deux mille six cents', 'Deux cents', 'Vingt-huit'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'Vingt-huit ans de loyer', titreHe: 'עֶשְׂרִים וּשְׁמוֹנֶה שְׁנוֹת שְׂכִירוּת',
      phrases: [
        ['בָּעֶרֶב יָשַׁבְתִּי בַּבַּיִת עִם הַמִּסְמָכִים וְעָשִׂיתִי חֶשְׁבּוֹן.', 'baérev yashavti babayit im hamismakhim veassiti kheshbon.', 'Le soir je me suis assis chez moi avec les papiers et j’ai fait les comptes.'],
        ['מֵאָה שִׁשִּׁים שְׁקָלִים בְּחֹדֶשׁ בְּתִשְׁעִים וּשְׁמוֹנֶה, אַרְבַּע מֵאוֹת וְעֶשְׂרִים הַיּוֹם.', 'méa shishim shkalim bekhodesh betishim ushmoné, arba meot veesrim hayom.', 'Cent soixante shekels par mois en quatre-vingt-dix-huit, quatre cent vingt aujourd’hui.'],
        ['בְּסַךְ הַכֹּל, בְּמֶשֶׁךְ עֶשְׂרִים וּשְׁמוֹנֶה שָׁנִים: קְצָת יוֹתֵר מִתִּשְׁעִים אֶלֶף שְׁקָלִים.', 'bessakh hakol, bemeshekh esrim ushmoné shanim : ktsat yoter mitishim élef shkalim.', 'Au total, sur vingt-huit ans : un peu plus de quatre-vingt-dix mille shekels.'],
        ['הַפְּסַנְתֵּר עַצְמוֹ עָלָה, לְפִי קַבָּלָה שֶׁהָיְתָה בַּקֻּפְסָה, שְׁלוֹשֶׁת אֲלָפִים וּמָאתַיִם.', 'hapsanter atsmo ala, lefi kabala shehayta bakoupsa, shloshet alafim oumatayim.', 'Le piano lui-même avait coûté, d’après un reçu qui était dans la boîte, trois mille deux cents.'],
        ['קָנְתָה אוֹתוֹ מִיָּד שֶׁנִּיָּה בְּמַרְס תִּשְׁעִים וּשְׁמוֹנֶה, חֹדֶשׁ אַחֲרֵי שֶׁשָּׂכְרָה אֶת הַמַּחְסָן.', 'kanta oto miyad shniya bemars tishim ushmoné, khodesh akharei sheshakhra et hamakhsan.', 'Elle l’avait acheté d’occasion en mars quatre-vingt-dix-huit, un mois après avoir loué le box.'],
        ['בְּאוֹתָהּ שָׁנָה אֲנִי הָיִיתִי בֶּן תְּשַׁע עֶשְׂרֵה וְהָיִיתִי בַּצָּבָא.', 'beota shana ani hayiti ben tsha esré vehayiti batsava.', 'Cette année-là, j’avais dix-neuf ans et j’étais à l’armée.'],
        ['אֲחוֹתִי הָיְתָה בַּת חֲמֵשׁ עֶשְׂרֵה, וְאַבָּא עָבַד בִּשְׁתֵּי מִשְׂרוֹת.', 'akhoti hayta bat khamesh esré, veaba avad bishtei misrot.', 'Ma sœur avait quinze ans, et papa travaillait à deux postes.'],
        ['זֹאת הָיְתָה הַשָּׁנָה שֶׁבָּהּ לֹא נָסַעְנוּ לְשׁוּם מָקוֹם בַּקַּיִץ, כִּי לֹא הָיָה כֶּסֶף.', 'zot hayta hashana shebá lo nassanou leshoum makom bakayits, ki lo haya késef.', 'C’est l’année où nous ne sommes allés nulle part en été, parce qu’il n’y avait pas d’argent.'],
        ['אֲנִי זוֹכֵר שֶׁאִמָּא אָמְרָה אָז שֶׁהִיא לֹא צְרִיכָה חֻפְשָׁה.', 'ani zokher sheima amra az shehi lo tsrikha khoufsha.', 'Je me souviens que maman avait dit alors qu’elle n’avait pas besoin de vacances.'],
        ['הַיּוֹם אֲנִי יוֹדֵעַ בְּדִיּוּק לְאָן הָלַךְ הַכֶּסֶף שֶׁל אוֹתוֹ קַיִץ.', 'hayom ani yodéa bediyouk lean halakh hakésef shel oto kayits.', 'Aujourd’hui je sais exactement où est allé l’argent de cet été-là.'],
        ['שָׁאַלְתִּי אֶת עַצְמִי אִם אֲנִי כּוֹעֵס, וְהַתְּשׁוּבָה הָיְתָה מְסֻבֶּכֶת.', 'shaalti et atsmi im ani koes, vehatshouva hayta messoubékhet.', 'Je me suis demandé si j’étais en colère, et la réponse était compliquée.'],
        ['בְּחֵלֶק מֵהַזְּמַן כָּעַסְתִּי, כִּי הָיִינוּ מִשְׁפָּחָה וְהָיוּ לָנוּ חוֹבוֹת.', 'bekhélek mehazman kaasti, ki hayinou mishpakha vehayou lanou khovot.', 'Par moments j’étais en colère, parce que nous étions une famille et que nous avions des dettes.'],
        ['בְּחֵלֶק אַחֵר הֵבַנְתִּי שֶׁאֲנִי מְלַמֵּד מוּסִיקָה בִּגְלַל אִשָּׁה שֶׁוִּתְּרָה עָלֶיהָ בִּשְׁבִילֵנוּ.', 'bekhélek akher hevanti sheani melamed mousika biglal isha shevitra aléha bishvilénou.', 'Par moments je comprenais que j’enseigne la musique grâce à une femme qui y avait renoncé pour nous.'],
        ['וְהַדָּבָר הַשְּׁלִישִׁי, הַקָּשֶׁה: הִיא לֹא וִתְּרָה בִּכְלָל.', 'vehadavar hashlishi, hakashé : hi lo vitra bikhlal.', 'Et la troisième chose, la plus dure : elle n’y avait pas renoncé du tout.'],
        ['הִיא פָּשׁוּט הֶחְלִיטָה שֶׁזֶּה לֹא יִהְיֶה חֵלֶק מֵהַחַיִּים שֶׁלָּנוּ.', 'hi pashout hekhlita shezé lo yihyé khélek mehakhayim shelanou.', 'Elle avait simplement décidé que ça ne ferait pas partie de notre vie.'],
        ['חָשַׁבְתִּי עַל כָּל הַפְּעָמִים שֶׁאָמַרְתִּי לָהּ שֶׁהִיא לֹא מְבִינָה בְּמוּסִיקָה.', 'khashavti al kol hapeamim sheamarti la shehi lo mevina bemousika.', 'J’ai pensé à toutes les fois où je lui ai dit qu’elle ne connaissait rien à la musique.'],
        ['בְּגִיל שְׁמוֹנֶה עֶשְׂרֵה אָמַרְתִּי לָהּ שֶׁמּוּסִיקָה קְלַסִּית הִיא דָּבָר מֵת.', 'beguil shmoné esré amarti la shemousika klassit hi davar met.', 'À dix-huit ans je lui ai dit que la musique classique était une chose morte.'],
        ['הִיא עָנְתָה: "אוּלַי." וְהָלְכָה לִשְׁטֹף כֵּלִים.', 'hi anta : « oulai. » vehalkha lishtof kelim.', 'Elle a répondu : « Peut-être. » Et elle est allée faire la vaisselle.'],
        ['זֶה הָיָה יוֹם שְׁלִישִׁי. אֲנִי בָּדַקְתִּי בַּמַּחְבֶּרֶת.', 'zé haya yom shlishi. ani badakti bamakhbéret.', 'C’était un mardi. J’ai vérifié dans le cahier.'],
        ['בְּאוֹתוֹ עֶרֶב הִיא נִגְּנָה שָׁעָה וְחֵצִי, וְכָתְבָה לְיַד זֶה: "יוֹם קָשֶׁה. בָּאך עוֹזֵר."', 'beoto érev hi nigna shaa vakhétsi, vekhatva leyad zé : « yom kashé. Bakh ozer. »', 'Ce soir-là elle a joué une heure et demie, et elle a écrit à côté : « Journée dure. Bach aide. »']
      ],
      quiz: [
        { q: 'Combien a coûté le loyer du box au total ?', opts: ['Un peu plus de quatre-vingt-dix mille shekels', 'Trois mille deux cents shekels', 'Cent soixante shekels'], a: 0 },
        { q: 'Que découvre Alex sur l’été sans vacances ?', opts: ['L’argent est allé au piano et au box', 'Le père avait perdu son travail', 'La sœur était malade'], a: 0 },
        { q: 'Qu’avait écrit Larissa le soir où Alex l’a blessée ?', opts: ['« Journée dure. Bach aide. »', '« Mon fils a raison. »', 'Rien ce jour-là'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Mardi et jeudi', titreHe: 'יוֹם שְׁלִישִׁי וְיוֹם חֲמִישִׁי',
      phrases: [
        ['בַּשָּׁבוּעַ שֶׁאַחֲרֵי זֶה חָזַרְתִּי לַמַּחְסָן אַרְבַּע פְּעָמִים.', 'bashavoua sheakharei zé khazarti lamakhsan arba peamim.', 'La semaine suivante je suis retourné au box quatre fois.'],
        ['קָרָאתִי אֶת שְׁמוֹנֶה הַמַּחְבָּרוֹת מֵהַהַתְחָלָה עַד הַסּוֹף, לְפִי הַסֵּדֶר.', 'karati et shmoné hamakhbarot mehahatkhala ad hasof, lefi haséder.', 'J’ai lu les huit cahiers du début à la fin, dans l’ordre.'],
        ['זֶה לָקַח לִי אַחַד עָשָׂר יוֹם, וְזֶה הָיָה כְּמוֹ לִקְרֹא בִּיוֹגְרַפְיָה שֶׁל אָדָם זָר.', 'zé lakakh li akhad asar yom, vezé haya kmo likro biografya shel adam zar.', 'Ça m’a pris onze jours, et c’était comme lire la biographie d’un inconnu.'],
        ['בַּשָּׁנִים הָרִאשׁוֹנוֹת הִיא בָּאָה פַּעֲמַיִם בְּשָׁבוּעַ, בְּדִיּוּק כְּמוֹ שֶׁחָשַׁבְתִּי.', 'bashanim harishonot hi baa paamayim beshavoua, bediyouk kmo shekhashavti.', 'Les premières années elle venait deux fois par semaine, exactement comme je le pensais.'],
        ['יוֹם שְׁלִישִׁי וְיוֹם חֲמִישִׁי, מֵאַרְבַּע עַד שֵׁשׁ וָחֵצִי, שְׁלוֹשִׁים וְשִׁשָּׁה שָׁבוּעוֹת בְּשָׁנָה.', 'yom shlishi veyom khamishi, mearba ad shesh vakhétsi, shloshim veshisha shavouot beshana.', 'Mardi et jeudi, de quatre heures à six heures et demie, trente-six semaines par an.'],
        ['הַשָּׁבוּעוֹת שֶׁחָסְרוּ הָיוּ חַגִּים, מִלּוּאִים שֶׁלִּי, וְהַשָּׁבוּעַ שֶׁבּוֹ אַבָּא עָבַר נִתּוּחַ.', 'hashavouot shekhasrou hayou khaguim, milouim sheli, vehashavoua shebo aba avar nitouakh.', 'Les semaines manquantes étaient les fêtes, mes périodes de réserve, et la semaine de l’opération de papa.'],
        ['בְּאַלְפַּיִם וְאַחַת הִיא כָּתְבָה בַּפַּעַם הָרִאשׁוֹנָה אֶת הַמִּלָּה "קוֹנְצֶרְט".', 'bealpayim veakhat hi katva bapaam harishona et hamila « kontsert ».', 'En deux mille un, elle a écrit pour la première fois le mot « concert ».'],
        ['"הַיּוֹם נִגַּנְתִּי אֶת כָּל הַתָּכְנִית שֶׁהָיְתָה אֲמוּרָה לִהְיוֹת בְּקִיֶּיב בְּתִשְׁעִים וְאַחַת."', '« hayom niganti et kol hatokhnit shehayta amoura lihyot beKiyev betishim veakhat. »', '« Aujourd’hui j’ai joué tout le programme qui devait avoir lieu à Kiev en quatre-vingt-onze. »'],
        ['לֹא יָדַעְתִּי שֶׁהָיָה אָמוּר לִהְיוֹת קוֹנְצֶרְט.', 'lo yadati shehaya amour lihyot kontsert.', 'Je ne savais pas qu’un concert devait avoir lieu.'],
        ['חִפַּשְׂתִּי אַחַר כָּךְ וּמָצָאתִי: הוּא הָיָה אָמוּר לִהְיוֹת בְּאוֹקְטוֹבֶּר תִּשְׁעִים וְאַחַת.', 'khipasti akhar kakh oumatsati : hou haya amour lihyot beoktober tishim veakhat.', 'J’ai cherché ensuite et j’ai trouvé : il devait avoir lieu en octobre quatre-vingt-onze.'],
        ['שְׁלוֹשָׁה חֳדָשִׁים אַחֲרֵי שֶׁנָּחַתְנוּ בְּיִשְׂרָאֵל.', 'shlosha khodashim akharei shenakhatnou beYisrael.', 'Trois mois après notre atterrissage en Israël.'],
        ['בְּאַלְפַּיִם וְתֵשַׁע הַכְּתִיבָה הִשְׁתַּנְּתָה: הַשּׁוּרוֹת נִהְיוּ אֲרֻכּוֹת יוֹתֵר.', 'bealpayim vatésha haktiva hishtanta : hashourot nihyou aroukot yoter.', 'En deux mille neuf l’écriture a changé : les lignes sont devenues plus longues.'],
        ['הִיא הִתְחִילָה לִכְתֹּב עַל תַּלְמִידִים — אֲבָל לֹא הָיוּ לָהּ תַּלְמִידִים.', 'hi hitkhila likhtov al talmidim — aval lo hayou la talmidim.', 'Elle a commencé à écrire sur des élèves — mais elle n’avait pas d’élèves.'],
        ['אַחַר כָּךְ הֵבַנְתִּי: הִיא כָּתְבָה שִׁעוּרִים שֶׁהִיא הָיְתָה נוֹתֶנֶת, אִם הָיוּ לָהּ.', 'akhar kakh hevanti : hi katva shiourim shehi hayta noténet, im hayou la.', 'Puis j’ai compris : elle écrivait les cours qu’elle aurait donnés, si elle en avait eu.'],
        ['"לְתַלְמִיד בֶּן עֶשֶׂר צָרִיךְ לְהַסְבִּיר שֶׁהַיָּד הַשְּׂמָאלִית הִיא הָרִצְפָּה."', '« letalmid ben éser tsarikh lehasbir shehayad hasmalit hi haritspa. »', '« À un élève de dix ans il faut expliquer que la main gauche est le sol. »'],
        ['יֵשׁ שָׁם אַרְבָּעִים וְשִׁבְעָה שִׁעוּרִים כָּאֵלֶּה, כְּתוּבִים לְאַף אֶחָד.', 'yesh sham arbaim veshiva shiourim kaélé, ktouvim leaf ekhad.', 'Il y a là quarante-sept cours comme ça, écrits pour personne.'],
        ['אֲנִי מְלַמֵּד שְׁמוֹנֶה עֶשְׂרֵה שָׁנָה וְלֹא חָשַׁבְתִּי עַל הַיָּד הַשְּׂמָאלִית כָּכָה מֵעוֹלָם.', 'ani melamed shmoné esré shana veló khashavti al hayad hasmalit kakha meolam.', 'J’enseigne depuis dix-huit ans et je n’avais jamais pensé la main gauche comme ça.'],
        ['הַשּׁוּרָה הָאַחֲרוֹנָה בַּמַּחְבֶּרֶת הַשְּׁמִינִית הִיא מִנּוֹבֶמְבֶּר שֶׁעָבַר.', 'hashoura haakharona bamakhbéret hashminit hi minovember sheavar.', 'La dernière ligne du huitième cahier date de novembre dernier.'],
        ['"יוֹם ה׳. אַרְבָּעִים דַּקּוֹת. שׁוּבֶּרְט. שָׁכַחְתִּי אֶת הַסּוֹף וּמָצָאתִי אוֹתוֹ שׁוּב."', '« yom hé. arbaim dakot. Shoubert. shakhakhti et hasof oumatsati oto shouv. »', '« Jeudi. Quarante minutes. Schubert. J’ai oublié la fin et je l’ai retrouvée. »'],
        ['אַחֲרֵי זֶה יֵשׁ חֲמִשִּׁים עַמּוּדִים רֵיקִים.', 'akharei zé yesh khamishim amoudim reikim.', 'Après ça il y a cinquante pages vides.']
      ],
      quiz: [
        { q: 'Que découvre Alex à propos de 1991 ?', opts: ['Un concert à Kiev devait avoir lieu en octobre', 'Sa mère avait déjà un piano en Israël', 'Son père savait tout'], a: 0 },
        { q: 'Que sont les textes écrits à partir de 2009 ?', opts: ['Des cours pour des élèves qu’elle n’avait pas', 'Des lettres à son fils', 'Des comptes'], a: 0 },
        { q: 'Que dit la dernière ligne du huitième cahier ?', opts: ['Qu’elle avait oublié la fin et l’a retrouvée', 'Qu’elle arrête de jouer', 'Qu’elle vend le piano'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Ce qu’elle ne m’a pas dit', titreHe: 'מָה שֶׁהִיא לֹא סִפְּרָה לִי',
      phrases: [
        ['נָסַעְתִּי לְבֵית הָאָבוֹת בְּיוֹם שִׁשִּׁי, וְלָקַחְתִּי אִתִּי אֶת הַמַּחְבֶּרֶת הָרִאשׁוֹנָה.', 'nassati leveit haavot beyom shishi, velakakhti iti et hamakhbéret harishona.', 'Je suis allé à la maison de retraite un vendredi, et j’ai emporté le premier cahier.'],
        ['בַּדֶּרֶךְ הֵכַנְתִּי בָּרֹאשׁ אֶת הַמִּשְׁפָּט הָרִאשׁוֹן, וְשִׁנִּיתִי אוֹתוֹ שֶׁבַע פְּעָמִים.', 'badérekh hekhanti barosh et hamishpat harishon, veshiniti oto shéva peamim.', 'En chemin j’ai préparé dans ma tête la première phrase, et je l’ai changée sept fois.'],
        ['מָצָאתִי אוֹתָהּ יוֹשֶׁבֶת בַּגִּנָּה, עִם שְׂמִיכָה עַל הַבִּרְכַּיִם, לַמְרוֹת שֶׁהָיָה חַם.', 'matsati ota yoshévet baguina, im smikha al habirkayim, lamrot shehaya kham.', 'Je l’ai trouvée assise dans le jardin, une couverture sur les genoux, bien qu’il fît chaud.'],
        ['הִיא הִכִּירָה אוֹתִי מִיָּד, וְזֶה כְּבָר לֹא קוֹרֶה בְּכָל בִּקּוּר.', 'hi hikira oti miyad, vezé kvar lo koré bekhol bikour.', 'Elle m’a reconnu tout de suite, et ça n’arrive plus à chaque visite.'],
        ['שָׁאַלְתִּי אֵיךְ הָאֹכֶל, וְהִיא אָמְרָה שֶׁהַמָּרָק מָלוּחַ מִדַּי.', 'shaalti eikh haokhel, vehi amra shehamarak maloukh miday.', 'J’ai demandé comment était la nourriture, et elle a dit que la soupe était trop salée.'],
        ['דִּבַּרְנוּ עֶשְׂרִים דַּקּוֹת עַל הַמָּרָק, כִּי לֹא הָיִיתִי מְסֻגָּל לְהַתְחִיל.', 'dibarnou esrim dakot al hamarak, ki lo hayiti messougal lehatkhil.', 'Nous avons parlé vingt minutes de la soupe, parce que je n’arrivais pas à commencer.'],
        ['בַּסּוֹף הוֹצֵאתִי אֶת הַמַּחְבֶּרֶת מֵהַתִּיק וְשַׂמְתִּי אוֹתָהּ עַל הַשֻּׁלְחָן.', 'basof hotseti et hamakhbéret mehatik vesamti ota al hashoulkhan.', 'À la fin j’ai sorti le cahier de mon sac et je l’ai posé sur la table.'],
        ['הִיא הִסְתַּכְּלָה עָלֶיהָ, וְהַפָּנִים שֶׁלָּהּ לֹא הִשְׁתַּנּוּ בִּכְלָל.', 'hi histakla aléha, vehapanim shela lo hishtanou bikhlal.', 'Elle l’a regardé, et son visage n’a pas changé du tout.'],
        ['"אָז הָלַכְתָּ לְשָׁם," הִיא אָמְרָה. לֹא שְׁאֵלָה — קְבִיעָה.', '« az halakhta lesham, » hi amra. lo sheela — kvia.', '« Alors tu y es allé », a-t-elle dit. Pas une question — une constatation.'],
        ['"לָמָּה לֹא סִפַּרְתְּ לָנוּ?" שָׁאַלְתִּי, וְהַקּוֹל שֶׁלִּי הָיָה גָּרוּעַ מִמָּה שֶׁתִּכְנַנְתִּי.', '« lama lo siparet lanou ? » shaalti, vehakol sheli haya garoua mima shetikhnanti.', '« Pourquoi tu ne nous l’as pas dit ? » ai-je demandé, et ma voix était pire que prévu.'],
        ['הִיא חָשְׁבָה הַרְבֵּה זְמַן, וְאָמְרָה מַשֶּׁהוּ שֶׁלֹּא צִפִּיתִי לוֹ.', 'hi khashva harbé zman, veamra mashéhou sheló tsipiti lo.', 'Elle a réfléchi longtemps, et a dit quelque chose que je n’attendais pas.'],
        ['"כִּי אִם הָיִיתִי מְסַפֶּרֶת, הָיִיתֶם מְבַקְשִׁים מִמֶּנִּי לְנַגֵּן."', '« ki im hayiti messapéret, hayitem mevakshim miméni lenaguen. »', '« Parce que si je l’avais dit, vous m’auriez demandé de jouer. »'],
        ['"וּמָה רַע בָּזֶה?"', '« ouma ra bazé ? »', '« Et quel mal y a-t-il à ça ? »'],
        ['"בַּהַתְחָלָה נִגַּנְתִּי רַע מְאוֹד," הִיא אָמְרָה. "שָׁלוֹשׁ שָׁנִים נִגַּנְתִּי רַע מְאוֹד."', '« bahatkhala niganti ra meod, » hi amra. « shalosh shanim niganti ra meod. »', '« Au début je jouais très mal », a-t-elle dit. « Pendant trois ans j’ai joué très mal. »'],
        ['"לֹא רָצִיתִי שֶׁתִּשְׁמְעוּ אוֹתִי כָּכָה, וְאַחַר כָּךְ כְּבָר הָיָה מְאֻחָר לְהַגִּיד."', '« lo ratsiti shetishmeou oti kakha, veakhar kakh kvar haya meoukhar lehaguid. »', '« Je ne voulais pas que vous m’entendiez comme ça, et après c’était déjà trop tard pour le dire. »'],
        ['זֶה הַהֶסְבֵּר הֲכִי פָּשׁוּט וַהֲכִי קָשֶׁה שֶׁשָּׁמַעְתִּי בְּחַיַּי.', 'zé hahesber hakhi pashout vahakhi kashé sheshamati bekhayai.', 'C’est l’explication la plus simple et la plus dure que j’aie entendue de ma vie.'],
        ['שָׁאַלְתִּי אִם הִיא רוֹצָה שֶׁנָּבִיא אֶת הַפְּסַנְתֵּר לְפֹה.', 'shaalti im hi rotsa shenavi et hapsanter lefo.', 'J’ai demandé si elle voulait qu’on amène le piano ici.'],
        ['"יֵשׁ פֹּה פְּסַנְתֵּר בָּאוּלָם," הִיא אָמְרָה. "רָאִיתִי אוֹתוֹ בַּיּוֹם שֶׁהִגַּעְתִּי."', '« yesh po psanter baoulam, » hi amra. « raiti oto bayom shehigati. »', '« Il y a un piano dans la salle », a-t-elle dit. « Je l’ai vu le jour où je suis arrivée. »'],
        ['"וְלָמָּה אַתְּ לֹא מְנַגֶּנֶת עָלָיו?"', '« velama at lo menaguénet alav ? »', '« Et pourquoi tu n’en joues pas ? »'],
        ['הִיא חִיְּכָה קְצָת וְאָמְרָה: "כִּי שָׁם רוֹאִים אוֹתִי."', 'hi khiyekha ktsat veamra : « ki sham roïm oti. »', 'Elle a un peu souri et a dit : « Parce que là-bas on me voit. »']
      ],
      quiz: [
        { q: 'Pourquoi Larissa n’a-t-elle rien dit ?', opts: ['On lui aurait demandé de jouer, et elle jouait mal au début', 'Elle avait honte de la dépense', 'Elle voulait faire une surprise'], a: 0 },
        { q: 'Combien de temps a-t-elle joué mal ?', opts: ['Trois ans', 'Trois mois', 'Vingt ans'], a: 0 },
        { q: 'Pourquoi ne joue-t-elle pas sur le piano de la maison de retraite ?', opts: ['Parce que là-bas on la voit', 'Il est désaccordé', 'Il est fermé à clé'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'La maison de retraite', titreHe: 'בֵּית הָאָבוֹת',
      phrases: [
        ['חָזַרְתִּי בְּיוֹם שְׁלִישִׁי, כִּי יוֹם שְׁלִישִׁי הוּא יוֹם שֶׁלָּהּ.', 'khazarti beyom shlishi, ki yom shlishi hou yom shela.', 'Je suis revenu un mardi, parce que le mardi est son jour.'],
        ['דִּבַּרְתִּי קֹדֶם עִם הַמְּנַהֶלֶת וְשָׁאַלְתִּי מָתֵי הָאוּלָם רֵיק.', 'dibarti kodem im hamnahélet veshaalti matai haoulam reik.', 'J’ai d’abord parlé à la directrice et demandé quand la salle était vide.'],
        ['הִיא אָמְרָה שֶׁבֵּין אַרְבַּע לְשֵׁשׁ אֵין שָׁם אַף אֶחָד, כִּי כֻּלָּם בַּחֲדָרִים.', 'hi amra shebein arba leshesh ein sham af ekhad, ki koulam bakhadarim.', 'Elle a dit qu’entre quatre et six il n’y a personne, parce que tout le monde est dans les chambres.'],
        ['שָׁאַלְתִּי אִם אֶפְשָׁר לִסְגֹּר אֶת הַדֶּלֶת, וְהִיא שָׁאֲלָה לָמָּה.', 'shaalti im efshar lisgor et hadélet, vehi shaala lama.', 'J’ai demandé si on pouvait fermer la porte, et elle a demandé pourquoi.'],
        ['הִסְבַּרְתִּי בִּשְׁתֵּי מִשְׁפָּטִים, וְהִיא לֹא שָׁאֲלָה יוֹתֵר.', 'hisbarti bishtei mishpatim, vehi lo shaala yoter.', 'J’ai expliqué en deux phrases, et elle n’a plus rien demandé.'],
        ['בְּאַרְבַּע הֵבֵאתִי אֶת אִמָּא לָאוּלָם בְּכִסֵּא גַּלְגַּלִּים.', 'bearba heveti et ima laoulam bekhissé galgalim.', 'À quatre heures j’ai amené maman dans la salle en fauteuil roulant.'],
        ['הִיא לֹא שָׁאֲלָה לְאָן אֲנַחְנוּ הוֹלְכִים, וְזֶה אוֹמֵר שֶׁהִיא יָדְעָה.', 'hi lo shaala lean anakhnou holkhim, vezé omer shehi yadaa.', 'Elle n’a pas demandé où nous allions, ce qui veut dire qu’elle savait.'],
        ['סָגַרְתִּי אֶת הַדֶּלֶת וְהִתְיַשַּׁבְתִּי בַּשּׁוּרָה הָאַחֲרוֹנָה, הֲכִי רָחוֹק שֶׁאֶפְשָׁר.', 'sagarti et hadélet vehityashavti bashoura haakharona, hakhi rakhok sheefshar.', 'J’ai fermé la porte et je me suis assis au dernier rang, le plus loin possible.'],
        ['הַפְּסַנְתֵּר בָּאוּלָם הוּא פְּסַנְתֵּר זוֹל שֶׁל בֵּית סֵפֶר, וְהוּא לֹא הָיָה מְכֻוָּן.', 'hapsanter baoulam hou psanter zol shel beit séfer, vehou lo haya mekhouvan.', 'Le piano de la salle est un piano bon marché d’école, et il n’était pas accordé.'],
        ['הִיא יָשְׁבָה מוּלוֹ שָׁלוֹשׁ דַּקּוֹת בְּלִי לָגַעַת בִּכְלוּם.', 'hi yashva moulo shalosh dakot bli lagaat bikhloum.', 'Elle est restée trois minutes devant sans rien toucher.'],
        ['אַחַר כָּךְ הִיא שָׂמָה אֶת שְׁתֵּי הַיָּדַיִם עַל הַקְּלִידִים, וְלֹא לָחֲצָה.', 'akhar kakh hi sama et shtei hayadayim al haklidim, veló lakhatsa.', 'Puis elle a posé ses deux mains sur les touches, sans appuyer.'],
        ['אֲנִי מְלַמֵּד מוּסִיקָה, וַאֲנִי יוֹדֵעַ מָה זֶה אוֹמֵר כְּשֶׁיָּדַיִם יוֹדְעוֹת אֶת הַדֶּרֶךְ.', 'ani melamed mousika, vaani yodéa ma zé omer kshe-yadayim yodot et hadérekh.', 'J’enseigne la musique, et je sais ce que ça veut dire quand des mains connaissent le chemin.'],
        ['הִיא נִגְּנָה אַרְבָּעִים דַּקּוֹת בְּלִי תָּוִים וּבְלִי לַעֲצֹר.', 'hi nigna arbaim dakot bli tavim ouvli laatsor.', 'Elle a joué quarante minutes sans partition et sans s’arrêter.'],
        ['הָיוּ טָעֻיּוֹת, וְהָיוּ מְקוֹמוֹת שֶׁבָּהֶם הִיא חָזְרָה עַל אוֹתוֹ מִשְׁפָּט שָׁלוֹשׁ פְּעָמִים.', 'hayou taouyot, vehayou mekomot shebahem hi khazra al oto mishpat shalosh peamim.', 'Il y a eu des fautes, et des endroits où elle a repris la même phrase trois fois.'],
        ['זֶה לֹא הָיָה קוֹנְצֶרְט. זֶה הָיָה מַשֶּׁהוּ אַחֵר, וְאֵין לִי מִלָּה בִּשְׁבִילוֹ.', 'zé lo haya kontsert. zé haya mashéhou akher, veein li mila bishvilo.', 'Ce n’était pas un concert. C’était autre chose, et je n’ai pas de mot pour ça.'],
        ['בְּאֵיזֶשֶׁהוּ שָׁלָב שַׂמְתִּי לֵב שֶׁהַדֶּלֶת נִפְתְּחָה קְצָת.', 'beeizéshéhou shalav samti lev shehadélet niftekha ktsat.', 'À un moment j’ai remarqué que la porte s’était un peu ouverte.'],
        ['מֵאָחוֹר עָמְדוּ שֵׁשׁ אוֹ שֶׁבַע נָשִׁים וְהָאָח מֵהַקּוֹמָה הַשְּׁנִיָּה.', 'meakhor amdou shesh o shéva nashim vehaakh mehakoma hashniya.', 'Derrière se tenaient six ou sept femmes et l’infirmier du deuxième étage.'],
        ['אַף אֶחָד לֹא דִּבֵּר וְאַף אֶחָד לֹא נִכְנַס.', 'af ekhad lo diber veaf ekhad lo nikhnas.', 'Personne ne parlait et personne n’est entré.'],
        ['כְּשֶׁהִיא סִיְּמָה, הִיא הוֹרִידָה אֶת הַיָּדַיִם לַבִּרְכַּיִם וְיָשְׁבָה בְּשֶׁקֶט.', 'kshehi siyema, hi horida et hayadayim labirkayim veyashva beshéket.', 'Quand elle a eu fini, elle a laissé tomber ses mains sur ses genoux et est restée tranquille.'],
        ['אַחַר כָּךְ הִיא אָמְרָה, בְּלִי לְהִסְתּוֹבֵב: "הַפְּסַנְתֵּר הַזֶּה צָרִיךְ כַּוָּנָן."', 'akhar kakh hi amra, bli lehistovev : « hapsanter hazé tsarikh kavanan. »', 'Puis elle a dit, sans se retourner : « Ce piano a besoin d’un accordeur. »']
      ],
      quiz: [
        { q: 'Quel jour Alex choisit-il ?', opts: ['Un mardi, parce que c’est son jour', 'Un vendredi', 'Un dimanche'], a: 0 },
        { q: 'Combien de temps joue Larissa ?', opts: ['Quarante minutes, sans partition', 'Trois minutes', 'Deux heures'], a: 0 },
        { q: 'Que dit-elle à la fin ?', opts: ['Que le piano a besoin d’un accordeur', 'Qu’elle veut rentrer', 'Qu’elle ne jouera plus'], a: 0 }
      ]
    },
    {
      num: 11, titre: 'Elle joue', titreHe: 'הִיא מְנַגֶּנֶת',
      phrases: [
        ['מֵאָז אוֹתוֹ יוֹם שְׁלִישִׁי, הִיא מְנַגֶּנֶת בָּאוּלָם פַּעֲמַיִם בְּשָׁבוּעַ.', 'meaz oto yom shlishi, hi menaguénet baoulam paamayim beshavoua.', 'Depuis ce mardi-là, elle joue dans la salle deux fois par semaine.'],
        ['הַדֶּלֶת כְּבָר לֹא סְגוּרָה, כִּי אַחֲרֵי שְׁלוֹשָׁה שָׁבוּעוֹת הִיא בִּקְּשָׁה לִפְתֹּחַ אוֹתָהּ.', 'hadélet kvar lo sgoura, ki akharei shlosha shavouot hi bikésha liftoakh ota.', 'La porte n’est plus fermée, parce qu’au bout de trois semaines elle a demandé à l’ouvrir.'],
        ['בָּאִים בְּעֵרֶךְ עֶשְׂרִים אֲנָשִׁים, וְרֻבָּם מְבֻגָּרִים מִמֶּנָּה.', 'baim beérekh esrim anashim, veroubam mevougarim miména.', 'Il vient environ vingt personnes, et la plupart sont plus âgées qu’elle.'],
        ['הֵבֵאתִי כַּוָּנָן מִתֵּל אָבִיב, וְהוּא עָבַד עַל הַפְּסַנְתֵּר אַרְבַּע שָׁעוֹת.', 'heveti kavanan miTel Aviv, vehou avad al hapsanter arba shaot.', 'J’ai fait venir un accordeur de Tel-Aviv, et il a travaillé quatre heures sur le piano.'],
        ['הוּא אָמַר לִי שֶׁזֶּה כְּלִי גָּרוּעַ אֲבָל שֶׁאֶפְשָׁר לְהוֹצִיא מִמֶּנּוּ מַשֶּׁהוּ.', 'hou amar li shezé kli garoua aval sheefshar lehotsi miménou mashéhou.', 'Il m’a dit que c’est un mauvais instrument mais qu’on peut en tirer quelque chose.'],
        ['אִמָּא אָמְרָה אֶת אוֹתוֹ דָּבָר עָלָיו, בְּמִלִּים כִּמְעַט זֵהוֹת.', 'ima amra et oto davar alav, bemilim kimat zehot.', 'Maman a dit la même chose de lui, en des mots presque identiques.'],
        ['בְּאֶמְצַע מַאי הֵבֵאתִי לְשָׁם אֶת הַמַּחְבָּרוֹת.', 'beemtsa mai heveti lesham et hamakhbarot.', 'À la mi-mai j’ai apporté les cahiers là-bas.'],
        ['הִנַּחְתִּי אוֹתָן עַל הַשֻּׁלְחָן בַּחֶדֶר שֶׁלָּהּ וְאָמַרְתִּי שֶׁהֵן שֶׁלָּהּ.', 'hinakhti otan al hashoulkhan bakhéder shela veamarti shehen shela.', 'Je les ai posés sur la table de sa chambre et j’ai dit qu’ils étaient à elle.'],
        ['הִיא לֹא פָּתְחָה אוֹתָן, אֲבָל הִיא שָׂמָה עֲלֵיהֶן אֶת הַיָּד.', 'hi lo patkha otan, aval hi sama alehen et hayad.', 'Elle ne les a pas ouverts, mais elle a posé la main dessus.'],
        ['הַזִּכָּרוֹן שֶׁלָּהּ מַמְשִׁיךְ לָלֶכֶת, וְזֶה לֹא עוֹצֵר בִּגְלַל מוּסִיקָה.', 'hazikaron shela mamshikh lalékhet, vezé lo otser biglal mousika.', 'Sa mémoire continue de partir, et ça ne s’arrête pas à cause de la musique.'],
        ['בַּשָּׁבוּעַ שֶׁעָבַר הִיא קָרְאָה לִי בַּשֵּׁם שֶׁל אָחִיהָ, שֶׁמֵּת בְּשִׁבְעִים וָשֵׁשׁ.', 'bashavoua sheavar hi kara li bashem shel akhiha, shemet beshivim vashesh.', 'La semaine dernière elle m’a appelé par le nom de son frère, mort en soixante-seize.'],
        ['אֲבָל אֶת שׁוּבֶּרְט הִיא לֹא שׁוֹכַחַת, וְאֶת הַיָּד הַשְּׂמָאלִית הִיא לֹא שׁוֹכַחַת.', 'aval et Shoubert hi lo shokhakhat, veet hayad hasmalit hi lo shokhakhat.', 'Mais Schubert, elle ne l’oublie pas, et la main gauche, elle ne l’oublie pas.'],
        ['אֲחוֹתִי הִגִּיעָה מִבֶּרְלִין בְּאַפְּרִיל, לְשִׁשָּׁה יָמִים.', 'akhoti higuia miBerlin beapril, leshisha yamim.', 'Ma sœur est venue de Berlin en avril, pour six jours.'],
        ['הִיא יָשְׁבָה בָּאוּלָם וּבָכְתָה בְּשֶׁקֶט אַרְבָּעִים דַּקּוֹת, וְאַחַר כָּךְ כָּעֲסָה עָלַי.', 'hi yashva baoulam ouvakhta beshéket arbaim dakot, veakhar kakh kaassa alai.', 'Elle est restée dans la salle et a pleuré en silence quarante minutes, puis s’est fâchée contre moi.'],
        ['"לָמָּה גִּלִּיתָ אֶת זֶה רַק עַכְשָׁו?" הִיא שָׁאֲלָה, כְּאִלּוּ זֹאת אַשְׁמָתִי.', '« lama guilita et zé rak akhshav ? » hi shaala, keilou zot ashmati.', '« Pourquoi tu as découvert ça seulement maintenant ? » a-t-elle demandé, comme si c’était ma faute.'],
        ['אָמַרְתִּי לָהּ שֶׁזֹּאת בֶּאֱמֶת אַשְׁמָתִי, כִּי גַּרְתִּי עֶשְׂרִים דַּקּוֹת מִמֶּנָּה.', 'amarti la shezot beemet ashmati, ki garti esrim dakot miména.', 'Je lui ai dit que c’était vraiment ma faute, parce que j’habitais à vingt minutes d’elle.'],
        ['הִיא אָמְרָה שֶׁזֹּאת גַּם הָאַשְׁמָה שֶׁלָּהּ, וְאָז הִפְסַקְנוּ לְחַלֵּק אַשְׁמוֹת.', 'hi amra shezot gam haashma shela, veaz hifsaknou lekhalek ashmot.', 'Elle a dit que c’était aussi sa faute à elle, et alors nous avons arrêté de distribuer les fautes.'],
        ['הַמַּחְסָן בְּהֶרְצְל 44 עוֹד שֶׁלָּנוּ. אֲנִי מְשַׁלֵּם אֶת הַשְּׂכִירוּת.', 'hamakhsan beHertsl arbaim vearba od shelanou. ani meshalem et haskhirout.', 'Le box de Hertzl 44 est encore à nous. Je paie le loyer.'],
        ['אֲחוֹתִי שָׁאֲלָה אִם לֹא עֲדִיף לִמְכֹּר אֶת הַפְּסַנְתֵּר.', 'akhoti shaala im lo adif limkor et hapsanter.', 'Ma sœur a demandé s’il ne valait pas mieux vendre le piano.'],
        ['אָמַרְתִּי שֶׁאוּלַי, בְּעוֹד שָׁנָה. שְׁנֵינוּ יָדַעְנוּ שֶׁזֶּה לֹא יִקְרֶה.', 'amarti sheoulai, beod shana. shneinou yadanou shezé lo yikré.', 'J’ai dit peut-être, dans un an. Nous savions tous les deux que ça n’arriverait pas.']
      ],
      quiz: [
        { q: 'Que se passe-t-il depuis ce mardi ?', opts: ['Larissa joue deux fois par semaine devant une vingtaine de gens', 'Elle refuse de rejouer', 'Elle donne des cours'], a: 0 },
        { q: 'Qu’est-ce que la mémoire de Larissa n’oublie pas ?', opts: ['Schubert et la main gauche', 'Les prénoms', 'La date'], a: 0 },
        { q: 'Que décident Alex et sa sœur pour le piano ?', opts: ['Ils gardent le box, en disant « peut-être dans un an »', 'Ils le vendent', 'Ils le donnent à l’école'], a: 0 }
      ]
    },
    {
      num: 12, titre: 'Ce que j’enseigne', titreHe: 'מָה שֶׁאֲנִי מְלַמֵּד',
      phrases: [
        ['אֲנִי מְלַמֵּד מוּסִיקָה לְיַלְדֵי כִּתָּה ז׳ עַד י״ב, וְרֻבָּם לֹא יִהְיוּ מוּסִיקָאִים.', 'ani melamed mousika leyaldei kita zayin ad youd bet, veroubam lo yihyou mousikaïm.', 'J’enseigne la musique de la cinquième à la terminale, et la plupart ne seront pas musiciens.'],
        ['שְׁמוֹנֶה עֶשְׂרֵה שָׁנִים אָמַרְתִּי לָהֶם אֶת אוֹתוֹ מִשְׁפָּט בַּשִּׁעוּר הָרִאשׁוֹן.', 'shmoné esré shanim amarti lahem et oto mishpat bashiour harishon.', 'Pendant dix-huit ans je leur ai dit la même phrase au premier cours.'],
        ['"מִי שֶׁלֹּא מִתְאַמֵּן כָּל יוֹם, שֶׁלֹּא יַתְחִיל."', '« mi sheló mitamen kol yom, sheló yatkhil. »', '« Qui ne travaille pas tous les jours, qu’il ne commence pas. »'],
        ['הִפְסַקְתִּי לְהַגִּיד אֶת זֶה בְּסֶפְּטֶמְבֶּר.', 'hifsakti lehaguid et zé besseptémber.', 'J’ai arrêté de dire ça en septembre.'],
        ['הַשָּׁנָה אֲנִי אוֹמֵר לָהֶם מַשֶּׁהוּ אַחֵר, וְזֶה לֹא רַעְיוֹן שֶׁלִּי.', 'hashana ani omer lahem mashéhou akher, vezé lo rayon sheli.', 'Cette année je leur dis autre chose, et ce n’est pas mon idée.'],
        ['"אַתֶּם יְכוֹלִים לַעֲצֹר לְעֶשְׂרִים שָׁנָה וְלַחֲזֹר. זֶה יִהְיֶה קָשֶׁה, וְזֶה אֶפְשָׁרִי."', '« atem yekholim laatsor leesrim shana velakhazor. zé yihyé kashé, vezé efshari. »', '« Vous pouvez arrêter vingt ans et revenir. Ce sera dur, et c’est possible. »'],
        ['תַּלְמִיד אֶחָד שָׁאַל אוֹתִי אֵיךְ אֲנִי יוֹדֵעַ.', 'talmid ekhad shaal oti eikh ani yodéa.', 'Un élève m’a demandé comment je le sais.'],
        ['סִפַּרְתִּי לוֹ עַל אִשָּׁה שֶׁשָּׂכְרָה מַחְסָן בְּמֶשֶׁךְ עֶשְׂרִים וּשְׁמוֹנֶה שָׁנִים.', 'siparti lo al isha sheshakhra makhsan bemeshekh esrim ushmoné shanim.', 'Je lui ai parlé d’une femme qui a loué un box pendant vingt-huit ans.'],
        ['לֹא אָמַרְתִּי שֶׁזֹּאת אִמָּא שֶׁלִּי, כִּי זֶה הָיָה מְשַׁנֶּה אֶת הַסִּפּוּר.', 'lo amarti shezot ima sheli, ki zé haya meshané et hassipour.', 'Je n’ai pas dit que c’était ma mère, parce que ça aurait changé l’histoire.'],
        ['בְּסוֹף הַשִּׁעוּר הוּא נִשְׁאַר וְשָׁאַל אִם אֶפְשָׁר לָבוֹא בְּשִׁשִּׁי לְנַגֵּן.', 'besof hashiour hou nishar veshaal im efshar lavo beshishi lenaguen.', 'À la fin du cours il est resté et a demandé s’il pouvait venir jouer le vendredi.'],
        ['אָמַרְתִּי לוֹ שֶׁכֵּן, וְעַכְשָׁו בָּאִים חֲמִשָּׁה.', 'amarti lo sheken, veakhshav baim khamisha.', 'Je lui ai dit oui, et maintenant ils viennent à cinq.'],
        ['בְּאוֹגוּסְט אֲנִי לוֹקֵחַ אוֹתָם לְבֵית הָאָבוֹת לְנַגֵּן שָׁם.', 'beogoust ani lokéakh otam leveit haavot lenaguen sham.', 'En août je les emmène à la maison de retraite pour y jouer.'],
        ['אִמָּא לֹא תָּבִין מִי הֵם, וְזֶה בְּסֵדֶר.', 'ima lo tavin mi hem, vezé beséder.', 'Maman ne comprendra pas qui ils sont, et ce n’est pas grave.'],
        ['הַמַּחְבֶּרֶת הַתְּשִׁיעִית מֻנַּחַת עַכְשָׁו עַל הַפְּסַנְתֵּר בְּהֶרְצְל 44.', 'hamakhbéret hatshi-it mounakhat akhshav al hapsanter beHertsl arbaim vearba.', 'Le neuvième cahier est maintenant posé sur le piano de Hertzl 44.'],
        ['אֲנִי הוֹלֵךְ לְשָׁם בְּיוֹם שְׁלִישִׁי וּבְיוֹם חֲמִישִׁי, מֵאַרְבַּע עַד שֵׁשׁ וָחֵצִי.', 'ani holekh lesham beyom shlishi ouveyom khamishi, mearba ad shesh vakhétsi.', 'J’y vais le mardi et le jeudi, de quatre heures à six heures et demie.'],
        ['אֲנִי מְנַגֵּן רַע מְאוֹד, כִּי לֹא נִגַּנְתִּי שְׁלוֹשִׁים שָׁנָה.', 'ani menaguen ra meod, ki lo niganti shloshim shana.', 'Je joue très mal, parce que je n’ai pas joué depuis trente ans.'],
        ['בַּשּׁוּרָה הָרִאשׁוֹנָה שֶׁלִּי כָּתַבְתִּי בְּדִיּוּק מָה שֶׁהִיא כָּתְבָה בְּתִשְׁעִים וּשְׁמוֹנֶה.', 'bashoura harishona sheli katavti bediyouk ma shehi katva betishim ushmoné.', 'Sur ma première ligne j’ai écrit exactement ce qu’elle avait écrit en quatre-vingt-dix-huit.'],
        ['"הַיָּדַיִם לֹא זוֹכְרוֹת."', '« hayadayim lo zokhrot. »', '« Les mains ne se souviennent pas. »'],
        ['זֶה לֹא נָכוֹן, כַּמּוּבָן. הֵן זוֹכְרוֹת, וְזֶה לוֹקֵחַ זְמַן.', 'zé lo nakhon, kamouvan. hen zokhrot, vezé lokéakh zman.', 'Ce n’est pas vrai, bien sûr. Elles se souviennent, et ça prend du temps.'],
        ['יֵשׁ לִי עֶשְׂרִים וּשְׁמוֹנֶה שָׁנִים לְהוֹכִיחַ אֶת זֶה, וְאוּלַי קְצָת יוֹתֵר.', 'yesh li esrim ushmoné shanim lehokhiakh et zé, veoulai ktsat yoter.', 'J’ai vingt-huit ans pour le prouver, et peut-être un peu plus.']
      ],
      quiz: [
        { q: 'Que disait Alex à ses élèves pendant dix-huit ans ?', opts: ['Qui ne travaille pas tous les jours ne doit pas commencer', 'Qu’il faut aimer Schubert', 'Qu’il faut jouer en public'], a: 0 },
        { q: 'Que leur dit-il maintenant ?', opts: ['Qu’on peut arrêter vingt ans et revenir', 'Qu’il faut travailler deux fois plus', 'Rien du tout'], a: 0 },
        { q: 'Qu’écrit Alex sur la première ligne de son propre cahier ?', opts: ['« Les mains ne se souviennent pas »', '« Bach aide »', 'La date seulement'], a: 0 }
      ]
    }
  ]
};
