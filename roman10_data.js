/* Dixième roman : « La maison numéro quatorze » (הַבַּיִת מִסְפָּר אַרְבַּע עֶשְׂרֵה), un kibboutz de la vallée.
   Niveau B1, le premier du site : phrases longues, subordonnées (לַמְרוֹת שֶׁ, כְּדֵי שֶׁ, בִּזְמַן שֶׁ,
   בְּמֶשֶׁךְ), temps mêlés dans une même phrase, discours indirect (הִיא אָמְרָה שֶׁ…, שָׁאֲלָה אִם…),
   irréel du passé (אִם הָיִיתִי יוֹדַעַת, הָיִיתִי בָּאָה) et passif (נִבְנָה, נֶהֶרְסָה, נִכְתַּב, הֻחְלַט).
   Douze chapitres de vingt phrases. Narratrice : une architecte de quarante-cinq ans. */
const ROMAN10 = {
  id: 'arbaesre',
  titre: 'La maison numéro quatorze',
  titreHe: 'הַבַּיִת מִסְפָּר אַרְבַּע עֶשְׂרֵה',
  em: '🏡',
  niveau: 'B1',
  accroche: 'Une semaine pour vider la maison de sa mère — et quarante ans à relire.',
  resume: "Ruth est morte en février. Le kibboutz où elle a vécu cinquante-huit ans propose de racheter sa maison, et Yaël, architecte à Tel-Aviv, monte au nord pour la vider. Sous le lit, dans une boîte à chaussures, elle trouve ce que sa mère n'avait raconté à personne.",
  chapitres: [
    {
      num: 1, titre: 'La lettre du kibboutz', titreHe: 'הַמִּכְתָּב מֵהַקִּבּוּץ',
      phrases: [
        ['שְׁמִי יָעֵל, וַאֲנִי בַּת אַרְבָּעִים וְחָמֵשׁ.', 'shmi Yael, vaani bat arbaim vekhamesh.', "Je m'appelle Yaël, et j'ai quarante-cinq ans."],
        ['אֲנִי אַדְרִיכָלִית, וַאֲנִי גָּרָה בְּתֵל אָבִיב כְּבָר עֶשְׂרִים וּשְׁתַּיִם שָׁנָה.', 'ani adrikhalit, vaani gara beTel Aviv kvar esrim ushtayim shana.', "Je suis architecte, et j'habite à Tel-Aviv depuis vingt-deux ans."],
        ['גָּדַלְתִּי בְּקִבּוּץ בָּעֵמֶק, בַּצָּפוֹן, אֲבָל כִּמְעַט לֹא חָזַרְתִּי לְשָׁם.', 'gadalti bekibuts baémek, batsafon, aval kimat lo khazarti lesham.', "J'ai grandi dans un kibboutz de la vallée, au nord, mais je n'y suis presque jamais retournée."],
        ['אִמָּא שֶׁלִּי, רוּת, מֵתָה בְּפֶבְּרוּאָר, אַחֲרֵי מַחֲלָה אֲרֻכָּה.', 'ima sheli, Rut, meta beFebruar, akharei makhala arukha.', 'Ma mère, Ruth, est morte en février, après une longue maladie.'],
        ['הַלְּוָיָה הָיְתָה בַּקִּבּוּץ, וּבָאוּ אֵלֶיהָ מֵאָה וְשִׁשִּׁים אִישׁ.', 'halvaya haita bakibuts, uvau eleha mea veshishim ish.', "L'enterrement a eu lieu au kibboutz, et cent soixante personnes sont venues."],
        ['רֻבָּם סִפְּרוּ לִי דְּבָרִים עַל אִמָּא שֶׁלֹּא יָדַעְתִּי.', 'rubam sipru li dvarim al ima shelo yadati.', "La plupart m'ont raconté sur ma mère des choses que je ne savais pas."],
        ['בְּאַפְּרִיל קִבַּלְתִּי מִכְתָּב מֵהַמַּזְכִּירוּת שֶׁל הַקִּבּוּץ.', 'beApril kibalti mikhtav mehamazkirut shel hakibuts.', "En avril j'ai reçu une lettre du secrétariat du kibboutz."],
        ['נִכְתַּב בּוֹ שֶׁהַבַּיִת מִסְפָּר אַרְבַּע עֶשְׂרֵה עוֹמֵד רֵיק מִפֶבְּרוּאָר.', 'nikhtav bo shehabayit mispar arba esre omed reik miFebruar.', 'Il y était écrit que la maison numéro quatorze est vide depuis février.'],
        ['נִכְתַּב בּוֹ גַּם שֶׁהַקִּבּוּץ מוּכָן לִקְנוֹת אוֹתוֹ מֵאִתָּנוּ.', 'nikhtav bo gam shehakibuts mukhan liknot oto meitanu.', "Il y était écrit aussi que le kibboutz est prêt à nous l'acheter."],
        ['"אֲנַחְנוּ מְבַקְּשִׁים תְּשׁוּבָה עַד סוֹף מַאי," נֶאֱמַר בַּשּׁוּרָה הָאַחֲרוֹנָה.', 'anakhnu mevakshim tshuva ad sof Mai, neemar bashura haakharona.', '« Nous demandons une réponse avant fin mai », disait la dernière ligne.'],
        ['הָאָח שֶׁלִּי, גִּדְעוֹן, גָּר בְּבּוֹסְטוֹן כְּבָר חֲמֵשׁ עֶשְׂרֵה שָׁנָה.', 'haakh sheli, Guidon, gar beBoston kvar khamesh esre shana.', 'Mon frère, Gidon, vit à Boston depuis quinze ans.'],
        ['הוּא הִתְקַשֵּׁר בְּאוֹתוֹ עֶרֶב וְאָמַר שֶׁצָּרִיךְ לִמְכֹּר מַהֵר.', 'hu hitkasher beoto érev veamar shetsarikh limkor maher.', "Il a appelé le soir même et a dit qu'il fallait vendre vite."],
        ['הוּא אָמַר שֶׁאֵין לָנוּ מָה לַעֲשׂוֹת עִם בַּיִת בַּצָּפוֹן.', 'hu amar sheein lanu ma laasot im bayit batsafon.', "Il a dit que nous n'avions rien à faire d'une maison dans le nord."],
        ['אָמַרְתִּי לוֹ שֶׁאֲנִי צְרִיכָה לַחֲשֹׁב, וְהוּא צָחַק.', 'amarti lo sheani tsrikha lakhashov, vehu tsakhak.', "Je lui ai dit que j'avais besoin de réfléchir, et il a ri."],
        ['"אַתְּ לֹא הָיִית שָׁם שְׁמוֹנֶה שָׁנִים," הוּא אָמַר.', 'at lo hayit sham shmoné shanim, hu amar.', "« Tu n'y es pas allée depuis huit ans », a-t-il dit."],
        ['זֶה הָיָה נָכוֹן, וְזֶה הָיָה בְּדִיּוּק מָה שֶׁהִפְרִיעַ לִי.', 'ze haya nakhon, veze haya bediyuk ma shehifria li.', "C'était vrai, et c'était exactement ce qui me dérangeait."],
        ['אִם הָיִיתִי בָּאָה לְבַקֵּר יוֹתֵר, אוּלַי הַהַחְלָטָה הָיְתָה קַלָּה.', 'im hayiti baa levaker yoter, ulai hahakhlata haita kala.', "Si j'étais venue plus souvent, la décision aurait peut-être été facile."],
        ['בַּלַּיְלָה הוֹצֵאתִי מֵאָרוֹן תְּמוּנָה שֶׁל הַבַּיִת.', 'balaila hotseti mearon tmuna shel habayit.', "La nuit, j'ai sorti d'une armoire une photo de la maison."],
        ['בַּתְּמוּנָה אֲנִי בַּת שֶׁבַע, עוֹמֶדֶת בַּדֶּלֶת עִם שִׂמְלָה כְּחֻלָּה.', 'batmuna ani bat shéva, omédet badélet im simla kekhula.', "Sur la photo j'ai sept ans, debout dans la porte avec une robe bleue."],
        ['לְמָחֳרָת לָקַחְתִּי שָׁבוּעַ חֻפְשָׁה וְנָסַעְתִּי צָפוֹנָה.', 'lemokhorat lakakhti shavua khufsha venasati tsafona.', "Le lendemain, j'ai pris une semaine de congé et je suis partie vers le nord."]
      ],
      quiz: [
        { q: 'Que propose le kibboutz à Yaël et son frère ?', opts: ['De racheter la maison de leur mère', 'De leur louer une chambre', 'De venir y travailler'], a: 0 },
        { q: 'Que veut faire Gidon ?', opts: ['Vendre vite', 'Garder la maison', 'Revenir vivre au kibboutz'], a: 0 },
        { q: 'Depuis combien de temps Yaël n’était-elle pas venue ?', opts: ['Huit ans', 'Deux ans', 'Vingt-deux ans'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'La route vers le nord', titreHe: 'הַדֶּרֶךְ צָפוֹנָה',
      phrases: [
        ['יָצָאתִי מִתֵּל אָבִיב בְּשֶׁבַע בַּבֹּקֶר, לִפְנֵי הַפְּקָקִים.', 'yatsati miTel Aviv besheva baboker, lifnei haprakim.', 'Je suis sortie de Tel-Aviv à sept heures du matin, avant les embouteillages.'],
        ['הַדֶּרֶךְ לָעֵמֶק לוֹקַחַת שָׁעָה וְאַרְבָּעִים דַּקּוֹת.', 'hadérekh laémek lokakhat shaa vearbaim dakot.', 'La route vers la vallée prend une heure quarante.'],
        ['נָהַגְתִּי אֶת הַדֶּרֶךְ הַזֹּאת מֵאוֹת פְּעָמִים כְּשֶׁהָיִיתִי צְעִירָה.', 'nahagti et hadérekh hazot meot peamim keshehayiti tseira.', "J'ai fait cette route des centaines de fois quand j'étais jeune."],
        ['אַחֲרֵי חֲדֵרָה הַנּוֹף מִשְׁתַּנֶּה, וְהַכֹּל נִהְיֶה יָרֹק יוֹתֵר.', 'akharei Khadera hanof mishtané, vehakol nihyé yarok yoter.', 'Après Hadera, le paysage change, et tout devient plus vert.'],
        ['הַשָּׂדוֹת בָּאָבִיב צְהֻבִּים, וְהֶהָרִים נִרְאִים קְרוֹבִים מְאוֹד.', 'hasadot baaviv tsehubim, veheharim nirim krovim meod.', 'Les champs au printemps sont jaunes, et les montagnes paraissent toutes proches.'],
        ['בְּדֶרֶךְ כְּלָל אֲנִי שׁוֹמַעַת חֲדָשׁוֹת בַּמְּכוֹנִית, אֲבָל הַפַּעַם כִּבִּיתִי אֶת הָרַדְיוֹ.', 'bedérekh klal ani shomaat khadashot bamkhonit, aval hapaam kibiti et haradio.', "D'habitude j'écoute les informations en voiture, mais cette fois j'ai éteint la radio."],
        ['חָשַׁבְתִּי עַל מָה שֶׁאֲנִי צְרִיכָה לַעֲשׂוֹת בַּשָּׁבוּעַ הַזֶּה.', 'khashavti al ma sheani tsrikha laasot bashavua haze.', "Je pensais à ce que je devais faire cette semaine-là."],
        ['לְרוֹקֵן בַּיִת שֶׁל אִשָּׁה שֶׁגָּרָה בּוֹ חֲמִשִּׁים וּשְׁמוֹנֶה שָׁנִים.', 'leroken bayit shel isha shegara bo khamishim ushmoné shanim.', "Vider la maison d'une femme qui y a vécu cinquante-huit ans."],
        ['לְהַחְלִיט אִם לִמְכֹּר אוֹתוֹ אוֹ לֹא.', 'lehakhlit im limkor oto o lo.', "Décider s'il faut la vendre ou non."],
        ['לַעֲנוֹת לְגִדְעוֹן, שֶׁמְּחַכֶּה לִתְשׁוּבָה.', 'laanot leGuidon, shemekhaké litshuva.', 'Répondre à Gidon, qui attend une réponse.'],
        ['בִּזְמַן שֶׁנָּהַגְתִּי נִזְכַּרְתִּי בְּמַשֶּׁהוּ שֶׁאִמָּא אָמְרָה לִי לִפְנֵי שָׁנָה.', 'bizman shenahagti nizkarti bemashéhu sheima amra li lifnei shana.', "Pendant que je conduisais, je me suis souvenue de quelque chose que ma mère m'avait dit un an plus tôt."],
        ['הִיא אָמְרָה: "יֵשׁ דְּבָרִים שֶׁתָּבִינִי רַק אַחֲרֵי שֶׁאֲנִי לֹא אֶהְיֶה."', 'hi amra: yesh dvarim shetavini rak akharei sheani lo ehyé.', "Elle avait dit : « Il y a des choses que tu ne comprendras qu'après que je ne serai plus là. »"],
        ['לֹא שָׁאַלְתִּי אוֹתָהּ לְמָה הִיא מִתְכַּוֶּנֶת, כִּי לֹא רָצִיתִי לְדַבֵּר עַל זֶה.', 'lo shaalti ota lema hi mitkavénet, ki lo ratsiti ledaber al ze.', "Je ne lui ai pas demandé ce qu'elle voulait dire, parce que je ne voulais pas en parler."],
        ['עַכְשָׁו כְּבָר אִי אֶפְשָׁר לִשְׁאֹל.', 'akhshav kvar i efshar lishol.', "Maintenant, il n'est plus possible de demander."],
        ['הִגַּעְתִּי לַשַּׁעַר שֶׁל הַקִּבּוּץ בְּתֵשַׁע וָרֶבַע.', 'higati lashaar shel hakibuts betesha varéva.', 'Je suis arrivée à la porte du kibboutz à neuf heures et quart.'],
        ['הַשּׁוֹמֵר הָיָה בָּחוּר צָעִיר שֶׁלֹּא הִכִּיר אוֹתִי.', 'hashomer haya bakhur tsair shelo hikir oti.', 'Le gardien était un jeune homme qui ne me connaissait pas.'],
        ['"אֶל מִי אַתְּ?" הוּא שָׁאַל.', 'el mi at? hu shaal.', '« Chez qui allez-vous ? » a-t-il demandé.'],
        ['"אֶל הַבַּיִת שֶׁלִּי," אָמַרְתִּי, וְהִתְחָרַטְתִּי מִיָּד.', 'el habayit sheli, amarti, vehitkharatti miyad.', "« Chez moi », ai-je dit, et je l'ai regretté aussitôt."],
        ['הוּא פָּתַח אֶת הַשַּׁעַר בְּלִי לִשְׁאֹל עוֹד שְׁאֵלוֹת.', 'hu patakh et hashaar bli lishol od shelot.', "Il a ouvert la porte sans poser d'autres questions."],
        ['נָסַעְתִּי לְאַט בֵּין הָעֵצִים, וְהַכֹּל נִרְאָה קָטָן יוֹתֵר מִמָּה שֶׁזָּכַרְתִּי.', 'nasati leat bein haetsim, vehakol nira katan yoter mima shezakharti.', "J'ai roulé lentement entre les arbres, et tout paraissait plus petit que dans mon souvenir."]
      ],
      quiz: [
        { q: 'Qu’a dit la mère de Yaël un an avant sa mort ?', opts: ['Qu’il y a des choses qu’elle ne comprendra qu’après', 'Qu’il faut vendre la maison', 'Qu’elle voulait partir à Boston'], a: 0 },
        { q: 'Que répond Yaël au gardien ?', opts: ['« Chez moi » — et elle le regrette aussitôt', 'Son nom complet', 'Qu’elle est architecte'], a: 0 },
        { q: 'Comment le kibboutz lui apparaît-il en arrivant ?', opts: ['Plus petit que dans son souvenir', 'Exactement pareil', 'Méconnaissable et moderne'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'La maison numéro quatorze', titreHe: 'בַּיִת מִסְפָּר אַרְבַּע עֶשְׂרֵה',
      phrases: [
        ['הַבַּיִת נִבְנָה בִּשְׁנַת אֶלֶף תְּשַׁע מֵאוֹת חֲמִשִּׁים וּשְׁתַּיִם.', 'habayit nivna bishnat élef tsha meot khamishim ushtayim.', 'La maison a été construite en mille neuf cent cinquante-deux.'],
        ['הוּא קָטָן: שְׁנֵי חֲדָרִים, מִטְבָּח צַר וּמִרְפֶּסֶת.', 'hu katan: shnei khadarim, mitbakh tsar umirpéset.', 'Elle est petite : deux pièces, une cuisine étroite et une terrasse.'],
        ['בַּשָּׁנִים הָרִאשׁוֹנוֹת גָּרוּ בּוֹ רַק הַהוֹרִים, בְּלִי הַיְּלָדִים.', 'bashanim harishonot garu bo rak hahorim, bli hayeladim.', 'Les premières années, seuls les parents y vivaient, sans les enfants.'],
        ['פָּתַחְתִּי אֶת הַדֶּלֶת וְנִכְנַסְתִּי, וְהָרֵיחַ הָיָה בְּדִיּוּק אוֹתוֹ רֵיחַ.', 'patakhti et hadélet venikhnasti, veharéakh haya bediyuk oto réakh.', "J'ai ouvert la porte et je suis entrée, et l'odeur était exactement la même."],
        ['סַבּוֹן, נְיָר יָשָׁן וּמַשֶּׁהוּ מָתוֹק שֶׁמֵּעוֹלָם לֹא הִצְלַחְתִּי לְזַהוֹת.', 'sabon, neyar yashan umashéhu matok shemeolam lo hitslakhti lezahot.', "Du savon, du vieux papier et quelque chose de sucré que je n'ai jamais réussi à identifier."],
        ['הַכֹּל הָיָה מְסֻדָּר, כְּאִלּוּ מִישֶׁהוּ עוֹמֵד לַחֲזֹר.', 'hakol haya mesudar, keilu míshehu omed lakhazor.', "Tout était rangé, comme si quelqu'un allait revenir."],
        ['הַמִּטָּה הָיְתָה מֻצַּעַת, וְעַל הַשֻּׁלְחָן הָיוּ מִשְׁקָפַיִם וְסֵפֶר.', 'hamita haita mutsaat, veal hashulkhan hayu mishkafayim veséfer.', 'Le lit était fait, et sur la table il y avait des lunettes et un livre.'],
        ['הַסֵּפֶר הָיָה פָּתוּחַ בְּעַמּוּד מֵאָה אַרְבָּעִים וְשֶׁבַע.', 'haséfer haya patuakh beamud mea arbaim vashéva.', 'Le livre était ouvert à la page cent quarante-sept.'],
        ['יָשַׁבְתִּי עַל הַכִּסֵּא שֶׁלָּהּ וְלֹא עָשִׂיתִי כְּלוּם חֲצִי שָׁעָה.', 'yashavti al hakisé shela velo asiti klum khatsi shaa.', "Je me suis assise sur sa chaise et je n'ai rien fait pendant une demi-heure."],
        ['תִּכְנַנְתִּי לְהַתְחִיל לַעֲבֹד מִיָּד, אֲבָל לֹא הָיִיתִי מְסֻגֶּלֶת.', 'tikhnanti lehatkhil laavod miyad, aval lo hayiti mesuguélet.', "J'avais prévu de commencer tout de suite, mais j'en étais incapable."],
        ['בַּצָּהֳרַיִם יָצָאתִי לְחַדַּר הָאֹכֶל, לֹא כִּי הָיִיתִי רְעֵבָה.', 'batsohorayim yatsati lekhadar haókhel, lo ki hayiti reeva.', "À midi je suis sortie au réfectoire, pas parce que j'avais faim."],
        ['פָּשׁוּט לֹא רָצִיתִי לִהְיוֹת לְבַד בַּבַּיִת הַזֶּה.', 'pashut lo ratsiti lihyot levad babayit haze.', 'Je ne voulais simplement pas être seule dans cette maison.'],
        ['בַּדֶּרֶךְ עָבַרְתִּי לְיַד הַבְּרֵכָה וּלְיַד הַמַּכְבֵּסָה.', 'badérekh avarti leyad habrekha uleyad hamakhbesa.', 'En chemin, je suis passée près de la piscine et de la blanchisserie.'],
        ['הַבְּרֵכָה הָיְתָה סְגוּרָה, וְהַמַּכְבֵּסָה נֶהֶרְסָה לִפְנֵי שָׁנִים.', 'habrekha haita sgura, vehamakhbesa nehersa lifnei shanim.', "La piscine était fermée, et la blanchisserie a été démolie il y a des années."],
        ['בִּמְקוֹמָהּ נִבְנָה בִּנְיָן חָדָשׁ שֶׁל מִשְׂרָדִים.', 'bimkoma nivna binyan khadash shel misradim.', 'À sa place a été construit un nouveau bâtiment de bureaux.'],
        ['הַקִּבּוּץ הִשְׁתַּנָּה הַרְבֵּה מֵאָז שֶׁעָזַבְתִּי.', 'hakibuts hishtana harbé meaz sheazavti.', 'Le kibboutz a beaucoup changé depuis que je suis partie.'],
        ['כְּבָר אֵין חֲדַר אֹכֶל מְשֻׁתָּף כָּל יוֹם, רַק בְּשִׁשִּׁי.', 'kvar ein khadar ókhel meshutaf kol yom, rak beshishi.', "Il n'y a plus de réfectoire commun tous les jours, seulement le vendredi."],
        ['הָאֲנָשִׁים מְבַשְּׁלִים בַּבַּיִת, כְּמוֹ בְּכָל מָקוֹם אַחֵר.', 'haanashim mevashlim babayit, kmo bekhol makom akher.', 'Les gens cuisinent chez eux, comme partout ailleurs.'],
        ['חָשַׁבְתִּי שֶׁזֶּה אוּלַי טוֹב, וְגַם שֶׁזֶּה אוּלַי עָצוּב.', 'khashavti sheze ulai tov, vegam sheze ulai atsuv.', "J'ai pensé que c'était peut-être bien, et aussi que c'était peut-être triste."],
        ['וְאָז מִישֶׁהִי קָרְאָה לִי בַּשֵּׁם מֵאֲחוֹרַי.', 'veaz míshehi kara li bashem meakhorai.', "Et alors quelqu'un m'a appelée par mon nom, derrière moi."]
      ],
      quiz: [
        { q: 'En quelle année la maison a-t-elle été construite ?', opts: ['En 1952', 'En 1971', 'En 1996'], a: 0 },
        { q: 'Dans quel état Yaël trouve-t-elle la maison ?', opts: ['Tout est rangé, le lit fait, comme si quelqu’un allait revenir', 'Vidée et repeinte', 'En ruine'], a: 0 },
        { q: 'Qu’est devenu le réfectoire commun ?', opts: ['Il ne sert plus que le vendredi', 'Il a été démoli', 'Rien n’a changé'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'Tali', titreHe: 'טַלִּי',
      phrases: [
        ['טַלִּי הָיְתָה הַחֲבֵרָה הֲכִי טוֹבָה שֶׁלִּי עַד גִּיל שְׁמוֹנֶה עֶשְׂרֵה.', 'Tali haita hakhavera hakhi tova sheli ad guil shmoné esre.', "Tali a été ma meilleure amie jusqu'à dix-huit ans."],
        ['הַיּוֹם הִיא הַמַּזְכִּירָה שֶׁל הַקִּבּוּץ, וְהִיא זֹאת שֶׁשָּׁלְחָה לִי אֶת הַמִּכְתָּב.', 'hayom hi hamazkira shel hakibuts, vehi zot sheshalkha li et hamikhtav.', "Aujourd'hui elle est la secrétaire du kibboutz, et c'est elle qui m'a envoyé la lettre."],
        ['"לֹא הָיִיתִי בְּטוּחָה שֶׁתָּבוֹאִי," הִיא אָמְרָה, וְחִבְּקָה אוֹתִי.', 'lo hayiti betukha shetavoi, hi amra, vekhibka oti.', "« Je n'étais pas sûre que tu viendrais », a-t-elle dit, et elle m'a serrée dans ses bras."],
        ['"גַּם אֲנִי לֹא," עָנִיתִי.', 'gam ani lo, aniti.', '« Moi non plus », ai-je répondu.'],
        ['אָכַלְנוּ בְּיַחַד, וְהִיא סִפְּרָה לִי מָה קָרָה לְכָל אֶחָד מֵהַכִּתָּה שֶׁלָּנוּ.', 'akhalnu beyakhad, vehi sipra li ma kara lekhol ekhad mehakita shelanu.', "Nous avons mangé ensemble, et elle m'a raconté ce qu'était devenu chacun de notre classe."],
        ['מִתּוֹךְ שְׁנֵים עָשָׂר יְלָדִים, רַק אַרְבָּעָה נִשְׁאֲרוּ בַּקִּבּוּץ.', 'mitokh shneim asar yeladim, rak arbaa nisharu bakibuts.', 'Sur douze enfants, quatre seulement sont restés au kibboutz.'],
        ['"זֶה לֹא רַע," הִיא אָמְרָה. "בִּמְקוֹמוֹת אֲחֵרִים הַמַּצָּב גָּרוּעַ יוֹתֵר."', 'ze lo ra, hi amra. bimkomot akherim hamatsav garua yoter.', "« Ce n'est pas mal », a-t-elle dit. « Ailleurs la situation est pire. »"],
        ['שָׁאַלְתִּי אוֹתָהּ מָה הַקִּבּוּץ רוֹצֶה לַעֲשׂוֹת עִם הַבַּיִת.', 'shaalti ota ma hakibuts rotsé laasot im habayit.', 'Je lui ai demandé ce que le kibboutz voulait faire de la maison.'],
        ['הִיא אָמְרָה שֶׁיֵּשׁ זוּג צָעִיר שֶׁמְּחַכֶּה לְדִירָה כְּבָר שָׁנָה וָחֵצִי.', 'hi amra sheyesh zug tsair shemekhaké ledira kvar shana vakhetsi.', "Elle a dit qu'un jeune couple attend un logement depuis un an et demi."],
        ['"אִם לֹא תִּמְכְּרוּ, הֵם יַעַזְבוּ," הִיא אָמְרָה.', 'im lo timkeru, hem yaazvu, hi amra.', '« Si vous ne vendez pas, ils partiront », a-t-elle dit.'],
        ['"זֶה לֹא הוֹגֵן לְהַגִּיד לִי אֶת זֶה," אָמַרְתִּי.', 'ze lo hoguen lehaguid li et ze, amarti.', "« Ce n'est pas juste de me dire ça », ai-je dit."],
        ['"אֲנִי יוֹדַעַת," הִיא אָמְרָה. "אֲבָל זֶה נָכוֹן."', 'ani yodaat, hi amra. aval ze nakhon.', "« Je sais », a-t-elle dit. « Mais c'est vrai. »"],
        ['דִּבַּרְנוּ שָׁלוֹשׁ שָׁעוֹת, וְזֶה הָיָה כְּמוֹ שֶׁלֹּא עָבַר זְמַן בִּכְלָל.', 'dibarnu shalosh shaot, veze haya kmo shelo avar zman bikhlal.', "Nous avons parlé trois heures, et c'était comme si aucun temps n'avait passé."],
        ['לִפְנֵי שֶׁנִּפְרַדְנוּ, הִיא אָמְרָה מַשֶּׁהוּ מוּזָר.', 'lifnei shenifradnu, hi amra mashéhu muzar.', "Avant qu'on se sépare, elle a dit quelque chose d'étrange."],
        ['"אַתְּ יוֹדַעַת שֶׁאִמָּא שֶׁלָּךְ הָיְתָה הָאִשָּׁה הֲכִי אַמִּיצָה פֹּה?"', 'at yodaat sheima shelakh haita haisha hakhi amitsa po?', '« Tu sais que ta mère était la femme la plus courageuse ici ? »'],
        ['"אִמָּא שֶׁלִּי?" שָׁאַלְתִּי.', 'ima sheli? shaalti.', '« Ma mère ? » ai-je demandé.'],
        ['אִמָּא שֶׁלִּי הָיְתָה אִשָּׁה שְׁקֵטָה שֶׁעָבְדָה בַּמַּחְסָן אַרְבָּעִים שָׁנָה.', 'ima sheli haita isha shketa sheavda bamakhsan arbaim shana.', 'Ma mère était une femme discrète qui a travaillé au magasin quarante ans.'],
        ['טַלִּי הִסְתַּכְּלָה עָלַי וְהֵבִינָה שֶׁאֲנִי בֶּאֱמֶת לֹא יוֹדַעַת.', 'Tali histakla alai vehevina sheani beemet lo yodaat.', "Tali m'a regardée et a compris que je ne savais vraiment pas."],
        ['"תְּדַבְּרִי עִם עָמוֹס," הִיא אָמְרָה. "הוּא יְסַפֵּר לָךְ."', 'tedabri im Amos, hi amra. hu yesaper lakh.', '« Parle avec Amos », a-t-elle dit. « Il te racontera. »'],
        ['חָזַרְתִּי לַבַּיִת וְלֹא הִצְלַחְתִּי לְהֵרָדֵם עַד שְׁתַּיִם.', 'khazarti labayit velo hitslakhti leheradem ad shtayim.', "Je suis rentrée à la maison et je n'ai pas réussi à m'endormir avant deux heures."]
      ],
      quiz: [
        { q: 'Quel est le rôle de Tali aujourd’hui ?', opts: ['Secrétaire du kibboutz', 'Institutrice', 'Médecin'], a: 0 },
        { q: 'Combien d’enfants de leur classe sont restés au kibboutz ?', opts: ['Quatre sur douze', 'Tous', 'Aucun'], a: 0 },
        { q: 'Que dit Tali de la mère de Yaël ?', opts: ['Qu’elle était la femme la plus courageuse du kibboutz', 'Qu’elle était la plus discrète', 'Qu’elle voulait vendre depuis longtemps'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'La maison des enfants', titreHe: 'בֵּית הַיְּלָדִים',
      phrases: [
        ['לְמָחֳרָת בַּבֹּקֶר הָלַכְתִּי לִרְאוֹת אֶת בֵּית הַיְּלָדִים.', 'lemokhorat baboker halakhti lirot et beit hayeladim.', 'Le lendemain matin, je suis allée voir la maison des enfants.'],
        ['עַד שְׁנוֹת הַשְּׁמוֹנִים, יַלְדֵי הַקִּבּוּץ לֹא יָשְׁנוּ אֵצֶל הַהוֹרִים.', 'ad shnot hashmonim, yaldei hakibuts lo yashnu étsel hahorim.', "Jusqu'aux années quatre-vingt, les enfants du kibboutz ne dormaient pas chez leurs parents."],
        ['יָשַׁנּוּ בְּבֵית יְלָדִים, שְׁמוֹנָה יְלָדִים בְּחֶדֶר.', 'yashanu beveit yeladim, shmona yeladim bekhéder.', 'Nous dormions dans une maison des enfants, huit enfants par chambre.'],
        ['רָאִינוּ אֶת הַהוֹרִים מֵאַרְבַּע עַד שֶׁבַע בָּעֶרֶב, כָּל יוֹם.', 'rainu et hahorim mearba ad shéva baérev, kol yom.', 'Nous voyions nos parents de quatre à sept heures du soir, chaque jour.'],
        ['אַחַר כָּךְ הֵם הֶחֱזִירוּ אוֹתָנוּ, וְאִשָּׁה אַחַת שָׁמְרָה עַל שִׁשִּׁים יְלָדִים בַּלַּיְלָה.', 'akhar kakh hem hekhezíru otanu, veisha akhat shamra al shishim yeladim balaila.', 'Ensuite ils nous ramenaient, et une seule femme veillait sur soixante enfants la nuit.'],
        ['הַבִּנְיָן עוֹמֵד עֲדַיִן, אֲבָל הוּא רֵיק וְהַחַלּוֹנוֹת שְׁבוּרִים.', 'habinyan omed adayin, aval hu reik vehakhalonot shvurim.', 'Le bâtiment tient toujours, mais il est vide et les fenêtres sont cassées.'],
        ['נִכְנַסְתִּי דֶּרֶךְ חוֹר בַּגָּדֵר, כְּמוֹ שֶׁעָשִׂינוּ בְּגִיל אַחַת עֶשְׂרֵה.', 'nikhnasti dérekh khor bagader, kmo sheasinu beguil akhat esre.', 'Je suis entrée par un trou dans la clôture, comme nous le faisions à onze ans.'],
        ['הַחֶדֶר שֶׁלִּי הָיָה הַשְּׁלִישִׁי מִצַּד שְׂמֹאל.', 'hakhéder sheli haya hashlishi mitsad smol.', 'Ma chambre était la troisième à gauche.'],
        ['עָמַדְתִּי שָׁם וְחִכִּיתִי שֶׁמַּשֶּׁהוּ יִקְרֶה בִּפְנִים.', 'amadti sham vekhikiti shemashéhu yikré bifnim.', "Je suis restée là et j'ai attendu que quelque chose se passe en moi."],
        ['בְּמֶשֶׁךְ שָׁנִים סִפַּרְתִּי לַחֲבֵרִים בְּתֵל אָבִיב עַל בֵּית הַיְּלָדִים.', 'bemeshekh shanim siparti lakhaverim beTel Aviv al beit hayeladim.', "Pendant des années, j'ai raconté à mes amis de Tel-Aviv la maison des enfants."],
        ['סִפַּרְתִּי אֶת זֶה כְּמוֹ בְּדִיחָה, וְכֻלָּם תָּמִיד הִזְדַּעְזְעוּ.', 'siparti et ze kmo bedikha, vekulam tamid hizdazeu.', 'Je le racontais comme une blague, et tout le monde était toujours choqué.'],
        ['"וְאִמָּא שֶׁלָּךְ הִסְכִּימָה לְזֶה?" הֵם שָׁאֲלוּ.', 'veima shelakh hiskima leze? hem shaalu.', "« Et ta mère était d'accord ? » demandaient-ils."],
        ['"כֻּלָּם הִסְכִּימוּ," עָנִיתִי. "זֶה הָיָה הָרַעְיוֹן."', 'kulam hiskimu, aniti. ze haya haraayon.', "« Tout le monde était d'accord », je répondais. « C'était l'idée. »"],
        ['אָמַרְתִּי אֶת זֶה בְּלִי כַּעַס, אֲבָל הַכַּעַס הָיָה שָׁם.', 'amarti et ze bli kaas, aval hakaas haya sham.', 'Je le disais sans colère, mais la colère était là.'],
        ['בְּגִיל שֶׁבַע הָיִיתִי מְפַחֶדֶת כָּל לַיְלָה וְלֹא יָכֹלְתִּי לְהַגִּיד לְאַף אֶחָד.', 'beguil shéva hayiti mefakhédet kol laila velo yakholti lehaguid leaf ekhad.', "À sept ans j'avais peur toutes les nuits et je ne pouvais le dire à personne."],
        ['פַּעַם בָּרַחְתִּי בְּשָׁלוֹשׁ בַּלַּיְלָה וְהָלַכְתִּי לַבַּיִת שֶׁל הַהוֹרִים.', 'paam barakhti beshalosh balaila vehalakhti labayit shel hahorim.', "Une fois, je me suis enfuie à trois heures du matin et je suis allée chez mes parents."],
        ['אִמָּא פָּתְחָה אֶת הַדֶּלֶת, יָשְׁבָה אִתִּי עֶשֶׂר דַּקּוֹת, וְהֶחֱזִירָה אוֹתִי.', 'ima patkha et hadélet, yashva iti éser dakot, vehekhezira oti.', "Maman a ouvert la porte, est restée dix minutes avec moi, et m'a ramenée."],
        ['אֶת הַלַּיְלָה הַזֶּה זָכַרְתִּי אַרְבָּעִים שָׁנָה.', 'et halaila haze zakharti arbaim shana.', "Cette nuit-là, je m'en suis souvenue quarante ans."],
        ['תָּמִיד חָשַׁבְתִּי שֶׁהִיא הֶחֱזִירָה אוֹתִי כִּי לֹא הָיָה אִכְפַּת לָהּ.', 'tamid khashavti shehi hekhezira oti ki lo haya ikhpat la.', "J'ai toujours cru qu'elle m'avait ramenée parce que ça lui était égal."],
        ['יָצָאתִי מִשָּׁם וְהָלַכְתִּי לְחַפֵּשׂ אֶת עָמוֹס.', 'yatsati misham vehalakhti lekhapes et Amos.', 'Je suis sortie de là et je suis allée chercher Amos.']
      ],
      quiz: [
        { q: 'Où dormaient les enfants du kibboutz jusqu’aux années quatre-vingt ?', opts: ['Dans une maison des enfants, huit par chambre', 'Chez leurs parents', 'Au réfectoire'], a: 0 },
        { q: 'Que s’est-il passé la nuit où Yaël s’est enfuie à trois heures ?', opts: ['Sa mère est restée dix minutes avec elle puis l’a ramenée', 'Sa mère l’a gardée jusqu’au matin', 'Personne n’a ouvert'], a: 0 },
        { q: 'Comment Yaël a-t-elle interprété ce souvenir pendant quarante ans ?', opts: ['Que ça lui était égal', 'Que sa mère avait eu peur', 'Qu’elle avait rêvé'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'Amos', titreHe: 'עָמוֹס',
      phrases: [
        ['עָמוֹס בֶּן שִׁבְעִים וְאַרְבַּע, וְהוּא עוֹבֵד עֲדַיִן בַּגִּנָּה שֶׁל הַקִּבּוּץ.', 'Amos ben shivim vearba, vehu oved adayin baguina shel hakibuts.', 'Amos a soixante-quatorze ans, et il travaille encore au jardin du kibboutz.'],
        ['מָצָאתִי אוֹתוֹ בֵּין הָעֵצִים, עִם מִסְפָּרַיִם גְּדוֹלִים בַּיָּד.', 'matsati oto bein haetsim, im misparayim gdolim bayad.', "Je l'ai trouvé entre les arbres, avec de grands sécateurs à la main."],
        ['הוּא הִכִּיר אוֹתִי מִיָּד, לַמְרוֹת שֶׁלֹּא רָאָה אוֹתִי שְׁמוֹנֶה שָׁנִים.', 'hu hikir oti miyad, lamrot shelo raa oti shmoné shanim.', "Il m'a reconnue tout de suite, bien qu'il ne m'ait pas vue depuis huit ans."],
        ['"אַתְּ נִרְאֵית בְּדִיּוּק כְּמוֹ אִמָּא שֶׁלָּךְ בְּגִיל אַרְבָּעִים," הוּא אָמַר.', 'at nireit bediyuk kmo ima shelakh beguil arbaim, hu amar.', '« Tu ressembles exactement à ta mère à quarante ans », a-t-il dit.'],
        ['יָשַׁבְנוּ עַל שְׁנֵי אַרְגָּזִים הֲפוּכִים, בַּצֵּל.', 'yashavnu al shnei argazim hafukhim, batsel.', "Nous nous sommes assis sur deux caisses retournées, à l'ombre."],
        ['אָמַרְתִּי לוֹ שֶׁטַּלִּי שָׁלְחָה אוֹתִי אֵלָיו.', 'amarti lo sheTali shalkha oti elav.', "Je lui ai dit que Tali m'avait envoyée vers lui."],
        ['הוּא לֹא נִרְאָה מֻפְתָּע.', 'hu lo nira mufta.', "Il n'a pas eu l'air surpris."],
        ['"הִגִּיעַ הַזְּמַן," הוּא אָמַר, וְשָׂם אֶת הַמִּסְפָּרַיִם עַל הָאֲדָמָה.', 'higia hazman, hu amar, vesam et hamisparayim al haadama.', '« Il était temps », a-t-il dit, et il a posé les sécateurs par terre.'],
        ['"אִמָּא שֶׁלָּךְ נִלְחֲמָה שֶׁהַיְּלָדִים יִישְׁנוּ בַּבַּיִת," הוּא סִפֵּר.', 'ima shelakh nilkhama shehayeladim yishnu babayit, hu siper.', '« Ta mère s’est battue pour que les enfants dorment à la maison », a-t-il raconté.'],
        ['"הִיא הִתְחִילָה עִם זֶה בְּשִׁבְעִים, כְּשֶׁאַתְּ הָיִית בַּת שָׁנָה."', 'hi hitkhila im ze beshivim, kesheat hayit bat shana.', "« Elle a commencé en soixante-dix, quand tu avais un an. »"],
        ['לֹא הֶאֱמַנְתִּי לוֹ. אָמַרְתִּי לוֹ שֶׁהוּא מִתְבַּלְבֵּל.', 'lo heemanti lo. amarti lo shehu mitbalbel.', "Je ne l'ai pas cru. Je lui ai dit qu'il confondait."],
        ['"אֲנִי לֹא מִתְבַּלְבֵּל," הוּא אָמַר בְּשֶׁקֶט.', 'ani lo mitbalbel, hu amar beshéket.', '« Je ne confonds pas », a-t-il dit doucement.'],
        ['"הָיִיתִי בָּאֲסֵפָה. יָשַׁבְתִּי בַּשּׁוּרָה הַשְּׁלִישִׁית."', 'hayiti baasefa. yashavti bashura hashlishit.', "« J'étais à l'assemblée. J'étais assis au troisième rang. »"],
        ['הוּא סִפֵּר שֶׁאִמָּא דִּבְּרָה עֶשְׂרִים דַּקּוֹת מוּל מָאתַיִם אִישׁ.', 'hu siper sheima dibra esrim dakot mul matayim ish.', 'Il a raconté que ma mère avait parlé vingt minutes devant deux cents personnes.'],
        ['הוּא סִפֵּר שֶׁצָּעֲקוּ עָלֶיהָ, וְשֶׁהִיא לֹא הִפְסִיקָה.', 'hu siper shetsaaku aleha, veshehi lo hifsika.', "Il a raconté qu'on lui avait crié dessus, et qu'elle ne s'était pas arrêtée."],
        ['"וּמָה הָיְתָה הַתּוֹצָאָה?" שָׁאַלְתִּי.', 'uma haita hatotsaa? shaalti.', '« Et quel a été le résultat ? » ai-je demandé.'],
        ['"הִפְסִידָה," הוּא אָמַר. "מֵאָה תִּשְׁעִים נֶגֶד, שְׁלוֹשִׁים וְאַרְבַּע בְּעַד."', 'hifsida, hu amar. mea tishim négued, shloshim vearba bead.', '« Elle a perdu », a-t-il dit. « Cent quatre-vingt-dix contre, trente-quatre pour. »'],
        ['"וְאַחֲרֵי זֶה?"', 'veakharei ze?', '« Et après ça ? »'],
        ['"אַחֲרֵי זֶה הִיא נִסְּתָה עוֹד אַרְבַּע פְּעָמִים, בְּמֶשֶׁךְ שְׁתֵּים עֶשְׂרֵה שָׁנָה."', 'akharei ze hi nista od arba peamim, bemeshekh shteim esre shana.', "« Après ça elle a essayé encore quatre fois, pendant douze ans. »"],
        ['"בַּפַּעַם הַחֲמִישִׁית הִיא נִצְּחָה, אֲבָל אַתְּ כְּבָר הָיִית בַּצָּבָא."', 'bapaam hakhamishit hi nitskha, aval at kvar hayit batsava.', "« La cinquième fois elle a gagné, mais toi tu étais déjà à l'armée. »"]
      ],
      quiz: [
        { q: 'Pour quoi la mère de Yaël s’est-elle battue ?', opts: ['Pour que les enfants dorment chez leurs parents', 'Pour fermer le réfectoire', 'Pour quitter le kibboutz'], a: 0 },
        { q: 'Quel a été le résultat du premier vote ?', opts: ['190 contre, 34 pour', 'Elle a gagné de justesse', 'Le vote a été annulé'], a: 0 },
        { q: 'Quand a-t-elle fini par gagner ?', opts: ['À la cinquième tentative, quand Yaël était déjà à l’armée', 'Jamais', 'Dès la deuxième fois'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'La boîte sous le lit', titreHe: 'הַקֻּפְסָה מִתַּחַת לַמִּטָּה',
      phrases: [
        ['חָזַרְתִּי לַבַּיִת וְהִתְחַלְתִּי לְחַפֵּשׂ.', 'khazarti labayit vehitkhalti lekhapes.', "Je suis rentrée à la maison et j'ai commencé à chercher."],
        ['פָּתַחְתִּי כָּל אָרוֹן וְכָל מְגֵרָה בַּבַּיִת.', 'patakhti kol aron vekhol megueira babayit.', "J'ai ouvert chaque armoire et chaque tiroir de la maison."],
        ['מָצָאתִי בְּגָדִים, כֵּלִים וּמִסְמָכִים שֶׁל הַבִּטּוּחַ הַלְּאֻמִּי.', 'matsati bgadim, kelim umismakhim shel habitúakh haleumi.', "J'ai trouvé des vêtements, de la vaisselle et des papiers de la sécurité sociale."],
        ['בְּאַרְבַּע אַחַר הַצָּהֳרַיִם הִסְתַּכַּלְתִּי מִתַּחַת לַמִּטָּה.', 'bearba akhar hatsohorayim histakalti mitakhat lamita.', "À quatre heures de l'après-midi, j'ai regardé sous le lit."],
        ['הָיְתָה שָׁם קֻפְסָה שֶׁל נַעֲלַיִם, קְשׁוּרָה בְּחוּט.', 'haita sham kufsa shel naalayim, kshura bekhut.', 'Il y avait là une boîte à chaussures, attachée avec une ficelle.'],
        ['הַחוּט הָיָה יָשָׁן כָּל כָּךְ שֶׁהוּא נִקְרַע כְּשֶׁנָּגַעְתִּי בּוֹ.', 'hakhut haya yashan kol kakh shehu nikra keshenagati bo.', "La ficelle était si vieille qu'elle s'est déchirée quand je l'ai touchée."],
        ['בַּקֻּפְסָה הָיוּ שְׁלוֹשִׁים וְאַרְבָּעָה דַּפִּים.', 'bakufsa hayu shloshim vearbaa dapim.', 'Dans la boîte il y avait trente-quatre feuilles.'],
        ['הַדַּף הָרִאשׁוֹן הָיָה מִכְתָּב שֶׁאִמָּא כָּתְבָה לַמַּזְכִּירוּת בְּמַרְס שִׁבְעִים.', 'hadaf harishon haya mikhtav sheima katva lamazkirut beMars shivim.', 'La première feuille était une lettre que ma mère avait écrite au secrétariat en mars soixante-dix.'],
        ['הַכְּתָב שֶׁלָּהּ הָיָה צָעִיר וְיָשָׁר, לֹא כְּמוֹ שֶׁהִכַּרְתִּי.', 'haktav shela haya tsair veyashar, lo kmo shehikarti.', 'Son écriture était jeune et droite, pas comme je la connaissais.'],
        ['"אֲנִי מְבַקֶּשֶׁת לְהַעֲלוֹת לְדִיּוּן אֶת נוֹשֵׂא הַלִּינָה הַמִּשְׁפַּחְתִּית," הִיא כָּתְבָה.', 'ani mevakéshet lehaalot lediyun et nosé halina hamishpakhtit, hi katva.', "« Je demande à mettre en discussion la question du coucher familial », écrivait-elle."],
        ['קָרָאתִי אֶת הַמִּשְׁפָּט הַזֶּה שָׁלוֹשׁ פְּעָמִים.', 'karati et hamishpat haze shalosh peamim.', "J'ai lu cette phrase trois fois."],
        ['אַחֲרָיו הָיוּ פְּרוֹטוֹקוֹלִים שֶׁל אֲסֵפוֹת, עִם הַשֵּׁמוֹת שֶׁל כָּל הַמְּדַבְּרִים.', 'akharav hayu protokolim shel asefot, im hashemot shel kol hamedabrim.', "Ensuite il y avait des procès-verbaux d'assemblées, avec les noms de tous ceux qui avaient parlé."],
        ['הַשֵּׁם שֶׁל אִמָּא הוֹפִיעַ שׁוּב וָשׁוּב, בְּכָל שָׁנָה.', 'hashem shel ima hofia shuv vashuv, bekhol shana.', 'Le nom de ma mère revenait encore et encore, chaque année.'],
        ['הָיוּ שָׁם גַּם מִכְתָּבִים שֶׁאֲנָשִׁים כָּתְבוּ לָהּ.', 'hayu sham gam mikhtavim sheanashim katvu la.', "Il y avait aussi des lettres que des gens lui avaient écrites."],
        ['כַּמָּה מֵהֶם תָּמְכוּ בָּהּ, וְכַמָּה מֵהֶם הָיוּ קָשִׁים מְאוֹד.', 'kama mehem tamkhu ba, vekama mehem hayu kashim meod.', 'Certaines la soutenaient, et certaines étaient très dures.'],
        ['בְּאֶחָד מֵהֶם נִכְתַּב שֶׁהִיא הוֹרֶסֶת אֶת הַקִּבּוּץ.', 'beekhad mehem nikhtav shehi horéset et hakibuts.', "Dans l'une il était écrit qu'elle détruisait le kibboutz."],
        ['בְּאַחֵר נִכְתַּב שֶׁהִיא אֵם רָעָה שֶׁחוֹשֶׁבֶת רַק עַל עַצְמָהּ.', 'beakher nikhtav shehi em raa shekhoshévet rak al atsma.', "Dans une autre il était écrit que c'était une mauvaise mère qui ne pensait qu'à elle."],
        ['יָשַׁבְתִּי עַל הָרִצְפָּה וְקָרָאתִי אֶת הַכֹּל עַד אַחַת עֶשְׂרֵה בַּלַּיְלָה.', 'yashavti al haritspa vekarati et hakol ad akhat esre balaila.', "Je suis restée assise par terre et j'ai tout lu jusqu'à onze heures du soir."],
        ['בְּמֶשֶׁךְ אַרְבָּעִים שָׁנָה כָּעַסְתִּי עָלֶיהָ עַל מַשֶּׁהוּ שֶׁהִיא נִלְחֲמָה בּוֹ.', 'bemeshekh arbaim shana kaasti aleha al mashéhu shehi nilkhama bo.', "Pendant quarante ans je lui en ai voulu pour une chose contre laquelle elle s'était battue."],
        ['וְהִיא לֹא אָמְרָה לִי מִלָּה.', 'vehi lo amra li mila.', "Et elle ne m'en a pas dit un mot."]
      ],
      quiz: [
        { q: 'Où Yaël trouve-t-elle la boîte ?', opts: ['Sous le lit, attachée avec une ficelle', 'Dans la cuisine', 'Aux archives du kibboutz'], a: 0 },
        { q: 'Que contient la première feuille ?', opts: ['La lettre de 1970 demandant d’ouvrir le débat', 'Un testament', 'Une photo'], a: 0 },
        { q: 'Que disaient certaines lettres reçues par sa mère ?', opts: ['Qu’elle détruisait le kibboutz et était une mauvaise mère', 'Qu’elle avait raison', 'Qu’elle devait se présenter au secrétariat'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Pourquoi elle n’a rien dit', titreHe: 'לָמָּה הִיא לֹא סִפְּרָה',
      phrases: [
        ['לְמָחֳרָת חָזַרְתִּי לְעָמוֹס עִם הַקֻּפְסָה.', 'lemokhorat khazarti leAmos im hakufsa.', 'Le lendemain je suis retournée voir Amos avec la boîte.'],
        ['הוּא עִלְעֵל בַּדַּפִּים לְאַט, וְהַיָּדַיִם שֶׁלּוֹ רָעֲדוּ קְצָת.', 'hu ilel badapim leat, vehayadayim shelo raadu ktsat.', 'Il a feuilleté les pages lentement, et ses mains tremblaient un peu.'],
        ['"אֲנִי זוֹכֵר אֶת הַמִּכְתָּב הַזֶּה," הוּא אָמַר.', 'ani zokher et hamikhtav haze, hu amar.', '« Je me souviens de cette lettre », a-t-il dit.'],
        ['"לָמָּה הִיא לֹא סִפְּרָה לִי?" שָׁאַלְתִּי.', 'lama hi lo sipra li? shaalti.', "« Pourquoi ne me l'a-t-elle pas raconté ? » ai-je demandé."],
        ['עָמוֹס שָׁתַק הַרְבֵּה זְמַן לִפְנֵי שֶׁעָנָה.', 'Amos shatak harbé zman lifnei sheana.', "Amos s'est tu longtemps avant de répondre."],
        ['"כִּי הִיא הִפְסִידָה," הוּא אָמַר בַּסּוֹף.', 'ki hi hifsida, hu amar basof.', "« Parce qu'elle a perdu », a-t-il dit à la fin."],
        ['"וְאִם הִיא הָיְתָה מְסַפֶּרֶת לָךְ, הָיִית שׁוֹאֶלֶת לָמָּה הִיא לֹא עָזְבָה."', 'veim hi haita mesapéret lakh, hayit shoelet lama hi lo azva.', "« Et si elle te l'avait raconté, tu aurais demandé pourquoi elle n'était pas partie. »"],
        ['"אָז לָמָּה הִיא לֹא עָזְבָה?" שָׁאַלְתִּי.', 'az lama hi lo azva? shaalti.', "« Alors pourquoi n'est-elle pas partie ? » ai-je demandé."],
        ['"לְאָן?" הוּא אָמַר. "עִם מָה? בְּשִׁבְעִים וְאַחַת לֹא הָיָה לָהּ כְּלוּם."', 'lean? hu amar. im ma? beshivim veakhat lo haya la klum.', "« Pour aller où ? » a-t-il dit. « Avec quoi ? En soixante et onze elle n'avait rien. »"],
        ['"לֹא הָיָה לָהּ חֶשְׁבּוֹן בַּבַּנְק, וְלֹא הָיָה לָהּ מִקְצוֹעַ מִחוּץ לַקִּבּוּץ."', 'lo haya la kheshbon babank, velo haya la miktsoa mikhuts lakibuts.', "« Elle n'avait pas de compte en banque, et pas de métier en dehors du kibboutz. »"],
        ['"וְאַבָּא שֶׁלָּךְ לֹא רָצָה לִשְׁמֹעַ עַל זֶה בִּכְלָל."', 'veaba shelakh lo ratsa lishmoa al ze bikhlal.', "« Et ton père ne voulait pas en entendre parler du tout. »"],
        ['זֶה הָיָה הַחֵלֶק שֶׁהֲכִי קָשֶׁה הָיָה לִי לִשְׁמֹעַ.', 'ze haya hakhélek shehakhi kashé haya li lishmoa.', "C'était la partie la plus difficile à entendre."],
        ['אַבָּא מֵת לִפְנֵי שְׁתֵּים עֶשְׂרֵה שָׁנִים, וְתָמִיד חָשַׁבְתִּי שֶׁהוּא הַטּוֹב מִבֵּינֵיהֶם.', 'aba met lifnei shteim esre shanim, vetamid khashavti shehu hatov mibeineihem.', "Papa est mort il y a douze ans, et j'ai toujours cru que c'était le bon des deux."],
        ['"הוּא לֹא הָיָה אִישׁ רַע," אָמַר עָמוֹס. "הוּא פָּשׁוּט הֶאֱמִין לָרַעְיוֹן."', 'hu lo haya ish ra, amar Amos. hu pashut heemin laraayon.', "« Ce n'était pas un homme mauvais », a dit Amos. « Il croyait simplement à l'idée. »"],
        ['"וְהִיא?"', 'vehi?', '« Et elle ? »'],
        ['"גַּם הִיא הֶאֱמִינָה," הוּא אָמַר. "רַק לֹא לַחֵלֶק הַזֶּה."', 'gam hi heemina, hu amar. rak lo lakhélek haze.', "« Elle aussi y croyait », a-t-il dit. « Seulement pas à cette partie-là. »"],
        ['שָׁאַלְתִּי אוֹתוֹ אִם הוּא חוֹשֵׁב שֶׁהִיא הָיְתָה רוֹצָה שֶׁאֶמְכֹּר אֶת הַבַּיִת.', 'shaalti oto im hu khoshev shehi haita rotsa sheemkor et habayit.', "Je lui ai demandé s'il pensait qu'elle aurait voulu que je vende la maison."],
        ['"אֲנִי לֹא יוֹדֵעַ," הוּא אָמַר. "אֲבָל הִיא שָׁמְרָה אֶת הַקֻּפְסָה חֲמִשִּׁים שָׁנָה."', 'ani lo yodéa, hu amar. aval hi shamra et hakufsa khamishim shana.', '« Je ne sais pas », a-t-il dit. « Mais elle a gardé cette boîte cinquante ans. »'],
        ['"הִיא יָכְלָה לִזְרֹק אוֹתָהּ מָתַי שֶׁרָצְתָה."', 'hi yakhla lizrok ota matai sheratsta.', "« Elle pouvait la jeter quand elle voulait. »"],
        ['"הִיא הִשְׁאִירָה אוֹתָהּ מִתַּחַת לַמִּטָּה, בִּשְׁבִיל מִישֶׁהוּ."', 'hi hishira ota mitakhat lamita, bishvil míshehu.', "« Elle l'a laissée sous le lit, pour quelqu'un. »"]
      ],
      quiz: [
        { q: 'Pourquoi, selon Amos, Ruth n’a-t-elle rien raconté ?', opts: ['Parce qu’elle avait perdu', 'Parce qu’elle avait honte de son mari', 'Parce qu’elle avait oublié'], a: 0 },
        { q: 'Pourquoi n’a-t-elle pas quitté le kibboutz ?', opts: ['Ni compte en banque ni métier au-dehors, et son mari refusait', 'Elle n’en avait pas envie', 'Elle était malade'], a: 0 },
        { q: 'Quel argument donne Amos sur la boîte ?', opts: ['Elle l’a gardée cinquante ans, donc elle l’a laissée pour quelqu’un', 'Elle l’avait oubliée', 'Ce n’est pas elle qui l’a mise là'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Gidon appelle', titreHe: 'גִּדְעוֹן מִתְקַשֵּׁר',
      phrases: [
        ['גִּדְעוֹן הִתְקַשֵּׁר בְּיוֹם חֲמִישִׁי בָּעֶרֶב, בְּשָׁלוֹשׁ אַחַר הַצָּהֳרַיִם לְפִי הַשָּׁעוֹן שֶׁלּוֹ.', 'Guidon hitkasher beyom khamishi baérev, beshalosh akhar hatsohorayim lefi hashaon shelo.', "Gidon a appelé le jeudi soir, à trois heures de l'après-midi à son heure."],
        ['"נוּ?" הוּא אָמַר. "מָה הֶחְלַטְתְּ?"', 'nu? hu amar. ma hekhlat?', '« Alors ? » a-t-il dit. « Qu’as-tu décidé ? »'],
        ['סִפַּרְתִּי לוֹ עַל הַקֻּפְסָה וְעַל מָה שֶׁעָמוֹס אָמַר.', 'siparti lo al hakufsa veal ma sheAmos amar.', "Je lui ai parlé de la boîte et de ce qu'Amos avait dit."],
        ['הוּא הִקְשִׁיב בְּלִי לְהַפְסִיק אוֹתִי, מָה שֶׁלֹּא דּוֹמֶה לוֹ.', 'hu hikshiv bli lehafsik oti, ma shelo domé lo.', "Il a écouté sans m'interrompre, ce qui ne lui ressemble pas."],
        ['"יָדַעְתִּי," הוּא אָמַר בַּסּוֹף.', 'yadati, hu amar basof.', '« Je savais », a-t-il dit à la fin.'],
        ['לֹא הֵבַנְתִּי אִם שָׁמַעְתִּי נָכוֹן.', 'lo hevanti im shamati nakhon.', "Je n'ai pas compris si j'avais bien entendu."],
        ['"מָה יָדַעְתָּ?" שָׁאַלְתִּי.', 'ma yadata? shaalti.', '« Tu savais quoi ? » ai-je demandé.'],
        ['"הִיא סִפְּרָה לִי בְּתִשְׁעִים וָשֵׁשׁ, כְּשֶׁהָיִיתִי בַּמִּלּוּאִים."', 'hi sipra li betishim vashesh, keshehayiti bamiluim.', "« Elle me l'a raconté en quatre-vingt-seize, quand j'étais en réserve. »"],
        ['"וְלָמָּה לֹא אָמַרְתָּ לִי?"', 'velama lo amarta li?', "« Et pourquoi ne me l'as-tu pas dit ? »"],
        ['"כִּי הִיא בִּקְּשָׁה מִמֶּנִּי שֶׁלֹּא," הוּא אָמַר.', 'ki hi bikesha miméni shelo, hu amar.', "« Parce qu'elle m'a demandé de ne pas le faire », a-t-il dit."],
        ['כָּעַסְתִּי עָלָיו כָּל כָּךְ שֶׁלֹּא יָכֹלְתִּי לְדַבֵּר.', 'kaasti alav kol kakh shelo yakholti ledaber.', "J'étais si en colère contre lui que je n'ai pas pu parler."],
        ['"יָעֵל," הוּא אָמַר, "הִיא לֹא רָצְתָה שֶׁתַּחְשְׁבִי עָלֶיהָ כְּמוֹ עַל מִישֶׁהִי שֶׁהִפְסִידָה."', 'Yael, hu amar, hi lo ratsta shetakhshevi aleha kmo al míshehi shehifsida.', "« Yaël », a-t-il dit, « elle ne voulait pas que tu penses à elle comme à quelqu'un qui a perdu. »"],
        ['"אָז הִיא הֶעֱדִיפָה שֶׁאַחְשֹׁב שֶׁלֹּא הָיָה אִכְפַּת לָהּ?"', 'az hi heedifa sheakhshov shelo haya ikhpat la?', "« Alors elle a préféré que je pense que ça lui était égal ? »"],
        ['"כֵּן," הוּא אָמַר. "זֶה בְּדִיּוּק מָה שֶׁהִיא הֶעֱדִיפָה."', 'ken, hu amar. ze bediyuk ma shehi heedifa.', "« Oui », a-t-il dit. « C'est exactement ce qu'elle a préféré. »"],
        ['דִּבַּרְנוּ עוֹד שָׁעָה, יוֹתֵר מִמָּה שֶׁדִּבַּרְנוּ כָּל הַשָּׁנָה.', 'dibarnu od shaa, yoter mima shedibarnu kol hashana.', "Nous avons parlé encore une heure, plus que nous n'avions parlé de toute l'année."],
        ['לִפְנֵי שֶׁסָּגַרְנוּ הוּא אָמַר שֶׁהוּא מְוַתֵּר עַל הַחֵלֶק שֶׁלּוֹ.', 'lifnei shesagarnu hu amar shehu mevater al hakhélek shelo.', "Avant de raccrocher il a dit qu'il renonçait à sa part."],
        ['"תַּעֲשִׂי מָה שֶׁאַתְּ רוֹצָה עִם הַבַּיִת," הוּא אָמַר.', 'taasi ma sheat rotsa im habayit, hu amar.', '« Fais ce que tu veux de la maison », a-t-il dit.'],
        ['"לֹא אָמַרְתִּי שֶׁאֲנִי לֹא רוֹצָה לִמְכֹּר," אָמַרְתִּי.', 'lo amarti sheani lo rotsa limkor, amarti.', "« Je n'ai pas dit que je ne voulais pas vendre », ai-je dit."],
        ['"אֲנִי יוֹדֵעַ," הוּא אָמַר. "אֲבָל אַתְּ עוֹד שָׁם, אַחֲרֵי חֲמִשָּׁה יָמִים."', 'ani yodéa, hu amar. aval at od sham, akharei khamisha yamim.', '« Je sais », a-t-il dit. « Mais tu y es encore, après cinq jours. »'],
        ['אַחֲרֵי הַשִּׂיחָה יָשַׁבְתִּי בַּמִּרְפֶּסֶת עַד שֶׁהָיָה קַר.', 'akharei hasikha yashavti bamirpéset ad shehaya kar.', "Après l'appel, je suis restée sur la terrasse jusqu'à ce qu'il fasse froid."]
      ],
      quiz: [
        { q: 'Que révèle Gidon ?', opts: ['Que leur mère lui avait tout raconté en 1996', 'Qu’il a déjà vendu la maison', 'Qu’il revient en Israël'], a: 0 },
        { q: 'Pourquoi n’en avait-il rien dit à sa sœur ?', opts: ['Leur mère le lui avait demandé', 'Il avait oublié', 'Il ne la croyait pas'], a: 0 },
        { q: 'Que fait Gidon à la fin de l’appel ?', opts: ['Il renonce à sa part de la maison', 'Il exige la vente', 'Il raccroche en colère'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'Maya et Roé', titreHe: 'מַיָּה וְרוֹעִי',
      phrases: [
        ['בְּיוֹם שִׁשִּׁי בַּבֹּקֶר טַלִּי הֵבִיאָה אֵלַי אֶת הַזּוּג הַצָּעִיר.', 'beyom shishi baboker Tali hevia elai et hazug hatsair.', "Vendredi matin, Tali m'a amené le jeune couple."],
        ['מַיָּה בַּת עֶשְׂרִים וָשֶׁבַע וְרוֹעִי בֶּן שְׁלוֹשִׁים.', 'Maya bat esrim vashéva veRoi ben shloshim.', 'Maya a vingt-sept ans et Roé en a trente.'],
        ['הִיא וֶטֶרִינָרִית, וְהוּא עוֹבֵד בָּרֶפֶת.', 'hi veterinarit, vehu oved baréfet.', "Elle est vétérinaire, et il travaille à l'étable."],
        ['יֵשׁ לָהֶם תִּינוֹקֶת בַּת אַרְבָּעָה חֳדָשִׁים.', 'yesh lahem tinóket bat arbaa khodashim.', 'Ils ont une petite fille de quatre mois.'],
        ['הֵם גָּרִים שָׁנָה וָחֵצִי בְּקָרָוָן קָטָן לְיַד הַשַּׁעַר.', 'hem garim shana vakhetsi bekaravan katan leyad hashaar.', "Ils vivent depuis un an et demi dans un petit préfabriqué à côté de l'entrée."],
        ['הֶרְאֵיתִי לָהֶם אֶת הַבַּיִת, וְהֵם הִסְתּוֹבְבוּ בּוֹ בְּשֶׁקֶט.', 'hereiti lahem et habayit, vehem histovevu bo beshéket.', "Je leur ai montré la maison, et ils l'ont parcourue en silence."],
        ['"זֶה גָּדוֹל," אָמְרָה מַיָּה, וְצָחֲקָה.', 'ze gadol, amra Maya, vetsakhaka.', "« C'est grand », a dit Maya, et elle a ri."],
        ['בַּבַּיִת יֵשׁ אַרְבָּעִים וְחָמֵשׁ מֶטֶר, וְהִיא אָמְרָה שֶׁהוּא גָּדוֹל.', 'babayit yesh arbaim vekhamesh méter, vehi amra shehu gadol.', "La maison fait quarante-cinq mètres carrés, et elle a dit qu'elle était grande."],
        ['שָׁאַלְתִּי אוֹתָם לָמָּה הֵם רוֹצִים לִחְיוֹת כָּאן.', 'shaalti otam lama hem rotsim likhyot kan.', "Je leur ai demandé pourquoi ils voulaient vivre ici."],
        ['"בִּגְלַל הָעֲבוֹדָה," אָמַר רוֹעִי. "וּבִגְלַל הַיְּלָדִים."', 'biglal haavoda, amar Roi. uviglal hayeladim.', '« À cause du travail », a dit Roé. « Et à cause des enfants. »'],
        ['"הַבַּת שֶׁלָּנוּ תִּגְדַּל בְּמָקוֹם שֶׁאֶפְשָׁר לָלֶכֶת בּוֹ לְבַד."', 'habat shelanu tigdal bemakom sheefshar lalékhet bo levad.', "« Notre fille grandira dans un endroit où l'on peut marcher seule. »"],
        ['"וְהִיא תִּישַׁן אִתְּכֶם בַּבַּיִת," אָמַרְתִּי.', 'vehi tishan itkhem babayit, amarti.', "« Et elle dormira chez vous, à la maison », ai-je dit."],
        ['הֵם הִסְתַּכְּלוּ עָלַי כְּאִלּוּ אָמַרְתִּי מַשֶּׁהוּ מוּזָר.', 'hem histaklu alai keilu amarti mashéhu muzar.', "Ils m'ont regardée comme si j'avais dit quelque chose d'étrange."],
        ['"כַּמּוּבָן," אָמְרָה מַיָּה. "אֵיפֹה עוֹד?"', 'kamuvan, amra Maya. eifo od?', "« Bien sûr », a dit Maya. « Où d'autre ? »"],
        ['הֵם לֹא יָדְעוּ שֶׁפַּעַם זֹאת הָיְתָה שְׁאֵלָה.', 'hem lo yadu shepaam zot haita shela.', "Ils ne savaient pas qu'autrefois c'était une question."],
        ['סִפַּרְתִּי לָהֶם בְּקִצּוּר, וְהֵם הִקְשִׁיבוּ בְּנִימוּס.', 'siparti lahem bekitsur, vehem hikshivu benimus.', "Je leur ai raconté brièvement, et ils ont écouté poliment."],
        ['רָאִיתִי שֶׁבִּשְׁבִילָם זֹאת הִיסְטוֹרְיָה, לֹא זִכָּרוֹן.', 'raiti shebishvilam zot historia, lo zikaron.', "J'ai vu que pour eux c'est de l'histoire, pas un souvenir."],
        ['אוּלַי זֶה בְּדִיּוּק מָה שֶׁאִמָּא רָצְתָה.', 'ulai ze bediyuk ma sheima ratsta.', "C'est peut-être exactement ce que ma mère voulait."],
        ['לִפְנֵי שֶׁהֵם הָלְכוּ, מַיָּה שָׁאֲלָה אִם מֻתָּר לָהּ לִשְׁאֹל מַשֶּׁהוּ.', 'lifnei shehem halkhu, Maya shaala im mutar la lishol mashéhu.', "Avant qu'ils partent, Maya a demandé si elle pouvait poser une question."],
        ['"מִי הָיְתָה הָאִשָּׁה שֶׁגָּרָה פֹּה?" הִיא שָׁאֲלָה.', 'mi haita haisha shegara po? hi shaala.', '« Qui était la femme qui vivait ici ? » a-t-elle demandé.']
      ],
      quiz: [
        { q: 'Où vivent Maya et Roé depuis un an et demi ?', opts: ['Dans un petit préfabriqué près de l’entrée', 'À Tel-Aviv', 'Dans la maison numéro quatorze'], a: 0 },
        { q: 'Comment réagissent-ils quand Yaël dit que leur fille dormira chez eux ?', opts: ['Ils trouvent la remarque étrange : « Où d’autre ? »', 'Ils refusent', 'Ils se mettent en colère'], a: 0 },
        { q: 'Quelle question Maya pose-t-elle avant de partir ?', opts: ['Qui était la femme qui vivait là', 'Quel est le prix', 'Quand ils peuvent emménager'], a: 0 }
      ]
    },
    {
      num: 11, titre: 'L’assemblée générale', titreHe: 'הָאֲסֵפָה הַכְּלָלִית',
      phrases: [
        ['הָאֲסֵפָה הַכְּלָלִית הִתְקַיְּמָה בְּמוֹצָאֵי שַׁבָּת, בַּחֲדַר הָאֹכֶל.', 'haasefa haklalit hitkayma bemotsaei shabat, bakhadar haókhel.', "L'assemblée générale a eu lieu samedi soir, au réfectoire."],
        ['טַלִּי בִּקְּשָׁה מִמֶּנִּי לָבוֹא, וְלֹא הָיְתָה לִי סִבָּה לְסָרֵב.', 'Tali bikesha miméni lavo, velo haita li siba lesarev.', "Tali m'a demandé de venir, et je n'avais aucune raison de refuser."],
        ['בָּאוּ בְּעֵרֶךְ שְׁמוֹנִים אִישׁ, רֻבָּם מְבֻגָּרִים.', 'bau beérekh shmonim ish, rubam mevugarim.', "Environ quatre-vingts personnes sont venues, la plupart âgées."],
        ['הַחֶדֶר הוּא אוֹתוֹ חֶדֶר שֶׁבּוֹ אִמָּא דִּבְּרָה בְּשִׁבְעִים וְאַחַת.', 'hakhéder hu oto khéder shebo ima dibra beshivim veakhat.', 'La salle est la même où ma mère a parlé en soixante et onze.'],
        ['הַקִּירוֹת נִצְבְּעוּ מֵאָז, אֲבָל הַחַלּוֹנוֹת הֵם אוֹתָם חַלּוֹנוֹת.', 'hakirot nitsbeu meaz, aval hakhalonot hem otam khalonot.', 'Les murs ont été repeints depuis, mais les fenêtres sont les mêmes.'],
        ['דִּבְּרוּ שָׁעָה עַל הַתַּקְצִיב וְעַל הַבְּרֵכָה.', 'dibru shaa al hataktsiv veal habrekha.', 'Ils ont parlé une heure du budget et de la piscine.'],
        ['אַחַר כָּךְ הִגִּיעַ הַסָּעִיף שֶׁל הַדִּיּוּר.', 'akhar kakh higia hasaif shel hadiyur.', 'Ensuite est venu le point sur le logement.'],
        ['טַלִּי הִסְבִּירָה שֶׁיֵּשׁ אַרְבָּעָה בָּתִּים רֵיקִים וַחֲמִשָּׁה זוּגוֹת שֶׁמְּחַכִּים.', 'Tali hisbira sheyesh arbaa batim reikim vakhamisha zugot shemekhakim.', "Tali a expliqué qu'il y a quatre maisons vides et cinq couples qui attendent."],
        ['מִישֶׁהוּ שָׁאַל אִם אֲנִי מוֹכֶרֶת, וְכֻלָּם הִסְתּוֹבְבוּ אֵלַי.', 'míshehu shaal im ani mokhéret, vekulam histovevu elai.', "Quelqu'un a demandé si je vendais, et tout le monde s'est tourné vers moi."],
        ['לֹא תִּכְנַנְתִּי לְדַבֵּר, אֲבָל קַמְתִּי.', 'lo tikhnanti ledaber, aval kamti.', "Je n'avais pas prévu de parler, mais je me suis levée."],
        ['"קוֹרְאִים לִי יָעֵל, וַאֲנִי הַבַּת שֶׁל רוּת," אָמַרְתִּי.', 'korim li Yael, vaani habat shel Rut, amarti.', '« Je m’appelle Yaël, et je suis la fille de Ruth », ai-je dit.'],
        ['אֲנָשִׁים מְבֻגָּרִים הִנְהֲנוּ, וְהַצְּעִירִים לֹא הֵבִינוּ לָמָּה זֶה חָשׁוּב.', 'anashim mevugarim hinhanu, vehatseirim lo hevinu lama ze khashuv.', "Les gens âgés ont hoché la tête, et les jeunes n'ont pas compris pourquoi c'était important."],
        ['סִפַּרְתִּי לָהֶם מָה מָצָאתִי מִתַּחַת לַמִּטָּה.', 'siparti lahem ma matsati mitakhat lamita.', "Je leur ai raconté ce que j'avais trouvé sous le lit."],
        ['סִפַּרְתִּי שֶׁבְּמֶשֶׁךְ שְׁתֵּים עֶשְׂרֵה שָׁנָה הִיא בִּקְּשָׁה דָּבָר אֶחָד, חָמֵשׁ פְּעָמִים.', 'siparti shebemeshekh shteim esre shana hi bikesha davar ekhad, khamesh peamim.', "J'ai raconté que pendant douze ans elle avait demandé une seule chose, cinq fois."],
        ['אִשָּׁה בַּת שְׁמוֹנִים קָמָה וְאָמְרָה שֶׁהִיא הִצְבִּיעָה נֶגֶד.', 'isha bat shmonim kama veamra shehi hitsbia négued.', "Une femme de quatre-vingts ans s'est levée et a dit qu'elle avait voté contre."],
        ['"הָיִינוּ בְּטוּחִים שֶׁאֲנַחְנוּ צוֹדְקִים," הִיא אָמְרָה. "אֲנִי מִצְטַעֶרֶת."', 'hayinu betukhim sheanakhnu tsodkim, hi amra. ani mitstaéret.', "« Nous étions sûrs d'avoir raison », a-t-elle dit. « Je suis désolée. »"],
        ['אַחֲרֶיהָ קָמוּ עוֹד שְׁנַיִם וְאָמְרוּ דְּבָרִים דּוֹמִים.', 'akhareha kamu od shnayim veamru dvarim domim.', 'Après elle, deux autres se sont levés et ont dit des choses semblables.'],
        ['לֹא בָּאתִי לְשָׁם כְּדֵי לְקַבֵּל סְלִיחוֹת, וְלֹא יָדַעְתִּי מָה לַעֲשׂוֹת אִתָּן.', 'lo bati lesham kedei lekabel slikhot, velo yadati ma laasot itan.', "Je n'étais pas venue pour recevoir des excuses, et je ne savais pas quoi en faire."],
        ['אָמַרְתִּי שֶׁאֶתֵּן תְּשׁוּבָה בְּתוֹךְ שָׁבוּעַ, וְיָצָאתִי.', 'amarti sheeten tshuva betokh shavua, veyatsati.', "J'ai dit que je donnerais une réponse dans la semaine, et je suis sortie."],
        ['בַּחוּץ חִכְּתָה לִי טַלִּי, וְלֹא אָמְרָה כְּלוּם כָּל הַדֶּרֶךְ.', 'bakhuts khikta li Tali, velo amra klum kol hadérekh.', "Dehors Tali m'attendait, et elle n'a rien dit de tout le chemin."]
      ],
      quiz: [
        { q: 'Où se tient l’assemblée générale ?', opts: ['Dans la même salle où sa mère a parlé en 1971', 'Dans la maison numéro quatorze', 'Dans le jardin'], a: 0 },
        { q: 'Que fait la femme de quatre-vingts ans ?', opts: ['Elle dit qu’elle a voté contre et s’excuse', 'Elle conteste le récit de Yaël', 'Elle quitte la salle'], a: 0 },
        { q: 'Que répond Yaël sur la vente ?', opts: ['Qu’elle donnera une réponse dans la semaine', 'Qu’elle vend tout de suite', 'Qu’elle ne vendra jamais'], a: 0 }
      ]
    },
    {
      num: 12, titre: 'Ce qui reste', titreHe: 'מָה שֶׁנִּשְׁאָר',
      phrases: [
        ['חָזַרְתִּי לְתֵל אָבִיב בְּיוֹם רִאשׁוֹן, אַחֲרֵי תִּשְׁעָה יָמִים בִּמְקוֹם שִׁבְעָה.', 'khazarti leTel Aviv beyom rishon, akharei tishaa yamim bimkom shiva.', 'Je suis rentrée à Tel-Aviv le dimanche, après neuf jours au lieu de sept.'],
        ['בַּמְּכוֹנִית הָיוּ שְׁנֵי אַרְגָּזִים וְקֻפְסַת נַעֲלַיִם.', 'bamkhonit hayu shnei argazim vekufsat naalayim.', 'Dans la voiture il y avait deux cartons et une boîte à chaussures.'],
        ['אֶת כָּל הַשְּׁאָר נָתַתִּי, חוּץ מֵהַמִּשְׁקָפַיִם וְהַסֵּפֶר.', 'et kol hashar natati, khuts mehamishkafayim vehaséfer.', "Tout le reste, je l'ai donné, sauf les lunettes et le livre."],
        ['לָקַח לִי עוֹד שְׁלוֹשָׁה שָׁבוּעוֹת לְהַחְלִיט.', 'lakakh li od shlosha shavuot lehakhlit.', "Il m'a fallu encore trois semaines pour décider."],
        ['לֹא מָכַרְתִּי אֶת הַבַּיִת.', 'lo makharti et habayit.', "Je n'ai pas vendu la maison."],
        ['כָּתַבְתִּי לַמַּזְכִּירוּת שֶׁאֲנִי מַשְׂכִּירָה אוֹתוֹ לְמַיָּה וּלְרוֹעִי.', 'katavti lamazkirut sheani maskira oto leMaya uleRoi.', "J'ai écrit au secrétariat que je la louais à Maya et Roé."],
        ['שְׂכַר הַדִּירָה הוּא סִמְלִי, וְהַכֶּסֶף הוֹלֵךְ לַשִּׁפּוּץ.', 'skhar hadira hu simli, vehakésef holekh lashiputs.', 'Le loyer est symbolique, et l’argent va à la rénovation.'],
        ['בִּקַּשְׁתִּי דָּבָר אֶחָד: שֶׁהַחֶדֶר הַקָּטָן יִשָּׁאֵר שֶׁלִּי.', 'bikashti davar ekhad: shehakhéder hakatan yishaer sheli.', 'J’ai demandé une seule chose : que la petite chambre reste à moi.'],
        ['אֲנִי בָּאָה לְשָׁם שַׁבָּת אַחַת בְּחֹדֶשׁ, וְלִפְעָמִים יוֹתֵר.', 'ani baa lesham shabat akhat bekhodesh, velifamim yoter.', "J'y viens un shabbat par mois, et parfois plus."],
        ['תִּכְנַנְתִּי אֶת הַשִּׁפּוּץ בְּעַצְמִי, וְזֶה הַפְּרוֹיֶקְט הֲכִי קָטָן שֶׁעָשִׂיתִי.', 'tikhnanti et hashiputs beatsmi, veze haproyékt hakhi katan sheasiti.', "J'ai conçu la rénovation moi-même, et c'est le plus petit projet que j'aie fait."],
        ['הוּא גַּם הַפְּרוֹיֶקְט הַיָּחִיד שֶׁבּוֹ לֹא שִׁנִּיתִי כִּמְעַט כְּלוּם.', 'hu gam haproyékt hayakhid shebo lo shiniti kimat klum.', "C'est aussi le seul projet où je n'ai presque rien changé."],
        ['הַתִּינוֹקֶת שֶׁל מַיָּה וְרוֹעִי יְשֵׁנָה בַּחֶדֶר שֶׁבּוֹ נוֹלַדְתִּי.', 'hatinóket shel Maya veRoi yeshena bakhéder shebo noladti.', 'La petite fille de Maya et Roé dort dans la chambre où je suis née.'],
        ['גִּדְעוֹן בָּא בְּאוֹגוּסְט, בַּפַּעַם הָרִאשׁוֹנָה מִזֶּה שֶׁבַע שָׁנִים.', 'Guidon ba beOgust, bapaam harishona mize shéva shanim.', 'Gidon est venu en août, pour la première fois depuis sept ans.'],
        ['יָשַׁבְנוּ בַּמִּרְפֶּסֶת וְדִבַּרְנוּ עַל אִמָּא עַד שָׁלוֹשׁ בַּלַּיְלָה.', 'yashavnu bamirpéset vedibarnu al ima ad shalosh balaila.', 'Nous nous sommes assis sur la terrasse et nous avons parlé de maman jusqu’à trois heures du matin.'],
        ['עָמוֹס מֵת בְּנוֹבֶמְבֶּר, שִׁבְעָה חֳדָשִׁים אַחֲרֵי שֶׁדִּבַּרְנוּ.', 'Amos met beNovémber, shiva khodashim akharei shedibarnu.', 'Amos est mort en novembre, sept mois après notre conversation.'],
        ['הָלַכְתִּי לַלְּוָיָה, וְדִבַּרְתִּי שָׁם חָמֵשׁ דַּקּוֹת.', 'halakhti lalvaya, vedibarti sham khamesh dakot.', "Je suis allée à l'enterrement, et j'y ai parlé cinq minutes."],
        ['אֶת הַדַּפִּים מֵהַקֻּפְסָה נָתַתִּי לָאַרְכִיּוֹן שֶׁל הַקִּבּוּץ, חוּץ מִשְּׁנַיִם.', 'et hadapim mehakufsa natati laarkhiyon shel hakibuts, khuts mishnayim.', 'Les feuilles de la boîte, je les ai données aux archives du kibboutz, sauf deux.'],
        ['הַמִּכְתָּב הָרִאשׁוֹן שֶׁלָּהּ תָּלוּי אֶצְלִי בַּמִּשְׂרָד, בְּמִסְגֶּרֶת.', 'hamikhtav harishon shela talui etsli bamisrad, bemisguéret.', 'Sa première lettre est accrochée dans mon bureau, dans un cadre.'],
        ['אֲנָשִׁים שׁוֹאֲלִים אוֹתִי מָה זֶה, וַאֲנִי מְסַפֶּרֶת.', 'anashim shoalim oti ma ze, vaani mesapéret.', 'Les gens me demandent ce que c’est, et je raconte.'],
        ['אֲנִי מְסַפֶּרֶת אֶת זֶה אַחֶרֶת מִמָּה שֶׁסִּפַּרְתִּי אַרְבָּעִים שָׁנָה.', 'ani mesapéret et ze akhéret mima shesiparti arbaim shana.', "Je le raconte autrement que je l'ai raconté pendant quarante ans."]
      ],
      quiz: [
        { q: 'Que décide finalement Yaël ?', opts: ['Ne pas vendre et louer la maison à Maya et Roé', 'Vendre au kibboutz', 'Venir y habiter'], a: 0 },
        { q: 'Qu’est-ce qu’elle demande en échange ?', opts: ['Que la petite chambre reste à elle', 'Un loyer élevé', 'Que rien ne soit rénové'], a: 0 },
        { q: 'Où se trouve la première lettre de sa mère à la fin ?', opts: ['Encadrée dans son bureau à Tel-Aviv', 'Aux archives du kibboutz', 'Toujours sous le lit'], a: 0 }
      ]
    }
  ]
};
