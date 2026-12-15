/* Quatorzième roman : « Le permis » (הָרִשָּׁיוֹן), à Rishon LeZion.
   Niveau A2 : phrases plus longues, présent et passé mêlés. Son terrain de grammaire à lui :
   LES SUBORDONNÉES — כְּשֶׁ, כִּי, אִם, שֶׁ, אַחֲרֵי שֶׁ, לִפְנֵי שֶׁ, בִּזְמַן שֶׁ, עַד שֶׁ,
   בְּכָל פַּעַם שֶׁ, בִּגְלַל שֶׁ, לָכֵן, כְּדֵי לְ, כְּדֵי שֶׁ, לַמְרוֹת שֶׁ.
   Dix chapitres de vingt phrases. Narratrice : une femme de cinquante-deux ans. */
const ROMAN14 = {
  id: 'rishayon',
  titre: 'Le permis',
  titreHe: 'הָרִשָּׁיוֹן',
  em: '🚗',
  niveau: 'A2',
  accroche: 'Cinquante-deux ans, et toujours du côté passager.',
  resume: "Pendant vingt-neuf ans, c'est Moshé qui conduisait. Depuis qu'il est mort, Dalia prend le bus. Sa fille lui offre dix leçons de conduite pour son anniversaire, et un moniteur de soixante et un ans lui apprend, très lentement, à regarder la route.",
  chapitres: [
    {
      num: 1, titre: 'Je n’ai jamais conduit', titreHe: 'אַף פַּעַם לֹא נָהַגְתִּי',
      phrases: [
        ['שְׁמִי דָּלִיָּה וַאֲנִי בַּת חֲמִשִּׁים וּשְׁתַּיִם.', 'shmi Dalia vaani bat khamishim oushtayim.', "Je m'appelle Dalia et j'ai cinquante-deux ans."],
        ['אֲנִי גָּרָה בְּרִאשׁוֹן לְצִיּוֹן, בְּדִירָה בַּקּוֹמָה הַשְּׁלִישִׁית.', 'ani gara beRishon LeTsion, bedira bakoma hashlishit.', 'J’habite à Rishon LeZion, dans un appartement au troisième étage.'],
        ['אֲנִי עוֹבֶדֶת בְּסִפְרִיָּה שֶׁל בֵּית סֵפֶר, כְּבָר תֵּשַׁע עֶשְׂרֵה שָׁנִים.', 'ani ovédet besifriya shel beit séfer, kvar tsha esré shanim.', 'Je travaille dans la bibliothèque d’une école, depuis dix-neuf ans.'],
        ['אַף פַּעַם בְּחַיַּי לֹא נָהַגְתִּי בִּמְכוֹנִית.', 'af paam bekhayai lo nahagti bimkhonit.', 'Je n’ai jamais conduit une voiture de ma vie.'],
        ['כְּשֶׁהָיִיתִי בַּת שְׁמוֹנֶה עֶשְׂרֵה, לֹא הָיָה כֶּסֶף לְשִׁעוּרִים.', 'kshehayiti bat shmoné esré, lo haya késef leshiourim.', 'Quand j’avais dix-huit ans, il n’y avait pas d’argent pour les leçons.'],
        ['אַחַר כָּךְ הִתְחַתַּנְתִּי, וּמֹשֶׁה נָהַג.', 'akhar kakh hitkhatanti, ouMoshé nahag.', 'Ensuite je me suis mariée, et Moshé conduisait.'],
        ['הוּא נָהַג עֶשְׂרִים וָתֵשַׁע שָׁנִים, בְּכָל מָקוֹם וּבְכָל שָׁעָה.', 'hou nahag esrim vatésha shanim, bekhol makom ouvkhol shaa.', 'Il a conduit vingt-neuf ans, partout et à toute heure.'],
        ['בִּזְמַן שֶׁהוּא נָהַג, אֲנִי קָרָאתִי אוֹ יָשַׁנְתִּי.', 'bizman shehou nahag, ani karati o yashanti.', 'Pendant qu’il conduisait, je lisais ou je dormais.'],
        ['לֹא הִסְתַּכַּלְתִּי עַל הַדֶּרֶךְ, כִּי לֹא הָיִיתִי צְרִיכָה.', 'lo histakalti al hadérekh, ki lo hayiti tsrikha.', 'Je ne regardais pas la route, parce que je n’en avais pas besoin.'],
        ['מֹשֶׁה מֵת בְּאוֹקְטוֹבֶּר, לִפְנֵי אַרְבָּעָה עָשָׂר חֳדָשִׁים.', 'Moshé met beoktober, lifnei arbaa asar khodashim.', 'Moshé est mort en octobre, il y a quatorze mois.'],
        ['הַמְּכוֹנִית עוֹמֶדֶת לְמַטָּה מֵאָז.', 'hamkhonit omédet lemata meaz.', 'La voiture est garée en bas depuis.'],
        ['כָּל בֹּקֶר אֲנִי רוֹאָה אוֹתָהּ מֵהַחַלּוֹן.', 'kol boker ani roa ota mehakhalon.', 'Chaque matin je la vois de la fenêtre.'],
        ['אֲנִי נוֹסַעַת לָעֲבוֹדָה בְּאוֹטוֹבּוּס מִסְפָּר שְׁתַּיִם עֶשְׂרֵה.', 'ani nossaat laavoda beotobous mispar shteim esré.', 'Je vais au travail en bus, le douze.'],
        ['הַנְּסִיעָה לוֹקַחַת אַרְבָּעִים דַּקּוֹת, אַף עַל פִּי שֶׁזֶּה קָרוֹב.', 'hanssia lokakhat arbaim dakot, af al pi shezé karov.', 'Le trajet prend quarante minutes, bien que ce soit près.'],
        ['בִּמְכוֹנִית זֶה שְׁתֵּים עֶשְׂרֵה דַּקּוֹת.', 'bimkhonit zé shteim esré dakot.', 'En voiture, c’est douze minutes.'],
        ['הַבַּת שֶׁלִּי, יַרְדֵּן, אוֹמֶרֶת לִי כָּל שָׁבוּעַ שֶׁזֶּה מְטֻפָּשׁ.', 'habat sheli, Yarden, oméret li kol shavoua shezé metoupash.', 'Ma fille, Yarden, me dit chaque semaine que c’est idiot.'],
        ['הִיא בַּת עֶשְׂרִים וְאַרְבַּע וְהִיא נוֹהֶגֶת מִגִּיל שְׁמוֹנֶה עֶשְׂרֵה.', 'hi bat esrim vearba vehi nohéguet miguil shmoné esré.', 'Elle a vingt-quatre ans et elle conduit depuis l’âge de dix-huit ans.'],
        ['בְּיוֹם הַהֻלֶּדֶת שֶׁלִּי הִיא נָתְנָה לִי מַעֲטָפָה.', 'beyom hahoulédet sheli hi natna li maatafa.', 'Pour mon anniversaire elle m’a donné une enveloppe.'],
        ['בַּמַּעֲטָפָה הָיוּ עֲשָׂרָה שִׁעוּרֵי נְהִיגָה, מְשֻׁלָּמִים.', 'bamaatafa hayou assara shiourei nehiga, meshoulamim.', 'Dans l’enveloppe il y avait dix leçons de conduite, payées.'],
        ['"אַתְּ לֹא חַיֶּבֶת," הִיא אָמְרָה. "אֲבָל הֵם לֹא מֻחְזָרִים."', '« at lo khayévet, » hi amra. « aval hem lo moukhzarim. »', '« Tu n’es pas obligée », a-t-elle dit. « Mais elles ne sont pas remboursables. »']
      ],
      quiz: [
        { q: 'Pourquoi Dalia n’a-t-elle jamais conduit ?', opts: ['Pas d’argent à dix-huit ans, puis Moshé conduisait', 'Elle a peur des voitures depuis l’enfance', 'Elle n’a pas le droit'], a: 0 },
        { q: 'Depuis quand la voiture est-elle garée en bas ?', opts: ['Depuis la mort de Moshé, quatorze mois', 'Depuis un an et demi', 'Depuis une semaine'], a: 0 },
        { q: 'Que contient l’enveloppe de Yarden ?', opts: ['Dix leçons de conduite payées', 'De l’argent', 'Un billet de train'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'La première leçon', titreHe: 'הַשִּׁעוּר הָרִאשׁוֹן',
      phrases: [
        ['הַשִּׁעוּר הָרִאשׁוֹן הָיָה בְּיוֹם שְׁלִישִׁי בְּאַרְבַּע אַחַר הַצָּהֳרַיִם.', 'hashiour harishon haya beyom shlishi bearba akhar hatsohorayim.', 'La première leçon était un mardi à quatre heures de l’après-midi.'],
        ['חִכִּיתִי לְמַטָּה עֶשְׂרִים דַּקּוֹת לִפְנֵי שֶׁהוּא הִגִּיעַ.', 'khikiti lemata esrim dakot lifnei shehou higuia.', 'J’ai attendu en bas vingt minutes avant qu’il arrive.'],
        ['הִתְלַבַּשְׁתִּי כְּאִלּוּ אֲנִי הוֹלֶכֶת לְרוֹפֵא.', 'hitlabashti keilou ani holékhet lerofé.', 'Je m’étais habillée comme si j’allais chez le médecin.'],
        ['הַמְּכוֹנִית הָיְתָה לְבָנָה, עִם שֶׁלֶט גָּדוֹל עַל הַגַּג.', 'hamkhonit hayta levana, im shélet gadol al hagag.', 'La voiture était blanche, avec un grand panneau sur le toit.'],
        ['כָּל הַשְּׁכֵנִים יְכוֹלִים לִרְאוֹת אֶת הַשֶּׁלֶט הַזֶּה מֵהַחַלּוֹן.', 'kol hashkhenim yekholim lirot et hashélet hazé mehakhalon.', 'Tous les voisins peuvent voir ce panneau depuis leur fenêtre.'],
        ['רָצִיתִי לַחֲזֹר הַבַּיְתָה לִפְנֵי שֶׁמִּישֶׁהוּ יִרְאֶה אוֹתִי.', 'ratsiti lakhazor habayta lifnei shemishéhou yiré oti.', 'J’ai voulu rentrer avant que quelqu’un me voie.'],
        ['הַמּוֹרֶה יָצָא מֵהַמְּכוֹנִית וְאָמַר שָׁלוֹם.', 'hamoré yatsa mehamkhonit veamar shalom.', 'Le moniteur est sorti de la voiture et m’a dit bonjour.'],
        ['הוּא אָמַר שֶׁקּוֹרְאִים לוֹ סָמִי וְשֶׁהוּא מְלַמֵּד שְׁלוֹשִׁים וָשֶׁבַע שָׁנִים.', 'hou amar shekorim lo Sami veshehou melamed shloshim vashéva shanim.', 'Il a dit qu’il s’appelait Sami et qu’il enseignait depuis trente-sept ans.'],
        ['כְּשֶׁיָּשַׁבְתִּי מֵאֲחוֹרֵי הַהֶגֶה, הַיָּדַיִם שֶׁלִּי הָיוּ קָרוֹת.', 'kshe-yashavti meakhorei hahéguè, hayadayim sheli hayou karot.', 'Quand je me suis assise derrière le volant, mes mains étaient froides.'],
        ['"אַתְּ לֹא צְרִיכָה לִנְסֹעַ הַיּוֹם," הוּא אָמַר.', '« at lo tsrikha linsoa hayom, » hou amar.', '« Vous n’avez pas besoin de rouler aujourd’hui », a-t-il dit.'],
        ['"אָז מָה כֵּן?" שָׁאַלְתִּי.', '« az ma ken ? » shaalti.', '« Alors quoi ? » ai-je demandé.'],
        ['"הַיּוֹם אַתְּ רַק יוֹשֶׁבֶת, עַד שֶׁתַּרְגִּישִׁי בְּנוֹחַ."', '« hayom at rak yoshévet, ad shetarguishi benoakh. »', '« Aujourd’hui vous restez juste assise, jusqu’à ce que vous vous sentiez bien. »'],
        ['יָשַׁבְנוּ בְּתוֹךְ הַמְּכוֹנִית אַרְבָּעִים דַּקּוֹת בְּלִי לָזוּז.', 'yashavnou betokh hamkhonit arbaim dakot bli lazouz.', 'Nous sommes restés assis dans la voiture quarante minutes sans bouger.'],
        ['הוּא הֶרְאָה לִי מָה עוֹשֶׂה כָּל דָּבָר.', 'hou heraa li ma ossé kol davar.', 'Il m’a montré à quoi sert chaque chose.'],
        ['הַמַּפְתֵּחַ, הַמַּרְאוֹת, הַחֲגוֹרָה, הַדְּוָשׁוֹת.', 'hamaftéakh, hamarot, hakhagora, hadvashot.', 'La clé, les rétroviseurs, la ceinture, les pédales.'],
        ['בַּסּוֹף הוּא אָמַר: "תַּדְלִיקִי אֶת הַמָּנוֹעַ, וְאַחַר כָּךְ תְּכַבִּי אוֹתוֹ."', 'basof hou amar : « tadliki et hamanoa, veakhar kakh tekhabi oto. »', 'À la fin il a dit : « Démarrez le moteur, et puis coupez-le. »'],
        ['עָשִׂיתִי אֶת זֶה שָׁלוֹשׁ פְּעָמִים.', 'assiti et zé shalosh peamim.', 'Je l’ai fait trois fois.'],
        ['בַּפַּעַם הַשְּׁלִישִׁית הַיָּדַיִם שֶׁלִּי כְּבָר לֹא רָעֲדוּ.', 'bapaam hashlishit hayadayim sheli kvar lo raadou.', 'La troisième fois, mes mains ne tremblaient plus.'],
        ['כְּשֶׁיָּרַדְתִּי, רָאִיתִי אֶת הַשְּׁכֵנָה מֵהַקּוֹמָה הַשְּׁנִיָּה בַּחַלּוֹן.', 'kshe-yaradti, raiti et hashkhena mehakoma hashniya bakhalon.', 'En descendant, j’ai vu la voisine du deuxième à sa fenêtre.'],
        ['הִיא הֵנִיפָה לִי יָד, וְלֹא הִתְבַּיַּשְׁתִּי בִּכְלָל.', 'hi henifa li yad, veló hitbayashti bikhlal.', 'Elle m’a fait signe de la main, et je n’ai pas eu honte du tout.']
      ],
      quiz: [
        { q: 'Que fait Dalia pendant la première leçon ?', opts: ['Elle reste assise sans rouler', 'Elle conduit en ville', 'Elle apprend le code'], a: 0 },
        { q: 'Depuis combien de temps Sami enseigne-t-il ?', opts: ['Trente-sept ans', 'Dix-neuf ans', 'Sept ans'], a: 0 },
        { q: 'Que fait la voisine du deuxième ?', opts: ['Elle lui fait signe de la main', 'Elle se moque d’elle', 'Elle ferme sa fenêtre'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'Sami', titreHe: 'סָמִי',
      phrases: [
        ['סָמִי בֶּן שִׁשִּׁים וְאַחַת וְהוּא גָּר בְּיָפוֹ.', 'Sami ben shishim veakhat vehou gar beYafo.', 'Sami a soixante et un ans et il habite à Jaffa.'],
        ['הוּא נוֹסֵעַ לְרִאשׁוֹן כָּל יוֹם, אַף עַל פִּי שֶׁזֶּה רָחוֹק.', 'hou nossea leRishon kol yom, af al pi shezé rakhok.', 'Il vient à Rishon tous les jours, bien que ce soit loin.'],
        ['הוּא אוֹמֵר שֶׁהַתַּלְמִידִים שֶׁלּוֹ כָּאן, לָכֵן הוּא בָּא.', 'hou omer shehatalmidim sheló kan, lakhen hou ba.', 'Il dit que ses élèves sont ici, donc il vient.'],
        ['בַּמְּכוֹנִית שֶׁלּוֹ יֵשׁ רֵיחַ שֶׁל קָפֶה וְשֶׁל נְעָנַע.', 'bamkhonit sheló yesh réakh shel kafé veshel nana.', 'Dans sa voiture il y a une odeur de café et de menthe.'],
        ['הוּא שׁוֹתֶה קָפֶה בְּכָל פַּעַם שֶׁיֵּשׁ הַפְסָקָה.', 'hou shoté kafé bekhol paam sheyesh hafsaka.', 'Il boit un café chaque fois qu’il y a une pause.'],
        ['הוּא מְלַמֵּד לְאַט, אֲבָל הוּא לֹא מְוַתֵּר.', 'hou melamed leat, aval hou lo mevater.', 'Il enseigne lentement, mais il ne lâche rien.'],
        ['בַּשִּׁעוּר הַשֵּׁנִי נָסַעְנוּ בְּחֶנְיוֹן רֵיק, בְּמָקוֹם שֶׁאֵין בּוֹ אִישׁ.', 'bashiour hasheni nassanou bekhenyon reik, bemakom sheein bo ish.', 'À la deuxième leçon nous avons roulé dans un parking vide, là où il n’y a personne.'],
        ['נָסַעְתִּי שִׁשָּׁה מֶטֶר, וְאָז עָצַרְתִּי.', 'nassati shisha méter, veaz atsarti.', 'J’ai roulé six mètres, puis j’ai arrêté.'],
        ['"יָפֶה," הוּא אָמַר. "עַכְשָׁו עוֹד שִׁשָּׁה."', '« yafé, » hou amar. « akhshav od shisha. »', '« Bien », a-t-il dit. « Maintenant encore six. »'],
        ['אַחֲרֵי שָׁעָה נָסַעְתִּי סִיבוּב שָׁלֵם בַּחֶנְיוֹן.', 'akharei shaa nassati sivouv shalem bakhenyon.', 'Au bout d’une heure j’ai fait un tour complet du parking.'],
        ['שָׁאַלְתִּי אוֹתוֹ אִם יֵשׁ לוֹ תַּלְמִידִים מְבֻגָּרִים כָּמוֹנִי.', 'shaalti oto im yesh lo talmidim mevougarim kamoni.', 'Je lui ai demandé s’il avait des élèves âgés comme moi.'],
        ['הוּא צָחַק וְאָמַר שֶׁהַתַּלְמִידָה הֲכִי מְבֻגֶּרֶת שֶׁלּוֹ הָיְתָה בַּת שִׁבְעִים וְאַחַת.', 'hou tsakhak veamar shehatalmida haki mevouguéret sheló hayta bat shivim veakhat.', 'Il a ri et a dit que son élève la plus âgée avait soixante et onze ans.'],
        ['"וְהִיא עָבְרָה?" שָׁאַלְתִּי.', '« vehi avra ? » shaalti.', '« Et elle a réussi ? » ai-je demandé.'],
        ['"בַּפַּעַם הָרְבִיעִית," הוּא אָמַר, כְּאִלּוּ זֶה דָּבָר רָגִיל.', '« bapaam harevi-it, » hou amar, keilou zé davar raguil.', '« À la quatrième fois », a-t-il dit, comme si c’était normal.'],
        ['זֶה לֹא הִרְגִּיעַ אוֹתִי בִּכְלָל.', 'zé lo hirguia oti bikhlal.', 'Ça ne m’a pas rassurée du tout.'],
        ['בַּדֶּרֶךְ חֲזָרָה הוּא שָׁאַל אוֹתִי לָמָּה אֲנִי לוֹמֶדֶת עַכְשָׁו.', 'badérekh khazara hou shaal oti lama ani lomédet akhshav.', 'Sur le chemin du retour il m’a demandé pourquoi j’apprenais maintenant.'],
        ['אָמַרְתִּי שֶׁהַבַּת שֶׁלִּי שִׁלְּמָה וְשֶׁחֲבָל לְבַזְבֵּז.', 'amarti shehabat sheli shilma veshekhaval levazbez.', 'J’ai dit que ma fille avait payé et que ce serait dommage de gâcher.'],
        ['הוּא לֹא אָמַר כְּלוּם, אֲבָל הִסְתַּכֵּל עָלַי בַּמַּרְאָה.', 'hou lo amar kloum, aval histakel alai bamara.', 'Il n’a rien dit, mais il m’a regardée dans le rétroviseur.'],
        ['הֵבַנְתִּי שֶׁהוּא יוֹדֵעַ שֶׁזֹּאת לֹא הַסִּבָּה הָאֲמִתִּית.', 'hevanti shehou yodéa shezot lo hasiba haamitit.', 'J’ai compris qu’il savait que ce n’était pas la vraie raison.'],
        ['גַּם אֲנִי יָדַעְתִּי, אֲבָל לֹא הָיִיתִי מוּכָנָה לְהַגִּיד אוֹתָהּ.', 'gam ani yadati, aval lo hayiti moukhana lehaguid ota.', 'Moi aussi je le savais, mais je n’étais pas prête à la dire.']
      ],
      quiz: [
        { q: 'Où habite Sami ?', opts: ['À Jaffa', 'À Rishon LeZion', 'À Tibériade'], a: 0 },
        { q: 'Quel âge avait son élève la plus âgée ?', opts: ['Soixante et onze ans', 'Cinquante-deux ans', 'Quatre-vingts ans'], a: 0 },
        { q: 'Quelle raison Dalia donne-t-elle pour apprendre ?', opts: ['Sa fille a payé, ce serait dommage de gâcher', 'Elle veut travailler plus loin', 'Elle veut vendre la voiture'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'Parce que j’ai peur', titreHe: 'כִּי אֲנִי פּוֹחֶדֶת',
      phrases: [
        ['בַּשִּׁעוּר הָרְבִיעִי יָצָאנוּ לָרְחוֹב בַּפַּעַם הָרִאשׁוֹנָה.', 'bashiour harevi-i yatsanou larkhov bapaam harishona.', 'À la quatrième leçon nous sommes sortis dans la rue pour la première fois.'],
        ['הָיָה יוֹם שֵׁנִי בַּבֹּקֶר, כִּי בַּבֹּקֶר יֵשׁ פָּחוֹת מְכוֹנִיּוֹת.', 'haya yom sheni baboker, ki baboker yesh pakhot mekhoniyot.', 'C’était un lundi matin, parce que le matin il y a moins de voitures.'],
        ['נָסַעְנוּ בִּרְחוֹב קָטָן, לְיַד בֵּית הַסֵּפֶר שֶׁבּוֹ אֲנִי עוֹבֶדֶת.', 'nassanou birkhov katan, leyad beit haséfer shebo ani ovédet.', 'Nous avons roulé dans une petite rue, à côté de l’école où je travaille.'],
        ['כְּשֶׁהִגַּעְנוּ לָרַמְזוֹר, עָצַרְתִּי חָזָק מִדַּי.', 'kshehigaanou laramzor, atsarti khazak miday.', 'Quand nous sommes arrivés au feu, j’ai freiné trop fort.'],
        ['הַתִּיק שֶׁל סָמִי נָפַל מֵהַכִּסֵּא.', 'hatik shel Sami nafal mehakissé.', 'Le sac de Sami est tombé du siège.'],
        ['הוּא הֵרִים אוֹתוֹ וְלֹא אָמַר מִלָּה.', 'hou herim oto veló amar mila.', 'Il l’a ramassé et n’a pas dit un mot.'],
        ['מְכוֹנִית מֵאָחוֹר צָפְרָה לִי פַּעֲמַיִם.', 'mkhonit meakhor tsafra li paamayim.', 'Une voiture derrière m’a klaxonné deux fois.'],
        ['הִתְחַלְתִּי לִבְכּוֹת בִּזְמַן שֶׁהָאוֹר הָיָה עוֹד אָדֹם.', 'hitkhalti livkot bizman shehaor haya od adom.', 'J’ai commencé à pleurer pendant que le feu était encore rouge.'],
        ['סָמִי אָמַר: "תִּסְעִי לַצַּד וְתַעַצְרִי. אֵין מַהֵר."', 'Sami amar : « tis-i latsad vetaatsri. ein maher. »', 'Sami a dit : « Mettez-vous sur le côté et arrêtez-vous. Rien ne presse. »'],
        ['עָצַרְתִּי וְכִבִּיתִי אֶת הַמָּנוֹעַ.', 'atsarti vekhibiti et hamanoa.', 'Je me suis arrêtée et j’ai coupé le moteur.'],
        ['"אֲנִי לֹא יְכוֹלָה," אָמַרְתִּי. "אֲנִי מְבֻגֶּרֶת מִדַּי."', '« ani lo yekhola, » amarti. « ani mevouguéret miday. »', '« Je ne peux pas », ai-je dit. « Je suis trop vieille. »'],
        ['"זֶה לֹא בִּגְלַל הַגִּיל," הוּא אָמַר.', '« zé lo biglal haguil, » hou amar.', '« Ce n’est pas à cause de l’âge », a-t-il dit.'],
        ['"אָז בִּגְלַל מָה?"', '« az biglal ma ? »', '« Alors à cause de quoi ? »'],
        ['"אַתְּ לֹא מְפַחֶדֶת מֵהַמְּכוֹנִית. אַתְּ מְפַחֶדֶת מִמַּשֶּׁהוּ אַחֵר."', '« at lo mefakhédet mehamkhonit. at mefakhédet mimashéhou akher. »', '« Vous n’avez pas peur de la voiture. Vous avez peur d’autre chose. »'],
        ['יָשַׁבְנוּ בְּשֶׁקֶט חָמֵשׁ דַּקּוֹת.', 'yashavnou beshéket khamesh dakot.', 'Nous sommes restés silencieux cinq minutes.'],
        ['אַחַר כָּךְ אָמַרְתִּי: "מֹשֶׁה מֵת בִּמְכוֹנִית."', 'akhar kakh amarti : « Moshé met bimkhonit. »', 'Puis j’ai dit : « Moshé est mort dans une voiture. »'],
        ['"אֲנִי יוֹדֵעַ," הוּא אָמַר. "יַרְדֵּן סִפְּרָה לִי בַּטֶּלֶפוֹן."', '« ani yodéa, » hou amar. « Yarden sipra li batélefon. »', '« Je sais », a-t-il dit. « Yarden me l’a dit au téléphone. »'],
        ['הִסְתַּכַּלְתִּי עָלָיו וְלֹא יָדַעְתִּי אִם אֲנִי כּוֹעֶסֶת.', 'histakalti alav veló yadati im ani koésset.', 'Je l’ai regardé et je ne savais pas si j’étais en colère.'],
        ['"אִם תִּרְצִי, נַפְסִיק הַיּוֹם," הוּא אָמַר.', '« im tirtsi, nafsik hayom, » hou amar.', '« Si vous voulez, on arrête pour aujourd’hui », a-t-il dit.'],
        ['הִדְלַקְתִּי אֶת הַמָּנוֹעַ וְנָסַעְתִּי עוֹד שְׁנֵי רְחוֹבוֹת.', 'hidlakti et hamanoa venassati od shnei rkhovot.', 'J’ai démarré le moteur et j’ai roulé encore deux rues.']
      ],
      quiz: [
        { q: 'Que se passe-t-il au feu rouge ?', opts: ['Elle freine trop fort et pleure', 'Elle cale', 'Elle grille le feu'], a: 0 },
        { q: 'De quoi Dalia a-t-elle vraiment peur ?', opts: ['Moshé est mort dans une voiture', 'De conduire la nuit', 'De l’examen'], a: 0 },
        { q: 'Comment finit la leçon ?', opts: ['Elle redémarre et roule deux rues de plus', 'Elle rentre à pied', 'Sami la ramène'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'Quand Moshé conduisait', titreHe: 'כְּשֶׁמֹּשֶׁה נָהַג',
      phrases: [
        ['מֹשֶׁה אָהַב לִנְהֹג יוֹתֵר מִכָּל דָּבָר אַחֵר.', 'Moshé ahav linhog yoter mikol davar akher.', 'Moshé aimait conduire plus que tout.'],
        ['בְּכָל שַׁבָּת הוּא אָמַר: "בּוֹאִי נֵצֵא, בְּלִי מַטָּרָה."', 'bekhol Shabat hou amar : « boi netsé, bli matara. »', 'Chaque samedi il disait : « Allons-y, sans but. »'],
        ['נָסַעְנוּ לְכָל מָקוֹם שֶׁהָיָה בּוֹ כְּבִישׁ.', 'nassanou lekhol makom shehaya bo kvish.', 'Nous allions partout où il y avait une route.'],
        ['הוּא יָדַע אֶת כָּל הַדְּרָכִים הַקְּטַנּוֹת בֵּין הַכְּפָרִים.', 'hou yada et kol hadrakhim haktanot bein hakfarim.', 'Il connaissait toutes les petites routes entre les villages.'],
        ['כְּשֶׁהַיְּלָדִים הָיוּ קְטַנִּים, הוּא נָסַע לְאַט בִּגְלָלָם.', 'kshehayeladim hayou ktanim, hou nassa leat biglalam.', 'Quand les enfants étaient petits, il roulait lentement à cause d’eux.'],
        ['אַחֲרֵי שֶׁהֵם עָזְבוּ אֶת הַבַּיִת, הוּא נָסַע מַהֵר יוֹתֵר.', 'akharei shehem azvou et habayit, hou nassa maher yoter.', 'Après qu’ils ont quitté la maison, il roulait plus vite.'],
        ['אָמַרְתִּי לוֹ עַל זֶה הַרְבֵּה פְּעָמִים.', 'amarti lo al zé harbé peamim.', 'Je le lui ai dit beaucoup de fois.'],
        ['הוּא צָחַק וְאָמַר שֶׁאֲנִי דּוֹאֶגֶת יוֹתֵר מִדַּי.', 'hou tsakhak veamar sheani doéguet yoter miday.', 'Il riait et disait que je m’inquiétais trop.'],
        ['בְּאוֹקְטוֹבֶּר הוּא נָסַע לְבַד לִקְנוֹת צֶבַע בְּחוֹלוֹן.', 'beoktober hou nassa levad liknot tséva beKholon.', 'En octobre il est parti seul acheter de la peinture à Holon.'],
        ['זֶה הָיָה יוֹם שְׁלִישִׁי בָּעֶרֶב, וְיָרַד גֶּשֶׁם חָזָק.', 'zé haya yom shlishi baérev, veyarad guéshem khazak.', 'C’était un mardi soir, et il pleuvait fort.'],
        ['הוּא לֹא חָזַר, וּבְאַחַת עֶשְׂרֵה הִתְקַשְּׁרוּ אֵלַי.', 'hou lo khazar, ouveakhat esré hitkashrou elai.', 'Il n’est pas revenu, et à onze heures on m’a appelée.'],
        ['אָמְרוּ לִי שֶׁהָיְתָה תְּאוּנָה בַּכְּבִישׁ הַיָּשָׁן.', 'amrou li shehayta teouna bakvish hayashan.', 'On m’a dit qu’il y avait eu un accident sur l’ancienne route.'],
        ['לֹא יָכֹלְתִּי לִנְסֹעַ לְשָׁם, כִּי אֵין לִי רִשָּׁיוֹן.', 'lo yakholti linsoa lesham, ki ein li rishayon.', 'Je n’ai pas pu y aller, parce que je n’ai pas le permis.'],
        ['חִכִּיתִי בַּדִּירָה עַד שֶׁהַשְּׁכֵן מֵהַקּוֹמָה הָרִאשׁוֹנָה לָקַח אוֹתִי.', 'khikiti badira ad shehashakhen mehakoma harishona lakakh oti.', 'J’ai attendu dans l’appartement jusqu’à ce que le voisin du premier m’emmène.'],
        ['הִגַּעְנוּ לְבֵית הַחוֹלִים אַחֲרֵי שָׁעָה וָרֶבַע.', 'higaanou leveit hakholim akharei shaa varéva.', 'Nous sommes arrivés à l’hôpital au bout d’une heure et quart.'],
        ['זֶה הָיָה מְאֻחָר מִדַּי.', 'zé haya meoukhar miday.', 'C’était trop tard.'],
        ['כָּל הַשָּׁנָה הָרִאשׁוֹנָה חָשַׁבְתִּי עַל הַשָּׁעָה וָרֶבַע הַזֹּאת.', 'kol hashana harishona khashavti al hashaa varéva hazot.', 'Toute la première année j’ai pensé à cette heure et quart.'],
        ['חָשַׁבְתִּי שֶׁאִם הָיָה לִי רִשָּׁיוֹן, הָיִיתִי מַגִּיעָה בִּזְמַן.', 'khashavti sheim haya li rishayon, hayiti maguia bizman.', 'Je me disais que si j’avais eu le permis, je serais arrivée à temps.'],
        ['הָרוֹפְאִים אָמְרוּ שֶׁזֶּה לֹא הָיָה מְשַׁנֶּה כְּלוּם.', 'harofim amrou shezé lo haya meshané kloum.', 'Les médecins ont dit que ça n’aurait rien changé.'],
        ['הֵם צוֹדְקִים, וַאֲנִי עֲדַיִן חוֹשֶׁבֶת עַל זֶה.', 'hem tsodkim, vaani adayin khoshévet al zé.', 'Ils ont raison, et j’y pense encore.']
      ],
      quiz: [
        { q: 'Que faisaient Dalia et Moshé le samedi ?', opts: ['Ils roulaient sans but', 'Ils restaient à la maison', 'Ils allaient à la mer'], a: 0 },
        { q: 'Pourquoi Dalia n’a-t-elle pas pu aller à l’hôpital seule ?', opts: ['Elle n’a pas le permis', 'Il pleuvait trop', 'La voiture était cassée'], a: 0 },
        { q: 'Qu’ont dit les médecins ?', opts: ['Que ça n’aurait rien changé', 'Qu’il fallait venir plus tôt', 'Qu’ils ne savaient pas'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'Le premier examen', titreHe: 'הַמִּבְחָן הָרִאשׁוֹן',
      phrases: [
        ['אַחֲרֵי עֶשְׂרִים וּשְׁנַיִם שִׁעוּרִים סָמִי אָמַר שֶׁאֲנִי מוּכָנָה.', 'akharei esrim oushnayim shiourim Sami amar sheani moukhana.', 'Après vingt-deux leçons, Sami a dit que j’étais prête.'],
        ['קָנִיתִי עוֹד שְׁנֵים עָשָׂר שִׁעוּרִים אַחֲרֵי שֶׁנִּגְמְרוּ הָעֲשָׂרָה.', 'kaniti od shneim asar shiourim akharei sheniguemrou haassara.', 'J’ai acheté douze leçons de plus après que les dix se sont terminées.'],
        ['הַמִּבְחָן הָיָה בְּיוֹם רְבִיעִי בִּשְׁמוֹנֶה וְחֵצִי בַּבֹּקֶר.', 'hamivkhan haya beyom revii bishmoné vakhétsi baboker.', 'L’examen était un mercredi à huit heures et demie du matin.'],
        ['לֹא יָשַׁנְתִּי בַּלַּיְלָה שֶׁלִּפְנֵי.', 'lo yashanti balayla shelifnei.', 'Je n’ai pas dormi la nuit d’avant.'],
        ['קַמְתִּי בְּחָמֵשׁ וְשָׁתִיתִי שָׁלוֹשׁ כּוֹסוֹת קָפֶה.', 'kamti bekhamesh veshatiti shalosh kossot kafé.', 'Je me suis levée à cinq heures et j’ai bu trois tasses de café.'],
        ['זֶה הָיָה טָעוּת, כִּי אַחַר כָּךְ הַיָּדַיִם שֶׁלִּי רָעֲדוּ.', 'zé haya taout, ki akhar kakh hayadayim sheli raadou.', 'C’était une erreur, parce qu’après mes mains tremblaient.'],
        ['הַבּוֹחֵן הָיָה בָּחוּר צָעִיר, אוּלַי בֶּן שְׁלוֹשִׁים.', 'habokhen haya bakhour tsair, oulai ben shloshim.', 'L’examinateur était un jeune homme, peut-être trente ans.'],
        ['הוּא יָשַׁב מֵאָחוֹר וְכָתַב מַשֶּׁהוּ לִפְנֵי שֶׁהִתְחַלְנוּ.', 'hou yashav meakhor vekhatav mashéhou lifnei shehitkhalnou.', 'Il s’est assis derrière et a écrit quelque chose avant que nous commencions.'],
        ['יָצָאנוּ מֵהַחֶנְיוֹן, וְהַכֹּל הָיָה בְּסֵדֶר בְּמֶשֶׁךְ עֶשֶׂר דַּקּוֹת.', 'yatsanou mehakhenyon, vehakol haya beséder bemeshekh éser dakot.', 'Nous sommes sortis du parking, et tout allait bien pendant dix minutes.'],
        ['אַחַר כָּךְ הוּא בִּקֵּשׁ שֶׁאֶכָּנֵס לִכְבִישׁ רָאשִׁי.', 'akhar kakh hou bikesh sheekanes likhvish rashi.', 'Puis il m’a demandé de m’engager sur une grande route.'],
        ['חִכִּיתִי יוֹתֵר מִדַּי זְמַן, כִּי רָצִיתִי שֶׁהַכְּבִישׁ יִהְיֶה רֵיק לְגַמְרֵי.', 'khikiti yoter miday zman, ki ratsiti shehakvish yihyé reik legamrei.', 'J’ai attendu trop longtemps, parce que je voulais que la route soit complètement vide.'],
        ['אֲנָשִׁים מֵאָחוֹר צָפְרוּ, וְאָז נִכְנַסְתִּי מַהֵר מִדַּי.', 'anashim meakhor tsafrou, veaz nikhnasti maher miday.', 'Les gens derrière ont klaxonné, et alors je me suis engagée trop vite.'],
        ['מְכוֹנִית מִשְׂמֹאל בָּלְמָה חָזָק.', 'mkhonit mismol balma khazak.', 'Une voiture à gauche a freiné fort.'],
        ['הַבּוֹחֵן אָמַר מִלָּה אַחַת: "תַּעַצְרִי."', 'habokhen amar mila akhat : « taatsri. »', 'L’examinateur a dit un mot : « Arrêtez-vous. »'],
        ['נָסַעְנוּ חֲזָרָה בְּשֶׁקֶט, וְהוּא נָהַג.', 'nassanou khazara beshéket, vehou nahag.', 'Nous sommes rentrés en silence, et c’est lui qui conduisait.'],
        ['כְּשֶׁיָּצָאתִי מֵהַמְּכוֹנִית, סָמִי חִכָּה לִי בַּחוּץ.', 'kshe-yatsati mehamkhonit, Sami khika li bakhouts.', 'En sortant de la voiture, Sami m’attendait dehors.'],
        ['"אָמַרְתִּי לְךָ שֶׁאֲנִי מְבֻגֶּרֶת מִדַּי," אָמַרְתִּי לוֹ.', '« amarti lekha sheani mevouguéret miday, » amarti lo.', '« Je vous avais dit que j’étais trop vieille », lui ai-je dit.'],
        ['"אָמַרְתְּ," הוּא עָנָה. "וְזֶה עֲדַיִן לֹא נָכוֹן."', '« amart, » hou ana. « vezé adayin lo nakhon. »', '« Vous l’avez dit », a-t-il répondu. « Et ce n’est toujours pas vrai. »'],
        ['בָּאוֹטוֹבּוּס הַבַּיְתָה לֹא בָּכִיתִי.', 'baotobous habayta lo bakhiti.', 'Dans le bus du retour je n’ai pas pleuré.'],
        ['בַּבַּיִת, כְּשֶׁסָּגַרְתִּי אֶת הַדֶּלֶת, כֵּן.', 'babayit, kshessagarti et hadélet, ken.', 'À la maison, quand j’ai fermé la porte, si.']
      ],
      quiz: [
        { q: 'Pourquoi les mains de Dalia tremblent-elles ?', opts: ['Elle a bu trois cafés', 'Il fait froid', 'Elle n’a pas mangé'], a: 0 },
        { q: 'Quelle erreur fait-elle à l’examen ?', opts: ['Elle attend trop, puis s’engage trop vite', 'Elle grille un feu', 'Elle roule trop lentement'], a: 0 },
        { q: 'Que lui répond Sami ?', opts: ['Qu’il n’est toujours pas vrai qu’elle soit trop vieille', 'Qu’elle devrait arrêter', 'Qu’il faut vingt leçons de plus'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'Ma fille se fâche', titreHe: 'הַבַּת שֶׁלִּי כּוֹעֶסֶת',
      phrases: [
        ['יַרְדֵּן בָּאָה בְּשַׁבָּת, כְּמוֹ כָּל שָׁבוּעַ.', 'Yarden baa beShabat, kmo kol shavoua.', 'Yarden est venue samedi, comme chaque semaine.'],
        ['הִיא שָׁאֲלָה אֵיךְ הָיָה הַמִּבְחָן.', 'hi shaala eikh haya hamivkhan.', 'Elle a demandé comment s’était passé l’examen.'],
        ['אָמַרְתִּי שֶׁנִּכְשַׁלְתִּי וְשֶׁאֲנִי לֹא מַמְשִׁיכָה.', 'amarti sheniKhshalti veshe-ani lo mamshikha.', 'J’ai dit que j’avais échoué et que je ne continuais pas.'],
        ['הִיא הִנִּיחָה אֶת הַמַּזְלֵג וְהִסְתַּכְּלָה עָלַי.', 'hi hinikha et hamazleg vehistakla alai.', 'Elle a posé sa fourchette et m’a regardée.'],
        ['"אַתְּ תַּמְשִׁיכִי," הִיא אָמְרָה.', '« at tamshikhi, » hi amra.', '« Tu vas continuer », a-t-elle dit.'],
        ['"אַל תְּדַבְּרִי אֵלַי כָּכָה," אָמַרְתִּי.', '« al tedabri elai kakha, » amarti.', '« Ne me parle pas comme ça », ai-je dit.'],
        ['"אָז אַל תְּדַבְּרִי אֵלַי כְּאִלּוּ הַחַיִּים שֶׁלָּךְ נִגְמְרוּ."', '« az al tedabri elai keilou hakhayim shelakh niguemrou. »', '« Alors ne me parle pas comme si ta vie était finie. »'],
        ['זֶה הָיָה הַמִּשְׁפָּט הֲכִי קָשֶׁה שֶׁהִיא אָמְרָה לִי אֵי פַּעַם.', 'zé haya hamishpat hakhi kashé shehi amra li ei paam.', 'C’est la phrase la plus dure qu’elle m’ait jamais dite.'],
        ['רָצִיתִי לַעֲנוֹת, אֲבָל לֹא מָצָאתִי מִלִּים.', 'ratsiti laanot, aval lo matsati milim.', 'J’ai voulu répondre, mais je n’ai pas trouvé les mots.'],
        ['"כָּל שָׁבוּעַ אֲנִי בָּאָה לְפֹה," הִיא אָמְרָה.', '« kol shavoua ani baa lefo, » hi amra.', '« Chaque semaine je viens ici », a-t-elle dit.'],
        ['"וְכָל שָׁבוּעַ אַתְּ יוֹשֶׁבֶת בְּאוֹתוֹ כִּסֵּא, לְיַד אוֹתוֹ חַלּוֹן."', '« vekhol shavoua at yoshévet beoto kissé, leyad oto khalon. »', '« Et chaque semaine tu es assise sur la même chaise, près de la même fenêtre. »'],
        ['"אַתְּ מִסְתַּכֶּלֶת עַל הַמְּכוֹנִית שֶׁלּוֹ כָּל בֹּקֶר, נָכוֹן?"', '« at mistakélet al hamkhonit sheló kol boker, nakhon ? »', '« Tu regardes sa voiture tous les matins, c’est ça ? »'],
        ['לֹא עָנִיתִי, וְזֹאת הָיְתָה תְּשׁוּבָה.', 'lo aniti, vezot hayta tshouva.', 'Je n’ai pas répondu, et c’était une réponse.'],
        ['"אַבָּא הָיָה אוֹמֵר לָךְ אֶת אוֹתוֹ דָּבָר," הִיא אָמְרָה בְּשֶׁקֶט.', '« aba haya omer lakh et oto davar, » hi amra beshéket.', '« Papa te dirait la même chose », a-t-elle dit doucement.'],
        ['זֶה נָכוֹן. הוּא הָיָה אוֹמֵר אֶת זֶה בְּקוֹל רָם יוֹתֵר.', 'zé nakhon. hou haya omer et zé bekol ram yoter.', 'C’est vrai. Il l’aurait dit plus fort.'],
        ['אַחֲרֵי שֶׁהִיא הָלְכָה, יָשַׁבְתִּי עוֹד שָׁעָה לְיַד הַחַלּוֹן.', 'akharei shehi halkha, yashavti od shaa leyad hakhalon.', 'Après qu’elle est partie, je suis restée assise une heure de plus près de la fenêtre.'],
        ['אַחַר כָּךְ לָקַחְתִּי אֶת הַטֶּלֶפוֹן וְהִתְקַשַּׁרְתִּי לְסָמִי.', 'akhar kakh lakakhti et hatélefon vehitkasharti leSami.', 'Puis j’ai pris le téléphone et j’ai appelé Sami.'],
        ['הוּא עָנָה אַחֲרֵי צִלְצוּל אֶחָד, כְּאִלּוּ חִכָּה.', 'hou ana akharei tsiltsoul ekhad, keilou khika.', 'Il a répondu après une sonnerie, comme s’il attendait.'],
        ['"יוֹם שְׁלִישִׁי בְּאַרְבַּע?" הוּא שָׁאַל.', '« yom shlishi bearba ? » hou shaal.', '« Mardi à quatre heures ? » a-t-il demandé.'],
        ['"כֵּן," אָמַרְתִּי.', '« ken, » amarti.', '« Oui », ai-je dit.']
      ],
      quiz: [
        { q: 'Que dit Yarden de plus dur à sa mère ?', opts: ['De ne pas parler comme si sa vie était finie', 'Qu’elle conduit mal', 'Qu’elle doit vendre la voiture'], a: 0 },
        { q: 'Que fait Dalia tous les matins ?', opts: ['Elle regarde la voiture de Moshé par la fenêtre', 'Elle prend le bus très tôt', 'Elle appelle sa fille'], a: 0 },
        { q: 'Que fait Dalia après le départ de Yarden ?', opts: ['Elle appelle Sami', 'Elle jette les clés', 'Elle écrit à sa fille'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Le deuxième examen', titreHe: 'הַמִּבְחָן הַשֵּׁנִי',
      phrases: [
        ['בֵּין הַמִּבְחָן הָרִאשׁוֹן לַשֵּׁנִי עָבְרוּ שְׁלוֹשָׁה חֳדָשִׁים.', 'bein hamivkhan harishon lasheni avrou shlosha khodashim.', 'Entre le premier examen et le deuxième, trois mois ont passé.'],
        ['בַּחֳדָשִׁים הָאֵלֶּה נָסַעְנוּ בְּכָל סוּג שֶׁל כְּבִישׁ.', 'bakhodashim haélé nassanou bekhol soug shel kvish.', 'Pendant ces mois nous avons roulé sur toutes sortes de routes.'],
        ['נָסַעְנוּ בַּלַּיְלָה, בַּגֶּשֶׁם, וּבַשָּׁעָה הֲכִי עֲמוּסָה.', 'nassanou balayla, bagéshem, ouvashaa hakhi amoussa.', 'Nous avons roulé la nuit, sous la pluie, et à l’heure la plus chargée.'],
        ['סָמִי אָמַר שֶׁאִם אֲנִי יְכוֹלָה בַּגֶּשֶׁם, אֲנִי יְכוֹלָה בַּכֹּל.', 'Sami amar sheim ani yekhola bagéshem, ani yekhola bakol.', 'Sami a dit que si je pouvais sous la pluie, je pouvais tout.'],
        ['פַּעַם אַחַת נָסַעְנוּ בַּכְּבִישׁ הַיָּשָׁן, לְיַד חוֹלוֹן.', 'paam akhat nassanou bakvish hayashan, leyad Kholon.', 'Une fois nous avons roulé sur l’ancienne route, près de Holon.'],
        ['הוּא לֹא אָמַר לִי לְאָן אֲנַחְנוּ נוֹסְעִים עַד שֶׁהִגַּעְנוּ.', 'hou lo amar li lean anakhnou nossim ad shehigaanou.', 'Il ne m’a pas dit où nous allions avant que nous y soyons.'],
        ['כְּשֶׁהֵבַנְתִּי אֵיפֹה אֲנַחְנוּ, רָצִיתִי לַעֲצֹר.', 'kshehevanti eifo anakhnou, ratsiti laatsor.', 'Quand j’ai compris où nous étions, j’ai voulu m’arrêter.'],
        ['"אַל תַּעַצְרִי," הוּא אָמַר. "תַּמְשִׁיכִי עַד הָרַמְזוֹר."', '« al taatsri, » hou amar. « tamshikhi ad haramzor. »', '« Ne vous arrêtez pas », a-t-il dit. « Continuez jusqu’au feu. »'],
        ['נָסַעְתִּי אֶת הַקִּילוֹמֶטֶר הַזֶּה בְּלִי לִנְשֹׁם כִּמְעַט.', 'nassati et hakilométer hazé bli linshom kimat.', 'J’ai roulé ce kilomètre presque sans respirer.'],
        ['אַחֲרֵי הָרַמְזוֹר הוּא אָמַר: "עַכְשָׁו זֶה סְתָם כְּבִישׁ."', 'akharei haramzor hou amar : « akhshav zé stam kvish. »', 'Après le feu il a dit : « Maintenant ce n’est qu’une route. »'],
        ['הַמִּבְחָן הַשֵּׁנִי הָיָה בְּיוֹם שֵׁנִי בְּאֶחָד עָשָׂר.', 'hamivkhan hasheni haya beyom sheni beakhad asar.', 'Le deuxième examen était un lundi à onze heures.'],
        ['הַפַּעַם לֹא שָׁתִיתִי קָפֶה בִּכְלָל.', 'hapaam lo shatiti kafé bikhlal.', 'Cette fois je n’ai pas bu de café du tout.'],
        ['הַבּוֹחֶנֶת הָיְתָה אִשָּׁה בַּת חֲמִשִּׁים בְּעֵרֶךְ.', 'habokhénet hayta isha bat khamishim beérekh.', 'L’examinatrice était une femme d’une cinquantaine d’années.'],
        ['לִפְנֵי שֶׁהִתְחַלְנוּ הִיא אָמְרָה: "קְחִי אֶת הַזְּמַן שֶׁלָּךְ."', 'lifnei shehitkhalnou hi amra : « kekhi et hazman shelakh. »', 'Avant de commencer elle a dit : « Prenez votre temps. »'],
        ['נָסַעְנוּ עֶשְׂרִים וְחָמֵשׁ דַּקּוֹת.', 'nassanou esrim vekhamesh dakot.', 'Nous avons roulé vingt-cinq minutes.'],
        ['חָנִיתִי בֵּין שְׁתֵּי מְכוֹנִיּוֹת בְּשָׁלוֹשׁ תְּנוּעוֹת.', 'khaniti bein shtei mekhoniyot beshalosh tnouot.', 'Je me suis garée entre deux voitures en trois manœuvres.'],
        ['כְּשֶׁחָזַרְנוּ לַחֶנְיוֹן, הִיא כָּתְבָה שְׁתֵּי דַּקּוֹת בְּלִי לְהַגִּיד כְּלוּם.', 'kshekhazarnou lakhenyon, hi katva shtei dakot bli lehaguid kloum.', 'Quand nous sommes revenues au parking, elle a écrit deux minutes sans rien dire.'],
        ['אַחַר כָּךְ הִיא הֵרִימָה אֶת הָרֹאשׁ וְאָמְרָה: "עָבַרְתְּ."', 'akhar kakh hi herima et harosh veamra : « avart. »', 'Puis elle a levé la tête et a dit : « Vous avez réussi. »'],
        ['לֹא הֵבַנְתִּי אֶת הַמִּלָּה בַּפַּעַם הָרִאשׁוֹנָה.', 'lo hevanti et hamila bapaam harishona.', 'Je n’ai pas compris le mot la première fois.'],
        ['הִיא אָמְרָה אוֹתָהּ שׁוּב, וְאָז הִתְחַלְתִּי לִצְחֹק.', 'hi amra ota shouv, veaz hitkhalti litskhok.', 'Elle l’a répété, et alors j’ai commencé à rire.']
      ],
      quiz: [
        { q: 'Où Sami emmène-t-il Dalia sans la prévenir ?', opts: ['Sur l’ancienne route près de Holon', 'À Tibériade', 'À Jaffa'], a: 0 },
        { q: 'Comment Dalia se gare-t-elle à l’examen ?', opts: ['Entre deux voitures en trois manœuvres', 'En marche arrière d’un coup', 'Elle ne se gare pas'], a: 0 },
        { q: 'Que dit l’examinatrice ?', opts: ['« Vous avez réussi »', '« Revenez dans trois mois »', 'Rien du tout'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Avant de monter', titreHe: 'לִפְנֵי שֶׁאֲנִי עוֹלָה',
      phrases: [
        ['קִבַּלְתִּי אֶת הָרִשָּׁיוֹן בַּדֹּאַר אַחֲרֵי שְׁבוּעַיִם.', 'kibalti et harishayon badoar akharei shvouayim.', 'J’ai reçu le permis par la poste au bout de deux semaines.'],
        ['זֶה כַּרְטִיס קָטָן מִפְּלַסְטִיק, עִם תְּמוּנָה לֹא יָפָה.', 'zé kartis katan miplastik, im tmouna lo yafa.', 'C’est une petite carte en plastique, avec une photo pas belle.'],
        ['שַׂמְתִּי אוֹתוֹ בָּאַרְנָק וְלֹא נָסַעְתִּי שְׁלוֹשָׁה שָׁבוּעוֹת.', 'samti oto baarnak veló nassati shlosha shavouot.', 'Je l’ai mis dans mon porte-monnaie et je n’ai pas conduit pendant trois semaines.'],
        ['כָּל בֹּקֶר אָמַרְתִּי לְעַצְמִי שֶׁמָּחָר אֲנִי יוֹרֶדֶת.', 'kol boker amarti leatsmi shemakhar ani yorédet.', 'Chaque matin je me disais que demain je descendrais.'],
        ['יַרְדֵּן לֹא אָמְרָה כְּלוּם, וְזֶה הָיָה גָּרוּעַ יוֹתֵר.', 'Yarden lo amra kloum, vezé haya garoua yoter.', 'Yarden n’a rien dit, et c’était pire.'],
        ['בְּיוֹם שִׁשִּׁי אֶחָד יָרַדְתִּי עִם הַמַּפְתֵּחַ בַּיָּד.', 'beyom shishi ekhad yaradti im hamaftéakh bayad.', 'Un vendredi je suis descendue avec la clé à la main.'],
        ['הַמְּכוֹנִית הָיְתָה מְלֻכְלֶכֶת מְאוֹד אַחֲרֵי שְׁנָתַיִם.', 'hamkhonit hayta meloukhlékhet meod akharei shnatayim.', 'La voiture était très sale après deux ans.'],
        ['פָּתַחְתִּי אֶת הַדֶּלֶת וְהָרֵיחַ בִּפְנִים הָיָה שֶׁלּוֹ.', 'patakhti et hadélet veharéakh bifnim haya sheló.', 'J’ai ouvert la portière et l’odeur dedans était la sienne.'],
        ['יָשַׁבְתִּי בַּכִּסֵּא שֶׁל הַנֶּהָג בַּפַּעַם הָרִאשׁוֹנָה בַּמְּכוֹנִית הַזֹּאת.', 'yashavti bakissé shel hanehag bapaam harishona bamkhonit hazot.', 'Je me suis assise à la place du conducteur pour la première fois dans cette voiture.'],
        ['הַכִּסֵּא הָיָה רָחוֹק מִדַּי, כִּי הוּא הָיָה גָּבוֹהַּ מִמֶּנִּי.', 'hakissé haya rakhok miday, ki hou haya gavoa miméni.', 'Le siège était trop loin, parce qu’il était plus grand que moi.'],
        ['כְּשֶׁהֵזַזְתִּי אוֹתוֹ קָדִימָה, זֶה הִרְגִּישׁ כְּמוֹ בְּגִידָה.', 'kshehezazti oto kadima, zé hirguish kmo beguida.', 'Quand je l’ai avancé, ça m’a fait l’effet d’une trahison.'],
        ['יָשַׁבְתִּי כָּכָה עֶשְׂרִים דַּקּוֹת בְּלִי לְהַדְלִיק.', 'yashavti kakha esrim dakot bli lehadlik.', 'Je suis restée assise comme ça vingt minutes sans démarrer.'],
        ['בְּתָא הַכְּפָפוֹת מָצָאתִי מַפָּה יְשָׁנָה שֶׁל הַצָּפוֹן.', 'betá hakfafot matsati mapa yeshana shel hatsafon.', 'Dans la boîte à gants j’ai trouvé une vieille carte du nord.'],
        ['עָלֶיהָ הָיוּ קַוִּים בְּעֵט כָּחֹל, בַּכְּתָב שֶׁלּוֹ.', 'aléha hayou kavim beet kakhol, baktav sheló.', 'Dessus il y avait des traits au stylo bleu, de son écriture.'],
        ['הוּא סִמֵּן דֶּרֶךְ קְטַנָּה מִצֶּמַח לִטְבֶרְיָה.', 'hou simen dérekh ktana miTsémakh liTveria.', 'Il avait marqué une petite route de Tsemah à Tibériade.'],
        ['דִּבַּרְנוּ עַל הַנְּסִיעָה הַזֹּאת הַרְבֵּה שָׁנִים וְלֹא נָסַעְנוּ.', 'dibarnou al hanssia hazot harbé shanim veló nassanou.', 'Nous avons parlé de ce voyage pendant des années et nous ne l’avons pas fait.'],
        ['קִפַּלְתִּי אֶת הַמַּפָּה וְשַׂמְתִּי אוֹתָהּ עַל הַכִּסֵּא שֶׁלְּיָדִי.', 'kipalti et hamapa vesamti ota al hakissé shelyadi.', 'J’ai plié la carte et je l’ai posée sur le siège à côté de moi.'],
        ['הִדְלַקְתִּי אֶת הַמָּנוֹעַ.', 'hidlakti et hamanoa.', 'J’ai démarré le moteur.'],
        ['נָסַעְתִּי סִיבוּב אֶחָד סְבִיב הַשְּׁכוּנָה, לְבַד.', 'nassati sivouv ekhad sviv hashkhouna, levad.', 'J’ai fait un tour du quartier, seule.'],
        ['כְּשֶׁחָזַרְתִּי לַחֲנָיָה, חָנִיתִי בְּדִיּוּק בְּאוֹתוֹ מָקוֹם.', 'kshekhazarti lakhanaya, khaniti bediyouk beoto makom.', 'En revenant au parking, je me suis garée exactement à la même place.']
      ],
      quiz: [
        { q: 'Combien de temps Dalia attend-elle avant de conduire ?', opts: ['Trois semaines', 'Trois jours', 'Trois mois'], a: 0 },
        { q: 'Que trouve-t-elle dans la boîte à gants ?', opts: ['Une vieille carte du nord annotée par Moshé', 'Des lunettes', 'Un carnet'], a: 0 },
        { q: 'Que fait-elle à la fin du chapitre ?', opts: ['Un tour du quartier, seule', 'Elle part à Tibériade', 'Elle appelle sa fille'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'La route de Tibériade', titreHe: 'הַדֶּרֶךְ לִטְבֶרְיָה',
      phrases: [
        ['בְּיוּנִי נָסַעְתִּי צָפוֹנָה בַּפַּעַם הָרִאשׁוֹנָה.', 'beyouni nassati tsafona bapaam harishona.', 'En juin je suis allée vers le nord pour la première fois.'],
        ['יָצָאתִי בְּשֵׁשׁ בַּבֹּקֶר, כְּדֵי שֶׁהַכְּבִישׁ יִהְיֶה שָׁקֵט.', 'yatsati beshesh baboker, kedei shehakvish yihyé shaket.', 'Je suis partie à six heures du matin, pour que la route soit calme.'],
        ['יַרְדֵּן רָצְתָה לָבוֹא, אֲבָל אָמַרְתִּי לָהּ שֶׁלֹּא.', 'Yarden ratsta lavo, aval amarti la sheló.', 'Yarden voulait venir, mais je lui ai dit non.'],
        ['הַנְּסִיעָה לוֹקַחַת שָׁעָה וְאַרְבָּעִים, וְעָשִׂיתִי אוֹתָהּ בִּשְׁתַּיִם וָרֶבַע.', 'hanssia lokakhat shaa vearbaim, veassiti ota bishtayim varéva.', 'Le trajet prend une heure quarante, et je l’ai fait en deux heures et quart.'],
        ['עָצַרְתִּי שָׁלוֹשׁ פְּעָמִים, כָּל פַּעַם כְּשֶׁהִרְגַּשְׁתִּי שֶׁאֲנִי עֲיֵפָה.', 'atsarti shalosh peamim, kol paam kshehirgashti sheani ayefa.', 'Je me suis arrêtée trois fois, chaque fois que je me sentais fatiguée.'],
        ['בַּתַּחֲנָה הָרִאשׁוֹנָה שָׁתִיתִי קָפֶה וְהִתְקַשַּׁרְתִּי לְסָמִי.', 'batakhana harishona shatiti kafé vehitkasharti leSami.', 'À la première station j’ai bu un café et j’ai appelé Sami.'],
        ['"אֲנִי בַּכְּבִישׁ שֵׁשׁ," אָמַרְתִּי לוֹ.', '« ani bakvish shesh, » amarti lo.', '« Je suis sur la route six », lui ai-je dit.'],
        ['הוּא שָׁתַק רֶגַע וְאָז אָמַר: "אָז תִּסְעִי. לָמָּה אַתְּ מְדַבֶּרֶת אִתִּי?"', 'hou shatak réga veaz amar : « az tis-i. lama at medabéret iti ? »', 'Il s’est tu un instant puis a dit : « Alors roulez. Pourquoi vous me parlez ? »'],
        ['הַדֶּרֶךְ הַקְּטַנָּה שֶׁמֹּשֶׁה סִמֵּן עוֹבֶרֶת בֵּין שָׂדוֹת.', 'hadérekh haktana sheMoshé simen ovéret bein sadot.', 'La petite route que Moshé avait marquée passe entre des champs.'],
        ['הִיא צָרָה, וְיֵשׁ בָּהּ הַרְבֵּה סִיבוּבִים.', 'hi tsara, veyesh ba harbé sivouvim.', 'Elle est étroite, et il y a beaucoup de virages.'],
        ['נָסַעְתִּי אַרְבָּעִים קִילוֹמֶטֶר לְשָׁעָה וְאִישׁ לֹא צָפַר לִי.', 'nassati arbaim kilométer leshaa veish lo tsafar li.', 'J’ai roulé à quarante à l’heure et personne ne m’a klaxonné.'],
        ['הַכִּנֶּרֶת נִרְאֵית פִּתְאוֹם, אַחֲרֵי סִיבוּב אֶחָד.', 'hakinéret nirét pitom, akharei sivouv ekhad.', 'Le lac de Tibériade apparaît d’un coup, après un virage.'],
        ['עָצַרְתִּי בַּצַּד וְיָשַׁבְתִּי בִּפְנִים עֶשֶׂר דַּקּוֹת.', 'atsarti batsad veyashavti bifnim éser dakot.', 'Je me suis arrêtée sur le côté et je suis restée dedans dix minutes.'],
        ['לֹא בָּכִיתִי, וְזֶה הִפְתִּיעַ אוֹתִי.', 'lo bakhiti, vezé hiftia oti.', 'Je n’ai pas pleuré, et ça m’a surprise.'],
        ['אָכַלְתִּי דָּגִים בְּמִסְעָדָה עַל הַמַּיִם, לְבַד, בִּשְׁתַּיִם עֶשְׂרֵה.', 'akhalti daguim bemisada al hamayim, levad, bishteim esré.', 'J’ai mangé du poisson dans un restaurant au bord de l’eau, seule, à midi.'],
        ['הַמֶּלְצָר שָׁאַל אִם אֲנִי מְחַכָּה לְמִישֶׁהוּ.', 'hameltsar shaal im ani mekhaka lemishéhou.', 'Le serveur m’a demandé si j’attendais quelqu’un.'],
        ['אָמַרְתִּי שֶׁלֹּא, וְזֶה הָיָה בְּסֵדֶר לְהַגִּיד.', 'amarti sheló, vezé haya beséder lehaguid.', 'J’ai dit non, et c’était bien de le dire.'],
        ['חָזַרְתִּי בְּאוֹתוֹ יוֹם וְהִגַּעְתִּי הַבַּיְתָה בְּשֶׁבַע.', 'khazarti beoto yom vehigati habayta beshéva.', 'Je suis rentrée le jour même et je suis arrivée à sept heures.'],
        ['שָׂמְתִּי אֶת הַמַּפָּה בְּתָא הַכְּפָפוֹת, בַּמָּקוֹם שֶׁבּוֹ הִיא הָיְתָה.', 'samti et hamapa betá hakfafot, bamakom shebo hi hayta.', 'J’ai remis la carte dans la boîte à gants, là où elle était.'],
        ['יֵשׁ עָלֶיהָ עוֹד הַרְבֵּה קַוִּים כְּחֻלִּים שֶׁלֹּא נָסַעְתִּי.', 'yesh aléha od harbé kavim kkhoulim sheló nassati.', 'Il y a encore dessus beaucoup de traits bleus que je n’ai pas roulés.']
      ],
      quiz: [
        { q: 'Pourquoi Dalia part-elle à six heures du matin ?', opts: ['Pour que la route soit calme', 'Pour arriver avant midi', 'Parce que Sami l’a dit'], a: 0 },
        { q: 'Que lui dit Sami au téléphone ?', opts: ['« Alors roulez. Pourquoi vous me parlez ? »', '« Faites demi-tour »', '« Bravo »'], a: 0 },
        { q: 'Comment finit le roman ?', opts: ['Il reste beaucoup de traits bleus qu’elle n’a pas roulés', 'Elle vend la voiture', 'Elle s’installe à Tibériade'], a: 0 }
      ]
    }
  ]
};
