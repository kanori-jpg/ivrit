/* Neuvième roman : « Le coq du voisin » (הַתַּרְנְגוֹל שֶׁל הַשָּׁכֵן), un immeuble de Guivataïm.
   Niveau facile : phrases courtes, presque tout au présent. Son terrain de grammaire à lui :
   LES PRÉPOSITIONS AVEC SUFFIXES — לִי, לוֹ, אֵלַי, אֵלָיו, אִתִּי, אִתּוֹ, עָלַי, עָלָיו,
   מִמֶּנִּי, מִמֶּנּוּ, אֶצְלִי, אֶצְלוֹ, בִּשְׁבִילוֹ, בִּגְלָלוֹ, לְיָדוֹ, מֵעָלָיו.
   Dix chapitres de dix-huit phrases. Narratrice : une femme de trente-trois ans. */
const ROMAN9 = {
  id: 'tarnegol',
  titre: 'Le coq du voisin',
  titreHe: 'הַתַּרְנְגוֹל שֶׁל הַשָּׁכֵן',
  em: '🐓',
  niveau: 'Facile',
  accroche: 'Un coq au rez-de-chaussée, en plein milieu de la ville.',
  resume: "Adi traduit des contrats chez elle, au deuxième étage. Depuis trois semaines, un coq la réveille à cinq heures du matin. Elle descend pour se disputer avec le voisin — et elle remonte avec une tout autre histoire.",
  chapitres: [
    {
      num: 1, titre: 'À cinq heures du matin', titreHe: 'בְּחָמֵשׁ בַּבֹּקֶר',
      phrases: [
        ['שְׁמִי עֲדִי. אֲנִי בַּת שְׁלוֹשִׁים וְשָׁלוֹשׁ.', 'shmi Adi. ani bat shloshim veshalosh.', "Je m'appelle Adi. J'ai trente-trois ans."],
        ['אֲנִי מְתַרְגֶּמֶת, וַאֲנִי עוֹבֶדֶת מֵהַבַּיִת.', 'ani metarguémet, vaani ovédet mehabayit.', 'Je suis traductrice, et je travaille de chez moi.'],
        ['אֲנִי גָּרָה בִּגְבַעָתַיִם, בְּקוֹמָה שְׁנִיָּה.', 'ani gara biGvatayim, bekoma shniya.', "J'habite à Guivataïm, au deuxième étage."],
        ['הַבִּנְיָן שֶׁלִּי יָשָׁן וְשָׁקֵט.', 'habinyan sheli yashan veshaket.', 'Mon immeuble est vieux et calme.'],
        ['הָיָה שָׁקֵט עַד יוֹם שְׁלִישִׁי בְּמַרְס.', 'haya shaket ad yom shlishi beMars.', 'Il était calme jusqu’à un mardi de mars.'],
        ['בְּאוֹתוֹ יוֹם, בְּחָמֵשׁ בַּבֹּקֶר, מַשֶּׁהוּ מֵעִיר אוֹתִי.', 'beoto yom, bekhamesh baboker, mashéhu meir oti.', 'Ce jour-là, à cinq heures du matin, quelque chose me réveille.'],
        ['זֶה לֹא שָׁעוֹן. זֶה לֹא טֶלֶפוֹן.', 'ze lo shaon. ze lo télefon.', 'Ce n’est pas un réveil. Ce n’est pas un téléphone.'],
        ['זֶה תַּרְנְגוֹל.', 'ze tarnegol.', 'C’est un coq.'],
        ['תַּרְנְגוֹל אֲמִתִּי, בְּאֶמְצַע הָעִיר.', 'tarnegol amiti, beemtsa hair.', 'Un vrai coq, en plein milieu de la ville.'],
        ['אֲנִי קָמָה וּפוֹתַחַת אֶת הַחַלּוֹן.', 'ani kama upotakhat et hakhalon.', 'Je me lève et j’ouvre la fenêtre.'],
        ['הַקּוֹל בָּא מִלְּמַטָּה, מֵהֶחָצֵר.', 'hakol ba milmata, mehekhatser.', 'Le son vient d’en bas, de la cour.'],
        ['אֲנִי חוֹזֶרֶת לַמִּטָּה וְשָׂמָה כַּר עַל הָרֹאשׁ.', 'ani khozéret lamita vesama kar al harosh.', 'Je retourne au lit et je mets un oreiller sur ma tête.'],
        ['זֶה לֹא עוֹזֵר לִי.', 'ze lo ozer li.', 'Ça ne m’aide pas.'],
        ['בְּשֵׁשׁ אֲנִי כְּבָר עֲיֵפָה וְכוֹעֶסֶת.', 'beshesh ani kvar ayefa vekhoéset.', 'À six heures, je suis déjà fatiguée et en colère.'],
        ['בְּתֵשַׁע אֲנִי צְרִיכָה לְתַרְגֵּם חוֹזֶה שֶׁל אַרְבָּעִים עַמּוּדִים.', 'betesha ani tsrikha letarguem khozé shel arbaim amudim.', 'À neuf heures, je dois traduire un contrat de quarante pages.'],
        ['אֲנִי מִסְתַּכֶּלֶת עַל הַמָּסָךְ וְלֹא רוֹאָה כְּלוּם.', 'ani mistakélet al hamasakh velo roa klum.', 'Je regarde l’écran et je ne vois rien.'],
        ['בָּעֶרֶב אֲנִי אוֹמֶרֶת לְעַצְמִי: מָחָר זֶה יִגָּמֵר.', 'baérev ani oméret leatsmi: makhar ze yigamer.', 'Le soir je me dis : demain ce sera fini.'],
        ['מָחָר זֶה לֹא נִגְמָר.', 'makhar ze lo nigmar.', 'Demain ce n’est pas fini.']
      ],
      quiz: [
        { q: 'Quel est le métier d’Adi ?', opts: ['Traductrice', 'Vétérinaire', 'Chauffeuse de taxi'], a: 0 },
        { q: 'Qu’est-ce qui la réveille à cinq heures ?', opts: ['Un coq dans la cour', 'Son réveil', 'Le téléphone'], a: 0 },
        { q: 'À quel étage habite-t-elle ?', opts: ['Au deuxième', 'Au rez-de-chaussée', 'Au troisième'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'Qui est-ce ?', titreHe: 'מִי זֶה?',
      phrases: [
        ['אַחֲרֵי שָׁבוּעַ אֲנִי יְשֵׁנָה רַק אַרְבַּע שָׁעוֹת בְּלַיְלָה.', 'akharei shavua ani yeshena rak arba shaot belaila.', 'Au bout d’une semaine, je ne dors plus que quatre heures par nuit.'],
        ['אֲנִי שׁוֹאֶלֶת אֶת הַשְּׁכֵנָה מִמּוּל.', 'ani shoelet et hashkhena mimul.', 'Je demande à la voisine d’en face.'],
        ['"אַתְּ שׁוֹמַעַת אֶת זֶה גַּם?"', 'at shomaat et ze gam?', '« Vous l’entendez aussi ? »'],
        ['"כֻּלָּם שׁוֹמְעִים," הִיא אוֹמֶרֶת לִי.', 'kulam shomim, hi oméret li.', '« Tout le monde l’entend », me dit-elle.'],
        ['"מִי זֶה?"', 'mi ze?', '« Qui est-ce ? »'],
        ['"מָר פִּינְטוֹ. קוֹמַת קַרְקַע, דִּירָה אַחַת."', 'mar Pinto. komat karka, dira akhat.', '« Monsieur Pinto. Rez-de-chaussée, appartement un. »'],
        ['"וְלָמָּה אַף אֶחָד לֹא אוֹמֵר לוֹ כְּלוּם?"', 'velama af ekhad lo omer lo klum?', '« Et pourquoi personne ne lui dit rien ? »'],
        ['הִיא מִסְתַּכֶּלֶת עָלַי וְלֹא עוֹנָה.', 'hi mistakélet alai velo ona.', 'Elle me regarde et ne répond pas.'],
        ['"הוּא גָּר פֹּה אַרְבָּעִים שָׁנָה," הִיא אוֹמֶרֶת בַּסּוֹף.', 'hu gar po arbaim shana, hi oméret basof.', '« Il habite ici depuis quarante ans », dit-elle à la fin.'],
        ['אֲנִי גָּרָה פֹּה שִׁבְעָה חֳדָשִׁים.', 'ani gara po shiva khodashim.', 'Moi, j’habite ici depuis sept mois.'],
        ['אֲנִי כּוֹתֶבֶת לוֹ פֶּתֶק וְשָׂמָה אוֹתוֹ בַּדֶּלֶת.', 'ani kotévet lo pétek vesama oto badélet.', 'Je lui écris un mot et je le mets à sa porte.'],
        ['אֲנִי כּוֹתֶבֶת בְּנִימוּס. אֲנִי מְנַסָּה.', 'ani kotévet benimus. ani menassa.', 'J’écris poliment. J’essaie.'],
        ['אַחֲרֵי יוֹמַיִם הַפֶּתֶק עוֹד שָׁם.', 'akharei yomayim hapétek od sham.', 'Au bout de deux jours, le mot est toujours là.'],
        ['אֲנִי לוֹקַחַת אוֹתוֹ וְזוֹרֶקֶת אוֹתוֹ.', 'ani lokakhat oto vezoréket oto.', 'Je le reprends et je le jette.'],
        ['בַּלַּיְלָה אֲנִי חוֹלֶמֶת עַל הַתַּרְנְגוֹל.', 'balaila ani kholémet al hatarnegol.', 'La nuit, je rêve du coq.'],
        ['בַּחֲלוֹם הוּא יוֹשֵׁב עַל הַמְּקָרֵר שֶׁלִּי.', 'bakhalom hu yoshev al hamekarer sheli.', 'Dans le rêve, il est assis sur mon frigo.'],
        ['אֲנִי מִתְעוֹרֶרֶת בְּאַרְבַּע וָחֵצִי, לִפְנֵי הַתַּרְנְגוֹל.', 'ani mitoréret bearba vakhetsi, lifnei hatarnegol.', 'Je me réveille à quatre heures et demie, avant le coq.'],
        ['זֶה הָרֶגַע שֶׁבּוֹ אֲנִי מְבִינָה שֶׁאֲנִי צְרִיכָה לָרֶדֶת אֵלָיו.', 'ze haréga shebo ani mevina sheani tsrikha larédet elav.', 'C’est le moment où je comprends que je dois descendre chez lui.']
      ],
      quiz: [
        { q: 'À qui appartient le coq ?', opts: ['À monsieur Pinto, au rez-de-chaussée', 'À la voisine d’en face', 'À personne'], a: 0 },
        { q: 'Que devient le mot qu’Adi glisse à sa porte ?', opts: ['Il reste là deux jours sans bouger', 'Il lui répond tout de suite', 'Il le déchire'], a: 0 },
        { q: 'Depuis combien de temps Adi habite-t-elle l’immeuble ?', opts: ['Sept mois', 'Quarante ans', 'Trois semaines'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'Monsieur Pinto', titreHe: 'מָר פִּינְטוֹ',
      phrases: [
        ['בְּשֵׁשׁ וָרֶבַע אֲנִי יוֹרֶדֶת וְדוֹפֶקֶת בַּדֶּלֶת שֶׁלּוֹ.', 'beshesh varéva ani yorédet vedoféket badélet shelo.', 'À six heures et quart, je descends et je frappe à sa porte.'],
        ['אֲנִי מוּכָנָה לָרִיב אִתּוֹ.', 'ani mukhana lariv ito.', 'Je suis prête à me disputer avec lui.'],
        ['הַדֶּלֶת נִפְתַּחַת. עוֹמֵד שָׁם גֶּבֶר בֶּן שִׁבְעִים וּשְׁתַּיִם.', 'hadélet niftakhat. omed sham guéver ben shivim ushtayim.', 'La porte s’ouvre. Un homme de soixante-douze ans se tient là.'],
        ['הוּא לָבוּשׁ יָפֶה, עִם חֻלְצָה מְגֹהֶצֶת.', 'hu lavush yafé, im khultsa megohétset.', 'Il est bien habillé, avec une chemise repassée.'],
        ['"בֹּקֶר טוֹב," הוּא אוֹמֵר לִי. "אַתְּ מֵהַקּוֹמָה הַשְּׁנִיָּה?"', 'boker tov, hu omer li. at mehakoma hashniya?', '« Bonjour », me dit-il. « Vous êtes du deuxième ? »'],
        ['"כֵּן," אֲנִי אוֹמֶרֶת. "יֵשׁ לִי בְּעָיָה אִתְּךָ."', 'ken, ani oméret. yesh li beaya itkha.', '« Oui », je dis. « J’ai un problème avec vous. »'],
        ['"אֲנִי יוֹדֵעַ," הוּא אוֹמֵר. "תִּכָּנְסִי."', 'ani yodéa, hu omer. tikansi.', '« Je sais », dit-il. « Entrez. »'],
        ['בַּדִּירָה שֶׁלּוֹ נָקִי מְאוֹד, וְיֵשׁ רֵיחַ שֶׁל קָפֶה.', 'badira shelo naki meod, veyesh réakh shel kafé.', 'Chez lui c’est très propre, et il y a une odeur de café.'],
        ['עַל הַקִּיר יֵשׁ הַרְבֵּה תְּמוּנוֹת שֶׁל מִשְׁפָּחָה.', 'al hakir yesh harbé tmunot shel mishpakha.', 'Sur le mur il y a beaucoup de photos de famille.'],
        ['הוּא מוֹזֵג לִי קָפֶה בְּלִי לִשְׁאֹל.', 'hu mozeg li kafé bli lishol.', 'Il me verse un café sans demander.'],
        ['"אַתְּ לֹא יְשֵׁנָה בִּגְלָלוֹ," הוּא אוֹמֵר.', 'at lo yeshena biglalo, hu omer.', '« Vous ne dormez pas à cause de lui », dit-il.'],
        ['"לֹא," אֲנִי אוֹמֶרֶת. "שְׁלוֹשָׁה שָׁבוּעוֹת."', 'lo, ani oméret. shlosha shavuot.', '« Non », je dis. « Depuis trois semaines. »'],
        ['"אֲנִי מִצְטַעֵר," הוּא אוֹמֵר, וְזֶה נִשְׁמָע אֲמִתִּי.', 'ani mitstaer, hu omer, veze nishma amiti.', '« Je suis désolé », dit-il, et ça sonne vrai.'],
        ['"אָז לָמָּה אַתָּה מַחֲזִיק אוֹתוֹ?" אֲנִי שׁוֹאֶלֶת.', 'az lama ata makhazik oto? ani shoelet.', '« Alors pourquoi le gardez-vous ? » je demande.'],
        ['הוּא שׁוֹתֵק הַרְבֵּה זְמַן.', 'hu shotek harbé zman.', 'Il se tait longtemps.'],
        ['"בּוֹאִי אִתִּי," הוּא אוֹמֵר, וְקָם.', 'boi iti, hu omer, vekam.', '« Venez avec moi », dit-il, et il se lève.'],
        ['אֲנַחְנוּ יוֹצְאִים לֶחָצֵר בְּשֶׁבַע בַּבֹּקֶר.', 'anakhnu yotsim lekhatser besheva baboker.', 'Nous sortons dans la cour à sept heures du matin.'],
        ['וְאָז אֲנִי רוֹאָה אוֹתוֹ בַּפַּעַם הָרִאשׁוֹנָה.', 'veaz ani roa oto bapaam harishona.', 'Et alors je le vois pour la première fois.']
      ],
      quiz: [
        { q: 'Comment Adi arrive-t-elle chez monsieur Pinto ?', opts: ['Prête à se disputer avec lui', 'Avec un cadeau', 'Avec la police'], a: 0 },
        { q: 'Que fait-il dès qu’elle entre ?', opts: ['Il lui verse un café sans demander', 'Il crie', 'Il referme la porte'], a: 0 },
        { q: 'Quel âge a monsieur Pinto ?', opts: ['Soixante-douze ans', 'Quarante ans', 'Quatre-vingt-sept ans'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'Mélekh', titreHe: 'מֶלֶךְ',
      phrases: [
        ['הַתַּרְנְגוֹל גָּדוֹל מְאוֹד.', 'hatarnegol gadol meod.', 'Le coq est très grand.'],
        ['יֵשׁ לוֹ נוֹצוֹת שְׁחֹרוֹת וַאֲדֻמּוֹת.', 'yesh lo notsot shkhorot vaadumot.', 'Il a des plumes noires et rouges.'],
        ['"קוֹרְאִים לוֹ מֶלֶךְ," אוֹמֵר מָר פִּינְטוֹ.', 'korim lo Mélekh, omer mar Pinto.', '« Il s’appelle Mélekh », dit monsieur Pinto.'],
        ['"זֶה שֵׁם גָּדוֹל בִּשְׁבִיל תַּרְנְגוֹל," אֲנִי אוֹמֶרֶת.', 'ze shem gadol bishvil tarnegol, ani oméret.', '« C’est un grand nom pour un coq », je dis.'],
        ['"הוּא תַּרְנְגוֹל גָּדוֹל," הוּא עוֹנֶה.', 'hu tarnegol gadol, hu oné.', '« C’est un grand coq », répond-il.'],
        ['יֵשׁ לוֹ כְּלוּב נָקִי וְגָדוֹל, עִם מַיִם טְרִיִּים.', 'yesh lo kluv naki vegadol, im mayim triyim.', 'Il a une cage propre et grande, avec de l’eau fraîche.'],
        ['אֲנִי רוֹאָה שֶׁמָּר פִּינְטוֹ מְטַפֵּל בּוֹ טוֹב מְאוֹד.', 'ani roa shemar Pinto metapel bo tov meod.', 'Je vois que monsieur Pinto s’en occupe très bien.'],
        ['"אַתְּ רוֹצָה לָתֵת לוֹ אֹכֶל?" הוּא שׁוֹאֵל.', 'at rotsa latet lo ókhel? hu shoel.', '« Vous voulez lui donner à manger ? » demande-t-il.'],
        ['"לֹא," אֲנִי אוֹמֶרֶת.', 'lo, ani oméret.', '« Non », je dis.'],
        ['אַחֲרֵי שְׁנִיָּה אֲנִי אוֹמֶרֶת: "כֵּן, בְּסֵדֶר."', 'akharei shniya ani oméret: ken, beseder.', 'Une seconde après, je dis : « Oui, d’accord. »'],
        ['הוּא נוֹתֵן לִי גַּרְעִינִים בַּיָּד.', 'hu noten li garinim bayad.', 'Il me met des graines dans la main.'],
        ['מֶלֶךְ בָּא אֵלַי וְאוֹכֵל מִמֶּנִּי.', 'Mélekh ba elai veokhel miméni.', 'Mélekh vient vers moi et mange dans ma main.'],
        ['זֶה מְדַגְדֵּג, וַאֲנִי צוֹחֶקֶת.', 'ze medagdeg, vaani tsokhéket.', 'Ça chatouille, et je ris.'],
        ['"אַתְּ צוֹחֶקֶת," אוֹמֵר מָר פִּינְטוֹ. "זֶה טוֹב."', 'at tsokhéket, omer mar Pinto. ze tov.', '« Vous riez », dit monsieur Pinto. « C’est bien. »'],
        ['אֲנִי מַפְסִיקָה לִצְחֹק וְנִזְכֶּרֶת לָמָּה בָּאתִי.', 'ani mafsika litskhok venizkéret lama bati.', 'J’arrête de rire et je me souviens pourquoi je suis venue.'],
        ['"אֲנִי עֲדַיִן לֹא יְכוֹלָה לִישֹׁן," אֲנִי אוֹמֶרֶת.', 'ani adayin lo yekhola lishon, ani oméret.', '« Je ne peux toujours pas dormir », je dis.'],
        ['"אֲנִי יוֹדֵעַ," הוּא אוֹמֵר. "תְּנִי לִי שָׁבוּעַ."', 'ani yodéa, hu omer. tni li shavua.', '« Je sais », dit-il. « Donnez-moi une semaine. »'],
        ['אֲנִי נוֹתֶנֶת לוֹ שָׁבוּעַ.', 'ani noténet lo shavua.', 'Je lui donne une semaine.']
      ],
      quiz: [
        { q: 'Comment s’appelle le coq ?', opts: ['Mélekh, « roi »', 'Pinto', 'Adi'], a: 0 },
        { q: 'Dans quel état est sa cage ?', opts: ['Propre et grande, avec de l’eau fraîche', 'Sale et minuscule', 'Cassée'], a: 0 },
        { q: 'Que demande monsieur Pinto à Adi ?', opts: ['Une semaine', 'De l’argent', 'De déménager'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'La lettre', titreHe: 'הַמִּכְתָּב',
      phrases: [
        ['הַשָּׁבוּעַ עוֹבֵר, וְהַתַּרְנְגוֹל עוֹד שָׁם.', 'hashavua over, vehatarnegol od sham.', 'La semaine passe, et le coq est toujours là.'],
        ['אֲבָל מַשֶּׁהוּ אַחֵר קוֹרֶה.', 'aval mashéhu akher koré.', 'Mais quelque chose d’autre arrive.'],
        ['בְּתֵבַת הַדֹּאַר יֵשׁ מִכְתָּב לְכָל הַדַּיָּרִים.', 'betevat hadoar yesh mikhtav lekhol hadayarim.', 'Dans la boîte aux lettres il y a un courrier pour tous les habitants.'],
        ['"אֲסֵפַת וַעַד בַּיִת, יוֹם שְׁלִישִׁי, בִּשְׁמוֹנֶה."', 'asefat vaad bayit, yom shlishi, bishmoné.', '« Assemblée de copropriété, mardi, à huit heures. »'],
        ['"נוֹשֵׂא אֶחָד: חַיּוֹת בֶּחָצֵר."', 'nosé ekhad: khayot bekhatser.', '« Un seul sujet : les animaux dans la cour. »'],
        ['אֲנִי מְבִינָה מִיָּד עַל מִי מְדֻבָּר.', 'ani mevina miyad al mi medubar.', 'Je comprends tout de suite de qui on parle.'],
        ['הַשְּׁכֵנִים מֵהַקּוֹמָה הַשְּׁלִישִׁית כָּתְבוּ אוֹתוֹ.', 'hashkhenim mehakoma hashlishit katvu oto.', 'Ce sont les voisins du troisième qui l’ont écrit.'],
        ['הֵם גָּרִים פֹּה שְׁנָתַיִם וְיֵשׁ לָהֶם תִּינוֹק.', 'hem garim po shnatayim veyesh lahem tinok.', 'Ils habitent ici depuis deux ans et ils ont un bébé.'],
        ['הֵם רוֹצִים לְהוֹצִיא אֶת מֶלֶךְ מֵהַבִּנְיָן.', 'hem rotsim lehotsi et Mélekh mehabinyan.', 'Ils veulent faire sortir Mélekh de l’immeuble.'],
        ['לִפְנֵי חֹדֶשׁ גַּם אֲנִי רָצִיתִי אֶת זֶה.', 'lifnei khodesh gam ani ratsiti et ze.', 'Il y a un mois, moi aussi je le voulais.'],
        ['עַכְשָׁו אֲנִי לֹא בְּטוּחָה.', 'akhshav ani lo betukha.', 'Maintenant je ne suis pas sûre.'],
        ['אֲנִי פּוֹגֶשֶׁת אֶת מָר פִּינְטוֹ לְיַד הַדֹּאַר.', 'ani poguéshet et mar Pinto leyad hadoar.', 'Je croise monsieur Pinto près des boîtes aux lettres.'],
        ['הוּא מַחֲזִיק אֶת הַמִּכְתָּב בַּיָּד וְלֹא אוֹמֵר כְּלוּם.', 'hu makhazik et hamikhtav bayad velo omer klum.', 'Il tient la lettre à la main et ne dit rien.'],
        ['"אַתָּה בָּא לָאֲסֵפָה?" אֲנִי שׁוֹאֶלֶת.', 'ata ba laasefa? ani shoelet.', '« Vous venez à l’assemblée ? » je demande.'],
        ['"בִּשְׁבִיל מָה?" הוּא אוֹמֵר. "כְּבָר הֶחְלִיטוּ."', 'bishvil ma? hu omer. kvar hekhlitu.', '« Pour quoi faire ? » dit-il. « Ils ont déjà décidé. »'],
        ['"לֹא הֶחְלִיטוּ," אֲנִי אוֹמֶרֶת.', 'lo hekhlitu, ani oméret.', '« Ils n’ont pas décidé », je dis.'],
        ['הוּא מִסְתַּכֵּל עָלַי כְּאִלּוּ אֲנִי יַלְדָּה.', 'hu mistakel alai keilu ani yalda.', 'Il me regarde comme si j’étais une enfant.'],
        ['"אַתְּ לֹא מְבִינָה," הוּא אוֹמֵר. "בּוֹאִי אֵלַי בְּשִׁשִּׁי."', 'at lo mevina, hu omer. boi elai beshishi.', '« Vous ne comprenez pas », dit-il. « Venez chez moi vendredi. »']
      ],
      quiz: [
        { q: 'Quel est le sujet de l’assemblée ?', opts: ['Les animaux dans la cour', 'Le toit', 'Les charges'], a: 0 },
        { q: 'Qui a demandé cette assemblée ?', opts: ['Les voisins du troisième, qui ont un bébé', 'Monsieur Pinto', 'Adi'], a: 0 },
        { q: 'Que répond monsieur Pinto quand Adi lui demande s’il viendra ?', opts: ['Que tout est déjà décidé', 'Qu’il viendra avec le coq', 'Qu’il va déménager'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'Le frère de Pinto', titreHe: 'הָאָח שֶׁל פִּינְטוֹ',
      phrases: [
        ['בְּיוֹם שִׁשִּׁי אֲנִי יוֹרֶדֶת אֵלָיו בְּאַרְבַּע.', 'beyom shishi ani yorédet elav bearba.', 'Vendredi, je descends chez lui à quatre heures.'],
        ['הוּא מְחַכֶּה לִי עִם עוּגָה וְקָפֶה.', 'hu mekhaké li im uga vekafé.', 'Il m’attend avec un gâteau et du café.'],
        ['עַל הַשֻּׁלְחָן יֵשׁ תְּמוּנָה יְשָׁנָה.', 'al hashulkhan yesh tmuna yeshana.', 'Sur la table il y a une vieille photo.'],
        ['"זֶה אֲנִי," הוּא אוֹמֵר, "וְזֶה אַבְרָהָם, הָאָח שֶׁלִּי."', 'ze ani, hu omer, veze Avraham, haakh sheli.', '« C’est moi », dit-il, « et ça c’est Avraham, mon frère. »'],
        ['בַּתְּמוּנָה הֵם יְלָדִים, לְיַד לוּל גָּדוֹל.', 'batmuna hem yeladim, leyad lul gadol.', 'Sur la photo ils sont enfants, à côté d’un grand poulailler.'],
        ['"גָּדַלְנוּ בְּמוֹשָׁב, לֹא רָחוֹק מִפֹּה," הוּא מְסַפֵּר.', 'gadalnu bemoshav, lo rakhok mipo, hu mesaper.', '« Nous avons grandi dans un mochav, pas loin d’ici », raconte-t-il.'],
        ['"אַבְרָהָם נִשְׁאַר שָׁם כָּל הַחַיִּים. אֲנִי בָּאתִי לָעִיר."', 'Avraham nishar sham kol hakhayim. ani bati lair.', '« Avraham y est resté toute sa vie. Moi je suis venu en ville. »'],
        ['"וְאֵיפֹה הוּא עַכְשָׁו?" אֲנִי שׁוֹאֶלֶת.', 'veeifo hu akhshav? ani shoelet.', '« Et où est-il maintenant ? » je demande.'],
        ['"הוּא מֵת בְּפֶבְּרוּאָר," הוּא אוֹמֵר.', 'hu met beFebruar, hu omer.', '« Il est mort en février », dit-il.'],
        ['אֲנִי לֹא אוֹמֶרֶת כְּלוּם.', 'ani lo oméret klum.', 'Je ne dis rien.'],
        ['"מָכְרוּ אֶת הַמּוֹשָׁב. מָכְרוּ אֶת הַלּוּל. מָכְרוּ הַכֹּל."', 'makhru et hamoshav. makhru et halul. makhru hakol.', '« Ils ont vendu le mochav. Ils ont vendu le poulailler. Ils ont tout vendu. »'],
        ['"לָקַחְתִּי תַּרְנְגוֹל אֶחָד. רַק אֶחָד."', 'lakakhti tarnegol ekhad. rak ekhad.', '« J’ai pris un coq. Un seul. »'],
        ['"הוּא כָּל מָה שֶׁנִּשְׁאַר לִי מִמֶּנּוּ."', 'hu kol ma shenishar li miménu.', '« C’est tout ce qui me reste de lui. »'],
        ['אֲנִי מִסְתַּכֶּלֶת עַל הַקָּפֶה שֶׁלִּי וְלֹא שׁוֹתָה.', 'ani mistakélet al hakafé sheli velo shota.', 'Je regarde mon café et je ne bois pas.'],
        ['"לָמָּה לֹא אָמַרְתָּ אֶת זֶה לָאֲנָשִׁים?" אֲנִי שׁוֹאֶלֶת.', 'lama lo amarta et ze laanashim? ani shoelet.', '« Pourquoi ne l’avez-vous pas dit aux gens ? » je demande.'],
        ['"כִּי זֶה לֹא עִנְיָן שֶׁלָּהֶם," הוּא אוֹמֵר.', 'ki ze lo inyan shelahem, hu omer.', '« Parce que ça ne les regarde pas », dit-il.'],
        ['"זֶה כֵּן," אֲנִי אוֹמֶרֶת.', 'ze ken, ani oméret.', '« Si, justement », je dis.'],
        ['הוּא לֹא עוֹנֶה, אֲבָל הוּא גַּם לֹא אוֹמֵר לֹא.', 'hu lo oné, aval hu gam lo omer lo.', 'Il ne répond pas, mais il ne dit pas non non plus.']
      ],
      quiz: [
        { q: 'Qui est Avraham ?', opts: ['Le frère de monsieur Pinto, mort en février', 'Son fils', 'Le vétérinaire'], a: 0 },
        { q: 'D’où vient le coq ?', opts: ['Du poulailler du mochav, vendu après la mort du frère', 'D’un marché', 'Du zoo'], a: 0 },
        { q: 'Pourquoi monsieur Pinto n’a-t-il rien expliqué aux voisins ?', opts: ['Parce que, selon lui, ça ne les regarde pas', 'Parce qu’il ne parle pas hébreu', 'Parce qu’il a honte du coq'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'L’assemblée', titreHe: 'הָאֲסֵפָה',
      phrases: [
        ['בְּיוֹם שְׁלִישִׁי בִּשְׁמוֹנֶה כֻּלָּם יוֹשְׁבִים בֶּחָצֵר.', 'beyom shlishi bishmoné kulam yoshvim bekhatser.', 'Mardi à huit heures, tout le monde est assis dans la cour.'],
        ['יֵשׁ שָׁם אַחַד עָשָׂר אֲנָשִׁים.', 'yesh sham akhad asar anashim.', 'Il y a onze personnes.'],
        ['מָר פִּינְטוֹ יוֹשֵׁב בַּצַּד, לְבַד.', 'mar Pinto yoshev batsad, levad.', 'Monsieur Pinto est assis à l’écart, seul.'],
        ['אַף אֶחָד לֹא יוֹשֵׁב לְיָדוֹ.', 'af ekhad lo yoshev leyado.', 'Personne ne s’assoit à côté de lui.'],
        ['אֲנִי יוֹשֶׁבֶת לְיָדוֹ.', 'ani yoshévet leyado.', 'Moi, je m’assois à côté de lui.'],
        ['הוּא מִסְתַּכֵּל עָלַי וְלֹא אוֹמֵר כְּלוּם.', 'hu mistakel alai velo omer klum.', 'Il me regarde et ne dit rien.'],
        ['הַשְּׁכֵנִים מֵהַקּוֹמָה הַשְּׁלִישִׁית מְדַבְּרִים רִאשׁוֹנִים.', 'hashkhenim mehakoma hashlishit medabrim rishonim.', 'Les voisins du troisième parlent les premiers.'],
        ['"יֵשׁ לָנוּ תִּינוֹק," אוֹמֶרֶת הָאִשָּׁה. "הוּא מִתְעוֹרֵר כָּל בֹּקֶר."', 'yesh lanu tinok, oméret haisha. hu mitorer kol boker.', '« Nous avons un bébé », dit la femme. « Il se réveille tous les matins. »'],
        ['"זֶה גַּם לֹא חֻקִּי," אוֹמֵר הַגֶּבֶר.', 'ze gam lo khuki, omer haguéver.', '« Et ce n’est pas légal non plus », dit le mari.'],
        ['הַשְּׁכֵנָה מִמּוּל אוֹמֶרֶת שֶׁהִיא לֹא רוֹצָה בְּעָיוֹת.', 'hashkhena mimul oméret shehi lo rotsa beayot.', 'La voisine d’en face dit qu’elle ne veut pas d’histoires.'],
        ['מִישֶׁהוּ אַחֵר אוֹמֵר שֶׁזֶּה מַצְחִיק, אֲבָל קָשֶׁה.', 'míshehu akher omer sheze matskhik, aval kashé.', 'Quelqu’un d’autre dit que c’est drôle, mais difficile.'],
        ['כֻּלָּם מַסְכִּימִים אִתָּם.', 'kulam maskimim itam.', 'Tout le monde est d’accord avec eux.'],
        ['"מָר פִּינְטוֹ, אַתָּה רוֹצֶה לְהַגִּיד מַשֶּׁהוּ?" שׁוֹאֵל וַעַד הַבַּיִת.', 'mar Pinto, ata rotsé lehaguid mashéhu? shoel vaad habayit.', '« Monsieur Pinto, vous voulez dire quelque chose ? » demande le syndic.'],
        ['הוּא קָם לְאַט מְאוֹד.', 'hu kam leat meod.', 'Il se lève très lentement.'],
        ['"לֹא," הוּא אוֹמֵר. "אֲנִי אוֹצִיא אוֹתוֹ בְּיוֹם רִאשׁוֹן."', 'lo, hu omer. ani otsi oto beyom rishon.', '« Non », dit-il. « Je l’enlèverai dimanche. »'],
        ['וְהוּא מַתְחִיל לָלֶכֶת לַדֶּלֶת.', 'vehu matkhil lalékhet ladélet.', 'Et il commence à marcher vers la porte.'],
        ['הַלֵּב שֶׁלִּי פּוֹעֵם חָזָק מְאוֹד.', 'halev sheli poem khazak meod.', 'Mon cœur bat très fort.'],
        ['"רֶגַע," אֲנִי אוֹמֶרֶת, וְקָמָה.', 'réga, ani oméret, vekama.', '« Un instant », je dis, et je me lève.']
      ],
      quiz: [
        { q: 'Où monsieur Pinto s’assoit-il ?', opts: ['À l’écart, seul, et Adi vient près de lui', 'Au milieu, avec tout le monde', 'Il ne vient pas'], a: 0 },
        { q: 'Que décide-t-il d’annoncer ?', opts: ['Qu’il enlèvera le coq dimanche', 'Qu’il refuse tout', 'Qu’il vend son appartement'], a: 0 },
        { q: 'Que fait Adi à la fin du chapitre ?', opts: ['Elle se lève et demande un instant', 'Elle part', 'Elle applaudit'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Je prends la parole', titreHe: 'אֲנִי מְדַבֶּרֶת',
      phrases: [
        ['כֻּלָּם מִסְתַּכְּלִים עָלַי.', 'kulam mistaklim alai.', 'Tout le monde me regarde.'],
        ['אֲנִי לֹא אוֹהֶבֶת לְדַבֵּר מוּל אֲנָשִׁים.', 'ani lo ohévet ledaber mul anashim.', 'Je n’aime pas parler devant les gens.'],
        ['"אֲנִי גָּרָה מֵעָלָיו," אֲנִי מַתְחִילָה.', 'ani gara mealav, ani matkhila.', '« J’habite au-dessus de lui », je commence.'],
        ['"אֲנִי שׁוֹמַעַת אֶת הַתַּרְנְגוֹל יוֹתֵר מִכֻּלְּכֶם."', 'ani shomaat et hatarnegol yoter mikulkhem.', '« J’entends le coq plus que vous tous. »'],
        ['"שְׁלוֹשָׁה שָׁבוּעוֹת לֹא יָשַׁנְתִּי."', 'shlosha shavuot lo yashanti.', '« Pendant trois semaines je n’ai pas dormi. »'],
        ['"וַאֲנִי זֹאת שֶׁרָצְתָה לְהוֹצִיא אוֹתוֹ."', 'vaani zot sheratsta lehotsi oto.', '« Et c’est moi qui voulais le faire partir. »'],
        ['אֲנִי מְסַפֶּרֶת לָהֶם עַל אַבְרָהָם.', 'ani mesapéret lahem al Avraham.', 'Je leur parle d’Avraham.'],
        ['אֲנִי מְסַפֶּרֶת עַל הַמּוֹשָׁב וְעַל הַלּוּל.', 'ani mesapéret al hamoshav veal halul.', 'Je parle du mochav et du poulailler.'],
        ['אֲנִי מְסַפֶּרֶת שֶׁמֶּלֶךְ הוּא כָּל מָה שֶׁנִּשְׁאַר.', 'ani mesapéret sheMélekh hu kol ma shenishar.', 'Je dis que Mélekh est tout ce qui reste.'],
        ['בֶּחָצֵר שֶׁקֶט גָּדוֹל.', 'bekhatser shéket gadol.', 'Dans la cour, il y a un grand silence.'],
        ['מָר פִּינְטוֹ עוֹמֵד לְיַד הַדֶּלֶת וְלֹא זָז.', 'mar Pinto omed leyad hadélet velo zaz.', 'Monsieur Pinto se tient près de la porte et ne bouge pas.'],
        ['"לָמָּה הוּא לֹא אָמַר?" שׁוֹאֶלֶת הָאִשָּׁה עִם הַתִּינוֹק.', 'lama hu lo amar? shoelet haisha im hatinok.', '« Pourquoi ne l’a-t-il pas dit ? » demande la femme au bébé.'],
        ['"כִּי אַף אֶחָד לֹא שָׁאַל אוֹתוֹ," אֲנִי אוֹמֶרֶת.', 'ki af ekhad lo shaal oto, ani oméret.', '« Parce que personne ne le lui a demandé », je dis.'],
        ['אַחֲרֵי זֶה מְדַבְּרִים עוֹד שָׁעָה.', 'akharei ze medabrim od shaa.', 'Ensuite ils parlent encore une heure.'],
        ['בַּסּוֹף מַחְלִיטִים כָּכָה: מֶלֶךְ עוֹבֵר לְמוֹשָׁב.', 'basof makhlitim kakha: Mélekh over lemoshav.', 'À la fin ils décident ceci : Mélekh part dans un mochav.'],
        ['אֲבָל כֻּלָּנוּ נוֹסְעִים אִתּוֹ.', 'aval kulanu nosim ito.', 'Mais nous y allons tous avec lui.'],
        ['וּמָר פִּינְטוֹ יָכוֹל לְבַקֵּר אוֹתוֹ מָתַי שֶׁהוּא רוֹצֶה.', 'umar Pinto yakhol levaker oto matai shehu rotsé.', 'Et monsieur Pinto peut lui rendre visite quand il veut.'],
        ['הַשְּׁכֵנִים מֵהַקּוֹמָה הַשְּׁלִישִׁית מְשַׁלְּמִים עַל הַנְּסִיעָה.', 'hashkhenim mehakoma hashlishit meshalmim al hansia.', 'Les voisins du troisième paient le voyage.']
      ],
      quiz: [
        { q: 'Que raconte Adi à l’assemblée ?', opts: ['L’histoire d’Avraham et du poulailler', 'Qu’elle va porter plainte', 'Qu’elle déménage'], a: 0 },
        { q: 'Pourquoi monsieur Pinto n’avait-il rien dit, selon Adi ?', opts: ['Parce que personne ne le lui avait demandé', 'Parce qu’il est trop fier', 'Parce qu’il ne les aime pas'], a: 0 },
        { q: 'Quelle décision prend l’immeuble ?', opts: ['Mélekh part au mochav, mais tous l’accompagnent', 'Le coq reste', 'Monsieur Pinto doit partir'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Le voyage au mochav', titreHe: 'הַנְּסִיעָה לַמּוֹשָׁב',
      phrases: [
        ['בְּיוֹם שִׁשִּׁי בַּבֹּקֶר יֵשׁ שְׁתֵּי מְכוֹנִיּוֹת בָּרְחוֹב.', 'beyom shishi baboker yesh shtei mekhoniyot barkhov.', 'Vendredi matin, il y a deux voitures dans la rue.'],
        ['נוֹסְעִים שִׁבְעָה אֲנָשִׁים, וְהַתִּינוֹק.', 'nosim shiva anashim, vehatinok.', 'Sept personnes partent, et le bébé.'],
        ['מֶלֶךְ נוֹסֵעַ בַּכְּלוּב, לְיַד מָר פִּינְטוֹ.', 'Mélekh nosea bakluv, leyad mar Pinto.', 'Mélekh voyage dans la cage, à côté de monsieur Pinto.'],
        ['הוּא לֹא קוֹרֵא כָּל הַדֶּרֶךְ.', 'hu lo koré kol hadérekh.', 'Il ne chante pas de tout le trajet.'],
        ['הַמּוֹשָׁב רָחוֹק אַרְבָּעִים דַּקּוֹת מֵהָעִיר.', 'hamoshav rakhok arbaim dakot mehair.', 'Le mochav est à quarante minutes de la ville.'],
        ['יֵשׁ שָׁם חָצֵר גְּדוֹלָה עִם עֶשְׂרִים תַּרְנְגוֹלוֹת.', 'yesh sham khatser gdola im esrim tarnegolot.', 'Il y a là une grande cour avec vingt poules.'],
        ['הָאִשָּׁה שֶׁמְּקַבֶּלֶת אוֹתָנוּ מַכִּירָה אֶת מָר פִּינְטוֹ.', 'haisha shemekabélet otanu makira et mar Pinto.', 'La femme qui nous accueille connaît monsieur Pinto.'],
        ['"הִכַּרְתִּי אֶת אַבְרָהָם," הִיא אוֹמֶרֶת לוֹ.', 'hikarti et Avraham, hi oméret lo.', '« J’ai connu Avraham », lui dit-elle.'],
        ['הוּא לֹא עוֹנֶה. הוּא רַק מְהַנְהֵן.', 'hu lo oné. hu rak mehanhen.', 'Il ne répond pas. Il hoche seulement la tête.'],
        ['הוּא פּוֹתֵחַ אֶת הַכְּלוּב לְבַד.', 'hu potéakh et hakluv levad.', 'Il ouvre la cage lui-même.'],
        ['מֶלֶךְ יוֹצֵא לְאַט וְעוֹמֵד דַּקָּה בְּלִי לָזוּז.', 'Mélekh yotsé leat veomed daka bli lazuz.', 'Mélekh sort lentement et reste une minute sans bouger.'],
        ['אַחַר כָּךְ הוּא הוֹלֵךְ אֶל הַתַּרְנְגוֹלוֹת.', 'akhar kakh hu holekh el hatarnegolot.', 'Ensuite il va vers les poules.'],
        ['וְאָז הוּא קוֹרֵא, בְּאֶמְצַע הַיּוֹם.', 'veaz hu koré, beemtsa hayom.', 'Et alors il chante, en plein milieu de la journée.'],
        ['כֻּלָּם צוֹחֲקִים, גַּם הַשְּׁכֵנִים מֵהַקּוֹמָה הַשְּׁלִישִׁית.', 'kulam tsokhakim, gam hashkhenim mehakoma hashlishit.', 'Tout le monde rit, même les voisins du troisième.'],
        ['מָר פִּינְטוֹ לֹא צוֹחֵק.', 'mar Pinto lo tsokhek.', 'Monsieur Pinto ne rit pas.'],
        ['אֲנִי עוֹמֶדֶת לְיָדוֹ וְלֹא אוֹמֶרֶת כְּלוּם.', 'ani omédet leyado velo oméret klum.', 'Je me tiens à côté de lui et je ne dis rien.'],
        ['אַחֲרֵי כַּמָּה דַּקּוֹת הוּא אוֹמֵר לִי: "תּוֹדָה."', 'akharei kama dakot hu omer li: toda.', 'Au bout de quelques minutes il me dit : « Merci. »'],
        ['זֹאת הַמִּלָּה הַיְּחִידָה שֶׁהוּא אוֹמֵר כָּל הַיּוֹם.', 'zot hamila hayekhida shehu omer kol hayom.', 'C’est le seul mot qu’il dit de la journée.']
      ],
      quiz: [
        { q: 'Combien de personnes font le voyage ?', opts: ['Sept, plus le bébé', 'Deux', 'Tout l’immeuble, onze personnes'], a: 0 },
        { q: 'Que fait Mélekh en arrivant au mochav ?', opts: ['Il va vers les poules et chante en plein jour', 'Il refuse de sortir', 'Il s’envole'], a: 0 },
        { q: 'Quel mot monsieur Pinto dit-il de toute la journée ?', opts: ['« Merci »', '« Non »', '« Au revoir »'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'Le silence', titreHe: 'שֶׁקֶט',
      phrases: [
        ['בַּבֹּקֶר הָרִאשׁוֹן בְּלִי מֶלֶךְ אֲנִי מִתְעוֹרֶרֶת בְּחָמֵשׁ.', 'baboker harishon bli Mélekh ani mitoréret bekhamesh.', 'Le premier matin sans Mélekh, je me réveille à cinq heures.'],
        ['אֵין שׁוּם קוֹל.', 'ein shum kol.', 'Il n’y a aucun bruit.'],
        ['אֲנִי שׁוֹכֶבֶת בַּמִּטָּה וּמְחַכָּה.', 'ani shokhévet bamita umekhaka.', 'Je reste au lit et j’attends.'],
        ['אַחֲרֵי עֶשֶׂר דַּקּוֹת אֲנִי מְבִינָה שֶׁאֲנִי מְחַכָּה לוֹ.', 'akharei éser dakot ani mevina sheani mekhaka lo.', 'Au bout de dix minutes, je comprends que je l’attends.'],
        ['אֲנִי יְשֵׁנָה עַכְשָׁו שֶׁבַע שָׁעוֹת כָּל לַיְלָה.', 'ani yeshena akhshav shéva shaot kol laila.', 'Je dors maintenant sept heures par nuit.'],
        ['אֲנִי עוֹבֶדֶת טוֹב יוֹתֵר.', 'ani ovédet tov yoter.', 'Je travaille mieux.'],
        ['וְהַבֹּקֶר שֶׁלִּי רֵיק.', 'vehaboker sheli reik.', 'Et mon matin est vide.'],
        ['בְּיוֹם שְׁלִישִׁי אֲנִי יוֹרֶדֶת וְדוֹפֶקֶת בַּדֶּלֶת שֶׁלּוֹ.', 'beyom shlishi ani yorédet vedoféket badélet shelo.', 'Un mardi, je descends et je frappe à sa porte.'],
        ['"יֵשׁ לִי בְּעָיָה אִתְּךָ," אֲנִי אוֹמֶרֶת.', 'yesh li beaya itkha, ani oméret.', '« J’ai un problème avec vous », je dis.'],
        ['הוּא מְחַיֵּךְ בַּפַּעַם הָרִאשׁוֹנָה.', 'hu mekhayekh bapaam harishona.', 'Il sourit pour la première fois.'],
        ['"תִּכָּנְסִי," הוּא אוֹמֵר.', 'tikansi, hu omer.', '« Entrez », dit-il.'],
        ['עַכְשָׁו אֲנִי שׁוֹתָה אֶצְלוֹ קָפֶה כָּל יוֹם שְׁלִישִׁי.', 'akhshav ani shota etslo kafé kol yom shlishi.', 'Maintenant je bois un café chez lui tous les mardis.'],
        ['הוּא מְלַמֵּד אוֹתִי מִלִּים בְּלָאדִינוֹ, וַאֲנִי שׁוֹכַחַת אוֹתָן.', 'hu melamed oti milim beLadino, vaani shokhakhat otan.', 'Il m’apprend des mots en ladino, et je les oublie.'],
        ['פַּעַם בְּחֹדֶשׁ אֲנַחְנוּ נוֹסְעִים לַמּוֹשָׁב.', 'paam bekhodesh anakhnu nosim lamoshav.', 'Une fois par mois nous allons au mochav.'],
        ['מֶלֶךְ לֹא מַכִּיר אוֹתָנוּ, אֲבָל אֲנַחְנוּ מַכִּירִים אוֹתוֹ.', 'Mélekh lo makir otanu, aval anakhnu makirim oto.', 'Mélekh ne nous reconnaît pas, mais nous le reconnaissons.'],
        ['הַשְּׁכֵנִים מֵהַקּוֹמָה הַשְּׁלִישִׁית בָּאִים אִתָּנוּ לִפְעָמִים.', 'hashkhenim mehakoma hashlishit baim itanu lifamim.', 'Les voisins du troisième viennent parfois avec nous.'],
        ['הַתִּינוֹק שֶׁלָּהֶם אוֹהֵב אוֹתוֹ מְאוֹד.', 'hatinok shelahem ohev oto meod.', 'Leur bébé l’aime beaucoup.'],
        ['בַּבִּנְיָן שֶׁלָּנוּ עַכְשָׁו שָׁקֵט — אֲבָל זֶה שֶׁקֶט אַחֵר.', 'babinyan shelanu akhshav shaket — aval ze shéket akher.', 'Dans notre immeuble c’est calme maintenant — mais c’est un autre calme.']
      ],
      quiz: [
        { q: 'Que découvre Adi le premier matin sans le coq ?', opts: ['Qu’elle l’attend', 'Qu’elle est enfin heureuse', 'Qu’elle a déménagé'], a: 0 },
        { q: 'Que fait-elle désormais tous les mardis ?', opts: ['Elle boit un café chez monsieur Pinto', 'Elle va au mochav', 'Elle travaille la nuit'], a: 0 },
        { q: 'Comment finit le roman ?', opts: ['L’immeuble est calme, mais d’un autre calme', 'Le coq revient', 'Adi quitte l’immeuble'], a: 0 }
      ]
    }
  ]
};
