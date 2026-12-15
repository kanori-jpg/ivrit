/* Onzième roman : « Le kiosque de la rue Hagefen » (הַקְּיוֹסְק בִּרְחוֹב הַגֶּפֶן), à Haïfa.
   Niveau A1 : phrases courtes, presque tout au présent. Son terrain de grammaire à lui :
   LES NOMBRES, L'HEURE, LES PRIX ET LES JOURS — כַּמָּה זֶה עוֹלֶה, שְׁנֵי שְׁקָלִים,
   בְּרֶבַע לְשֵׁשׁ, בְּשֶׁבַע וָחֵצִי, יוֹם רִאשׁוֹן, פַּעַם בְּשָׁבוּעַ, בְּגִיל שְׁתֵּים עֶשְׂרֵה.
   Dix chapitres de dix-huit phrases. Narratrice : une femme de cinquante-huit ans. */
const ROMAN11 = {
  id: 'kiosk',
  titre: 'Le kiosque de la rue Hagefen',
  titreHe: 'הַקְּיוֹסְק בִּרְחוֹב הַגֶּפֶן',
  em: '🥤',
  niveau: 'A1',
  accroche: 'Trente et un ans derrière le même comptoir, et tous les prix par cœur.',
  resume: "Ora ouvre son kiosque à six heures moins le quart, à Haïfa. Elle connaît l'heure qu'il est rien qu'en regardant qui entre. Puis un supermarché ouvre au bout de la rue, une lettre arrive de la mairie, et son fils sort une calculatrice.",
  chapitres: [
    {
      num: 1, titre: 'À six heures moins le quart', titreHe: 'בְּרֶבַע לְשֵׁשׁ',
      phrases: [
        ['שְׁמִי אוֹרָה. אֲנִי בַּת חֲמִשִּׁים וּשְׁמוֹנֶה.', 'shmi Ora. ani bat khamishim ushmoné.', "Je m'appelle Ora. J'ai cinquante-huit ans."],
        ['יֵשׁ לִי קְיוֹסְק בִּרְחוֹב הַגֶּפֶן, בְּחֵיפָה.', 'yesh li kiosk birkhov Hagéfen, beKheifa.', "J'ai un kiosque rue Hagefen, à Haïfa."],
        ['אֲנִי קָמָה כָּל בֹּקֶר בְּחָמֵשׁ.', 'ani kama kol boker bekhamesh.', 'Je me lève tous les matins à cinq heures.'],
        ['בְּרֶבַע לְשֵׁשׁ אֲנִי פּוֹתַחַת אֶת הַקְּיוֹסְק.', 'beréva leshesh ani potakhat et hakiosk.', "À six heures moins le quart, j'ouvre le kiosque."],
        ['הָרְחוֹב עוֹד רֵיק.', 'harkhov od reik.', 'La rue est encore vide.'],
        ['יֵשׁ לִי שְׁתֵּי מְכוֹנוֹת קָפֶה וּמְקָרֵר אֶחָד.', 'yesh li shtei mekhonot kafé umkarer ekhad.', "J'ai deux machines à café et un réfrigérateur."],
        ['הַלָּקוֹחַ הָרִאשׁוֹן מַגִּיעַ בְּשֵׁשׁ וְעֶשֶׂר.', 'halakoakh harishon maguia beshesh veéser.', 'Le premier client arrive à six heures dix.'],
        ['קוֹרְאִים לוֹ דָּוִד. הוּא נֶהָג אוֹטוֹבּוּס.', 'korim lo David. hou nehag otobous.', "Il s'appelle David. Il est chauffeur de bus."],
        ['הוּא שׁוֹתֶה קָפֶה שָׁחוֹר, בְּלִי סֻכָּר.', 'hou shoté kafé shakhor, bli soukar.', 'Il boit un café noir, sans sucre.'],
        ['הַקָּפֶה עוֹלֶה שִׁשָּׁה שְׁקָלִים.', 'hakafé olé shisha shkalim.', 'Le café coûte six shekels.'],
        ['דָּוִד נוֹתֵן לִי עֲשָׂרָה, וַאֲנִי מַחְזִירָה אַרְבָּעָה.', 'David noten li asara, vaani makhzira arbaa.', 'David me donne dix, et je rends quatre.'],
        ['בְּשֶׁבַע עוֹבְרִים הַיְּלָדִים בַּדֶּרֶךְ לְבֵית הַסֵּפֶר.', 'beshéva ovrim hayeladim badérekh leveit haséfer.', 'À sept heures, les enfants passent en allant à l’école.'],
        ['כָּל אֶחָד קוֹנֶה מַשֶּׁהוּ קָטָן.', 'kol ekhad koné mashéhou katan.', 'Chacun achète quelque chose de petit.'],
        ['שְׁנֵי שְׁקָלִים, שְׁלוֹשָׁה שְׁקָלִים, חֲמִשָּׁה שְׁקָלִים.', 'shnei shkalim, shlosha shkalim, khamisha shkalim.', 'Deux shekels, trois shekels, cinq shekels.'],
        ['אֲנִי יוֹדַעַת אֶת הַמְּחִירִים בְּעַל פֶּה.', 'ani yodaat et hamkhirim beal pé.', 'Je connais les prix par cœur.'],
        ['אֲנִי עוֹבֶדֶת פֹּה שְׁלוֹשִׁים וְאַחַת שָׁנִים.', 'ani ovédet po shloshim veakhat shanim.', 'Je travaille ici depuis trente et un ans.'],
        ['לִפְנֵי זֶה, הַקְּיוֹסְק הָיָה שֶׁל אַבָּא שֶׁלִּי.', 'lifnei zé, hakiosk haya shel aba sheli.', 'Avant ça, le kiosque était à mon père.'],
        ['בִּשְׁמוֹנֶה הָרְחוֹב כְּבָר מָלֵא אֲנָשִׁים.', 'bishmoné harkhov kvar malé anashim.', 'À huit heures, la rue est déjà pleine de monde.']
      ],
      quiz: [
        { q: 'À quelle heure Ora ouvre-t-elle le kiosque ?', opts: ['À six heures moins le quart', 'À cinq heures', 'À huit heures'], a: 0 },
        { q: 'Combien coûte le café de David ?', opts: ['Six shekels', 'Dix shekels', 'Quatre shekels'], a: 0 },
        { q: 'À qui était le kiosque avant elle ?', opts: ['À son père', 'À son fils', 'À la mairie'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'Combien ça coûte ?', titreHe: 'כַּמָּה זֶה עוֹלֶה?',
      phrases: [
        ['כָּל הַיּוֹם שׁוֹאֲלִים אוֹתִי אוֹתָהּ שְׁאֵלָה.', 'kol hayom shoalim oti ota sheela.', 'Toute la journée on me pose la même question.'],
        ['"כַּמָּה זֶה עוֹלֶה?"', '« kama zé olé ? »', '« Combien ça coûte ? »'],
        ['בַּקְבּוּק מַיִם: חֲמִשָּׁה שְׁקָלִים.', 'bakbouk mayim : khamisha shkalim.', "Une bouteille d'eau : cinq shekels."],
        ['גְּלִידָה: שְׁמוֹנָה שְׁקָלִים.', 'glida : shmona shkalim.', 'Une glace : huit shekels.'],
        ['עִתּוֹן: שְׁנֵים עָשָׂר שְׁקָלִים.', 'iton : shneim asar shkalim.', 'Un journal : douze shekels.'],
        ['חֲבִילַת מַסְטִיק: שְׁנֵי שְׁקָלִים וָחֵצִי.', 'khavilat mastik : shnei shkalim vakhétsi.', 'Un paquet de chewing-gum : deux shekels cinquante.'],
        ['הַיּוֹם בָּאָה אִשָּׁה עִם יֶלֶד קָטָן.', 'hayom baa isha im yéled katan.', 'Aujourd’hui une femme est venue avec un petit garçon.'],
        ['הַיֶּלֶד רוֹצֶה גְּלִידָה, אֲבָל יֵשׁ לוֹ רַק שִׁשָּׁה שְׁקָלִים.', 'hayéled rotsé glida, aval yesh lo rak shisha shkalim.', "L'enfant veut une glace, mais il n'a que six shekels."],
        ['הוּא סוֹפֵר אֶת הַכֶּסֶף שֶׁלּוֹ שָׁלוֹשׁ פְּעָמִים.', 'hou sofer et hakésef sheló shalosh peamim.', 'Il compte son argent trois fois.'],
        ['שֶׁקֶל, שֶׁקֶל, שְׁנֵי שְׁקָלִים, שְׁנֵי שְׁקָלִים.', 'shékel, shékel, shnei shkalim, shnei shkalim.', 'Un shekel, un shekel, deux shekels, deux shekels.'],
        ['"חָסֵר לִי שְׁנַיִם," הוּא אוֹמֵר בְּשֶׁקֶט.', '« khaser li shnayim, » hou omer beshéket.', '« Il me manque deux », dit-il tout bas.'],
        ['אֲנִי מִסְתַּכֶּלֶת עַל אִמָּא שֶׁלּוֹ.', 'ani mistakélet al ima sheló.', 'Je regarde sa mère.'],
        ['"הַיּוֹם יוֹם שְׁלִישִׁי," אֲנִי אוֹמֶרֶת.', '« hayom yom shlishi, » ani oméret.', '« Aujourd’hui, c’est mardi », je dis.'],
        ['"בְּיוֹם שְׁלִישִׁי הַגְּלִידָה עוֹלָה שִׁשָּׁה."', '« beyom shlishi haglida ola shisha. »', '« Le mardi, la glace coûte six. »'],
        ['זֶה לֹא נָכוֹן, אֲבָל זֶה הַקְּיוֹסְק שֶׁלִּי.', 'zé lo nakhon, aval zé hakiosk sheli.', 'Ce n’est pas vrai, mais c’est mon kiosque.'],
        ['הַיֶּלֶד נוֹתֵן לִי שִׁשָּׁה שְׁקָלִים וְרָץ הַחוּצָה.', 'hayéled noten li shisha shkalim verats hakhoutsa.', "L'enfant me donne six shekels et sort en courant."],
        ['אִמָּא שֶׁלּוֹ אוֹמֶרֶת תּוֹדָה בְּלִי מִלִּים.', 'ima sheló oméret toda bli milim.', 'Sa mère dit merci sans mots.'],
        ['בָּעֶרֶב חָסְרוּ לִי שְׁנֵי שְׁקָלִים בַּקֻּפָּה. זֶה בְּסֵדֶר.', 'baérev khasrou li shnei shkalim bakoupa. zé beséder.', "Le soir, il manquait deux shekels dans la caisse. Ce n'est pas grave."]
      ],
      quiz: [
        { q: 'Combien d’argent a le petit garçon ?', opts: ['Six shekels', 'Huit shekels', 'Deux shekels'], a: 0 },
        { q: 'Que fait Ora pour lui ?', opts: ['Elle invente un prix du mardi', 'Elle lui donne la glace', 'Elle lui dit de revenir'], a: 0 },
        { q: 'Que manque-t-il dans la caisse le soir ?', opts: ['Deux shekels', 'Six shekels', 'Rien'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'Les habitués du lundi', titreHe: 'הַקְּבוּעִים שֶׁל יוֹם שֵׁנִי',
      phrases: [
        ['לְכָל יוֹם יֵשׁ אֲנָשִׁים מִשֶּׁלּוֹ.', 'lekhol yom yesh anashim mishelo.', 'Chaque jour a ses gens à lui.'],
        ['בְּיוֹם רִאשׁוֹן בָּאָה מִירִי, מוֹרָה לְמָתֵמָטִיקָה.', 'beyom rishon baa Miri, mora lematematika.', 'Le dimanche vient Miri, professeure de mathématiques.'],
        ['הִיא קוֹנָה תֵּה וְעוּגִיָּה אַחַת.', 'hi kona té veouguiya akhat.', 'Elle achète un thé et un biscuit.'],
        ['בְּיוֹם שֵׁנִי בָּא מָר חַדָּד, בֶּן שְׁמוֹנִים וְאַרְבַּע.', 'beyom sheni ba mar Khadad, ben shmonim vearba.', 'Le lundi vient monsieur Haddad, quatre-vingt-quatre ans.'],
        ['הוּא קוֹנֶה עִתּוֹן וְיוֹשֵׁב עַל הַסַּפְסָל עַד עֶשֶׂר.', 'hou koné iton veyoshev al hasafsal ad éser.', "Il achète un journal et s'assoit sur le banc jusqu'à dix heures."],
        ['בְּיוֹם שְׁלִישִׁי בָּאִים הַפּוֹעֲלִים מֵהַבִּנְיָן הֶחָדָשׁ.', 'beyom shlishi baim hapoalim mehabinyan hekhadash.', 'Le mardi viennent les ouvriers du nouvel immeuble.'],
        ['הֵם קוֹנִים שְׁמוֹנָה קָפֶה בְּבַת אַחַת.', 'hem konim shmona kafé bevat akhat.', "Ils achètent huit cafés d'un coup."],
        ['בְּיוֹם רְבִיעִי שֶׁקֶט. אֲנִי מְנַקָּה אֶת הַמַּדָּפִים.', 'beyom revii shéket. ani menaka et hamadafim.', 'Le mercredi, c’est calme. Je nettoie les étagères.'],
        ['בְּיוֹם חֲמִישִׁי בָּאִים הַסְּטוּדֶנְטִים.', 'beyom khamishi baim hastoudéntim.', 'Le jeudi viennent les étudiants.'],
        ['בְּיוֹם שִׁשִּׁי אֲנִי סוֹגֶרֶת בִּשְׁתַּיִם.', 'beyom shishi ani soguéret bishtayim.', 'Le vendredi, je ferme à deux heures.'],
        ['בְּשַׁבָּת הַקְּיוֹסְק סָגוּר.', 'beShabat hakiosk sagour.', 'Le samedi, le kiosque est fermé.'],
        ['בְּשַׁבָּת אֲנִי יְשֵׁנָה עַד תֵּשַׁע.', 'beShabat ani yeshena ad tésha.', "Le samedi, je dors jusqu'à neuf heures."],
        ['מָר חַדָּד בָּא כָּל יוֹם שֵׁנִי כְּבָר אַרְבַּע עֶשְׂרֵה שָׁנִים.', 'mar Khadad ba kol yom sheni kvar arba esré shanim.', 'Monsieur Haddad vient tous les lundis depuis quatorze ans.'],
        ['פַּעַם הוּא בָּא עִם אִשְׁתּוֹ.', 'paam hou ba im ishto.', 'Avant, il venait avec sa femme.'],
        ['עַכְשָׁו הוּא בָּא לְבַד.', 'akhshav hou ba levad.', 'Maintenant il vient seul.'],
        ['אֲנִי שָׂמָה לוֹ אֶת הָעִתּוֹן בַּצַּד כְּבָר בְּשֶׁבַע.', 'ani sama lo et haiton batsad kvar beshéva.', 'Je lui mets le journal de côté dès sept heures.'],
        ['הוּא אַף פַּעַם לֹא מְאַחֵר.', 'hou af paam lo meakher.', 'Il n’est jamais en retard.'],
        ['אֲנִי יוֹדַעַת מָה הַשָּׁעָה לְפִי מִי שֶׁנִּכְנָס.', 'ani yodaat ma hashaa lefi mi shenikhnas.', 'Je sais quelle heure il est d’après qui entre.']
      ],
      quiz: [
        { q: 'Quel jour vient monsieur Haddad ?', opts: ['Le lundi', 'Le dimanche', 'Le vendredi'], a: 0 },
        { q: 'À quelle heure Ora ferme-t-elle le vendredi ?', opts: ['À deux heures', 'À dix heures', 'À neuf heures'], a: 0 },
        { q: 'Comment Ora sait-elle l’heure ?', opts: ['D’après qui entre', 'Avec sa montre', 'Avec la radio'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'Trois shekels et demi', titreHe: 'שְׁלוֹשָׁה שְׁקָלִים וָחֵצִי',
      phrases: [
        ['בְּיַנּוּאָר פָּתְחוּ סוּפֶּרְמַרְקֶט גָּדוֹל בְּסוֹף הָרְחוֹב.', 'beyanouar patkhou soupermarket gadol besof harkhov.', 'En janvier, un grand supermarché a ouvert au bout de la rue.'],
        ['שָׁם בַּקְבּוּק מַיִם עוֹלֶה שְׁלוֹשָׁה שְׁקָלִים וָחֵצִי.', 'sham bakbouk mayim olé shlosha shkalim vakhétsi.', "Là-bas, une bouteille d'eau coûte trois shekels cinquante."],
        ['אֶצְלִי הוּא עוֹלֶה חֲמִשָּׁה.', 'etsli hou olé khamisha.', 'Chez moi, elle coûte cinq.'],
        ['אֲנִי לֹא יְכוֹלָה לִמְכֹּר בִּשְׁלוֹשָׁה וָחֵצִי.', 'ani lo yekhola limkor bishlosha vakhétsi.', 'Je ne peux pas vendre à trois cinquante.'],
        ['אֲנִי קוֹנָה אוֹתוֹ בְּאַרְבָּעָה.', 'ani kona oto bearbaa.', "Moi, je l'achète quatre."],
        ['בְּפֶבְּרוּאָר מָכַרְתִּי פָּחוֹת.', 'befebrouar makharti pakhot.', 'En février, j’ai vendu moins.'],
        ['בְּמַרְס מָכַרְתִּי עוֹד פָּחוֹת.', 'bemars makharti od pakhot.', 'En mars, j’ai vendu encore moins.'],
        ['בְּיוֹם שֵׁנִי אֶחָד הָיוּ לִי אַרְבָּעָה לָקוֹחוֹת עַד עֶשֶׂר.', 'beyom sheni ekhad hayou li arbaa lakokhot ad éser.', "Un lundi, j'ai eu quatre clients jusqu'à dix heures."],
        ['בְּדֶרֶךְ כְּלָל יֵשׁ לִי שְׁלוֹשִׁים.', 'bedérekh klal yesh li shloshim.', "D'habitude j'en ai trente."],
        ['אֲנִי יוֹשֶׁבֶת וְסוֹפֶרֶת.', 'ani yoshévet vesoféret.', 'Je m’assois et je compte.'],
        ['שְׂכִירוּת לַקְּיוֹסְק: שְׁלוֹשֶׁת אֲלָפִים שְׁקָלִים בְּחֹדֶשׁ.', 'skhirout lakiosk : shloshet alafim shkalim bekhodesh.', 'Loyer du kiosque : trois mille shekels par mois.'],
        ['חַשְׁמַל: אַרְבַּע מֵאוֹת.', 'khashmal : arba meot.', 'Électricité : quatre cents.'],
        ['סְחוֹרָה: שְׁמוֹנַת אֲלָפִים.', 's-khora : shmonat alafim.', 'Marchandise : huit mille.'],
        ['אֲנִי צְרִיכָה לִמְכֹּר בְּאַרְבַּע מֵאוֹת שְׁקָלִים בְּיוֹם לְפָחוֹת.', 'ani tsrikha limkor bearba meot shkalim beyom lefakhot.', 'Je dois vendre pour quatre cents shekels par jour au minimum.'],
        ['בְּמַרְס מָכַרְתִּי בְּמָאתַיִם וַחֲמִשִּׁים בְּיוֹם.', 'bemars makharti bematayim vakhamishim beyom.', 'En mars, j’ai vendu pour deux cent cinquante par jour.'],
        ['אֵיָל, הַבֵּן שֶׁלִּי, אוֹמֵר לִי לִסְגֹּר.', 'Eyal, haben sheli, omer li lisgor.', 'Eyal, mon fils, me dit de fermer.'],
        ['הוּא בֶּן שְׁלוֹשִׁים וָשֶׁבַע וְהוּא רוֹאֵה חֶשְׁבּוֹן.', 'hou ben shloshim vashéva vehou roé kheshbon.', 'Il a trente-sept ans et il est comptable.'],
        ['אֲנִי אוֹמֶרֶת לוֹ: "עוֹד חֹדֶשׁ. רַק עוֹד חֹדֶשׁ."', 'ani oméret lo : « od khodesh. rak od khodesh. »', 'Je lui dis : « Encore un mois. Juste encore un mois. »']
      ],
      quiz: [
        { q: 'Combien coûte la bouteille d’eau au supermarché ?', opts: ['Trois shekels et demi', 'Cinq shekels', 'Quatre shekels'], a: 0 },
        { q: 'Combien Ora doit-elle vendre par jour au minimum ?', opts: ['Quatre cents shekels', 'Deux cent cinquante shekels', 'Trois mille shekels'], a: 0 },
        { q: 'Que conseille son fils Eyal ?', opts: ['De fermer le kiosque', 'De baisser les prix', 'D’ouvrir plus tôt'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'La lettre de la mairie', titreHe: 'הַמִּכְתָּב מֵהָעִירִיָּה',
      phrases: [
        ['בְּאֶחָד בְּאַפְּרִיל הִגִּיעַ מִכְתָּב מֵהָעִירִיָּה.', 'beekhad beapril higuia mikhtav mehairiya.', 'Le premier avril, une lettre est arrivée de la mairie.'],
        ['הַמִּכְתָּב הָיָה בֶּן שְׁנֵי עַמּוּדִים.', 'hamikhtav haya ben shnei amoudim.', 'La lettre faisait deux pages.'],
        ['קָרָאתִי אוֹתוֹ אַרְבַּע פְּעָמִים.', 'karati oto arba peamim.', 'Je l’ai lue quatre fois.'],
        ['הָעִירִיָּה רוֹצָה רְחוֹב חָדָשׁ וְנָקִי.', 'hairiya rotsa rkhov khadash venaki.', 'La mairie veut une rue neuve et propre.'],
        ['הַקְּיוֹסְקִים צְרִיכִים לָצֵאת עַד הָאֶחָד בְּיוּלִי.', 'hakioskim tsrikhim latset ad haekhad beyouli.', 'Les kiosques doivent partir avant le premier juillet.'],
        ['יֵשׁ לִי שְׁלוֹשָׁה חֳדָשִׁים.', 'yesh li shlosha khodashim.', "J'ai trois mois."],
        ['בָּרְחוֹב שֶׁלָּנוּ יֵשׁ שְׁנֵי קְיוֹסְקִים.', 'barkhov shelanou yesh shnei kioskim.', 'Dans notre rue il y a deux kiosques.'],
        ['אֶחָד שֶׁלִּי, וְאֶחָד שֶׁל מִשְׁפַּחַת בִּיטוֹן.', 'ekhad sheli, veekhad shel mishpakhat Biton.', 'Un à moi, et un à la famille Biton.'],
        ['מִשְׁפַּחַת בִּיטוֹן סוֹגֶרֶת בְּמַאי.', 'mishpakhat Biton soguéret bemai.', 'La famille Biton ferme en mai.'],
        ['הִתְקַשַּׁרְתִּי לְאֵיָל בְּשֶׁבַע וָחֵצִי בָּעֶרֶב.', 'hitkasharti leEyal beshéva vakhétsi baérev.', "J'ai appelé Eyal à sept heures et demie du soir."],
        ['הוּא אָמַר: "אִמָּא, זֶה הַזְּמַן."', 'hou amar : « ima, zé hazman. »', 'Il a dit : « Maman, c’est le moment. »'],
        ['אֲנִי לֹא עָנִיתִי.', 'ani lo aniti.', 'Je n’ai pas répondu.'],
        ['בַּלַּיְלָה לֹא יָשַׁנְתִּי.', 'balayla lo yashanti.', 'La nuit, je n’ai pas dormi.'],
        ['חָשַׁבְתִּי עַל אַבָּא שֶׁלִּי.', 'khashavti al aba sheli.', 'J’ai pensé à mon père.'],
        ['הוּא פָּתַח אֶת הַקְּיוֹסְק בְּאֶלֶף תְּשַׁע מֵאוֹת שִׁשִּׁים וָשֵׁשׁ.', 'hou patakh et hakiosk beélef tsha meot shishim vashesh.', 'Il a ouvert le kiosque en mille neuf cent soixante-six.'],
        ['הוּא עָבַד פֹּה שְׁלוֹשִׁים וּשְׁמוֹנֶה שָׁנִים.', 'hou avad po shloshim ushmoné shanim.', 'Il a travaillé ici trente-huit ans.'],
        ['אֲנִי עוֹבֶדֶת פֹּה שְׁלוֹשִׁים וְאַחַת. בְּיַחַד זֶה שִׁשִּׁים וָתֵשַׁע.', 'ani ovédet po shloshim veakhat. beyakhad zé shishim vatésha.', "Moi, j'y travaille depuis trente et un. Ensemble, ça fait soixante-neuf."],
        ['בְּשֵׁשׁ בַּבֹּקֶר קַמְתִּי וְהָלַכְתִּי לַקְּיוֹסְק כְּמוֹ תָּמִיד.', 'beshesh baboker kamti vehalakhti lakiosk kmo tamid.', 'À six heures du matin je me suis levée et je suis allée au kiosque comme toujours.']
      ],
      quiz: [
        { q: 'Que demande la lettre de la mairie ?', opts: ['Que les kiosques partent avant juillet', 'Qu’Ora paie plus de loyer', 'Qu’Ora ouvre plus tard'], a: 0 },
        { q: 'En quelle année son père a-t-il ouvert le kiosque ?', opts: ['En 1966', 'En 1996', 'En 1976'], a: 0 },
        { q: 'Combien d’années le père et la fille font-ils ensemble ?', opts: ['Soixante-neuf', 'Trente-huit', 'Trente et un'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'Trente et un ans', titreHe: 'שְׁלוֹשִׁים וְאַחַת שָׁנִים',
      phrases: [
        ['נוֹלַדְתִּי בְּחֵיפָה בְּאֶלֶף תְּשַׁע מֵאוֹת שִׁשִּׁים וּשְׁמוֹנֶה.', 'noladti beKheifa beélef tsha meot shishim ushmoné.', 'Je suis née à Haïfa en mille neuf cent soixante-huit.'],
        ['אַבָּא שֶׁלִּי בָּא מִמָּרוֹקוֹ בְּגִיל שְׁתֵּים עֶשְׂרֵה.', 'aba sheli ba miMaroko beguil shteim esré.', "Mon père est venu du Maroc à l'âge de douze ans."],
        ['הוּא עָבַד שֵׁשׁ שָׁנִים בַּנָּמֵל.', 'hou avad shesh shanim banamel.', 'Il a travaillé six ans au port.'],
        ['בְּגִיל עֶשְׂרִים וָשֶׁבַע הוּא פָּתַח אֶת הַקְּיוֹסְק.', 'beguil esrim vashéva hou patakh et hakiosk.', "À vingt-sept ans, il a ouvert le kiosque."],
        ['הוּא מָכַר סִיגַרְיוֹת, עִתּוֹנִים וְגַזוֹז.', 'hou makhar sigariyot, itonim vegazoz.', 'Il vendait des cigarettes, des journaux et du soda.'],
        ['הָיִיתִי בַּקְּיוֹסְק כָּל יוֹם אַחֲרֵי בֵּית הַסֵּפֶר.', 'hayiti bakiosk kol yom akharei veit haséfer.', "J'étais au kiosque tous les jours après l'école."],
        ['בְּגִיל שֶׁבַע כְּבָר יָדַעְתִּי אֶת כָּל הַמְּחִירִים.', 'beguil shéva kvar yadati et kol hamkhirim.', 'À sept ans, je savais déjà tous les prix.'],
        ['בְּגִיל עֶשְׂרִים וָשֵׁשׁ הִתְחַתַּנְתִּי.', 'beguil esrim vashesh hitkhatanti.', 'À vingt-six ans, je me suis mariée.'],
        ['בְּגִיל עֶשְׂרִים וָתֵשַׁע נוֹלַד אֵיָל.', 'beguil esrim vatésha nolad Eyal.', 'À vingt-neuf ans, Eyal est né.'],
        ['בְּאֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וָחָמֵשׁ אַבָּא חָלָה.', 'beélef tsha meot tishim vakhamesh aba khala.', 'En mille neuf cent quatre-vingt-quinze, mon père est tombé malade.'],
        ['לָקַחְתִּי אֶת הַקְּיוֹסְק לְחֹדֶשׁ אֶחָד.', 'lakakhti et hakiosk lekhodesh ekhad.', "J'ai repris le kiosque pour un mois."],
        ['הַחֹדֶשׁ הַזֶּה נִמְשָׁךְ שְׁלוֹשִׁים וְאַחַת שָׁנִים.', 'hakhodesh hazé nimshakh shloshim veakhat shanim.', 'Ce mois a duré trente et un ans.'],
        ['אַבָּא מֵת בְּאֶלֶף תְּשַׁע מֵאוֹת תִּשְׁעִים וָשֵׁשׁ.', 'aba met beélef tsha meot tishim vashesh.', 'Mon père est mort en mille neuf cent quatre-vingt-seize.'],
        ['בַּעֲלִי מֵת לִפְנֵי שֶׁבַע שָׁנִים.', 'baali met lifnei shéva shanim.', 'Mon mari est mort il y a sept ans.'],
        ['אֵיָל גָּר בְּתֵל אָבִיב עִם שְׁנֵי יְלָדִים.', 'Eyal gar beTel Aviv im shnei yeladim.', 'Eyal habite à Tel-Aviv avec deux enfants.'],
        ['אֲנִי רוֹאָה אוֹתָם פַּעַם בְּשָׁבוּעַיִם.', 'ani roa otam paam beshvouayim.', 'Je les vois une fois toutes les deux semaines.'],
        ['בַּקְּיוֹסְק אֲנִי רוֹאָה מֵאָה אֲנָשִׁים בְּיוֹם.', 'bakiosk ani roa méa anashim beyom.', 'Au kiosque, je vois cent personnes par jour.'],
        ['זֶה לֹא אוֹתוֹ דָּבָר, אֲבָל זֶה מַשֶּׁהוּ.', 'zé lo oto davar, aval zé mashéhou.', 'Ce n’est pas la même chose, mais c’est quelque chose.']
      ],
      quiz: [
        { q: 'À quel âge le père d’Ora est-il arrivé du Maroc ?', opts: ['À douze ans', 'À vingt-sept ans', 'À sept ans'], a: 0 },
        { q: 'Pour combien de temps Ora devait-elle reprendre le kiosque ?', opts: ['Pour un mois', 'Pour un an', 'Pour toujours'], a: 0 },
        { q: 'Combien de personnes voit-elle par jour au kiosque ?', opts: ['Cent', 'Trente', 'Dix'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'Mon fils compte', titreHe: 'הַבֵּן שֶׁלִּי סוֹפֵר',
      phrases: [
        ['אֵיָל בָּא בְּיוֹם שִׁשִּׁי עִם מַחְשֵׁב.', 'Eyal ba beyom shishi im makhshev.', 'Eyal est venu un vendredi avec un ordinateur.'],
        ['הוּא יוֹשֵׁב בַּקְּיוֹסְק אַרְבַּע שָׁעוֹת.', 'hou yoshev bakiosk arba shaot.', 'Il reste assis quatre heures dans le kiosque.'],
        ['הוּא סוֹפֵר הַכֹּל.', 'hou sofer hakol.', 'Il compte tout.'],
        ['"אַתְּ עוֹבֶדֶת שְׁלוֹשׁ עֶשְׂרֵה שָׁעוֹת בְּיוֹם," הוּא אוֹמֵר.', '« at ovédet shalosh esré shaot beyom, » hou omer.', '« Tu travailles treize heures par jour », dit-il.'],
        ['"שִׁשָּׁה יָמִים בְּשָׁבוּעַ."', '« shisha yamim beshavoua. »', '« Six jours par semaine. »'],
        ['"זֶה שִׁבְעִים וּשְׁמוֹנֶה שָׁעוֹת."', '« zé shivim ushmoné shaot. »', '« Ça fait soixante-dix-huit heures. »'],
        ['"וְאַתְּ מַרְוִיחָה פָּחוֹת מִשְּׁמוֹנַת אֲלָפִים בְּחֹדֶשׁ."', '« veat marvikha pakhot mishmonat alafim bekhodesh. »', '« Et tu gagnes moins de huit mille par mois. »'],
        ['"זֶה עֶשְׂרִים וְחָמֵשׁ שְׁקָלִים לְשָׁעָה."', '« zé esrim vekhamesh shkalim leshaa. »', '« Ça fait vingt-cinq shekels de l’heure. »'],
        ['אֲנִי שׁוֹתֶקֶת.', 'ani shotéket.', 'Je me tais.'],
        ['"אִמָּא, זֶה פָּחוֹת מִשְּׂכַר מִינִימוּם."', '« ima, zé pakhot miskhar minimoum. »', '« Maman, c’est moins que le salaire minimum. »'],
        ['"אֲנִי יוֹדַעַת," אֲנִי אוֹמֶרֶת.', '« ani yodaat, » ani oméret.', '« Je sais », je dis.'],
        ['"אָז לָמָּה?"', '« az lama ? »', '« Alors pourquoi ? »'],
        ['אֲנִי לֹא יוֹדַעַת מָה לַעֲנוֹת לוֹ.', 'ani lo yodaat ma laanot lo.', 'Je ne sais pas quoi lui répondre.'],
        ['בְּאַרְבַּע נִכְנָס מָר חַדָּד.', 'bearba nikhnas mar Khadad.', 'À quatre heures, monsieur Haddad entre.'],
        ['מָר חַדָּד אַף פַּעַם לֹא בָּא בְּיוֹם שִׁשִּׁי.', 'mar Khadad af paam lo ba beyom shishi.', 'Monsieur Haddad ne vient jamais le vendredi.'],
        ['"אִשְׁתִּי נוֹלְדָה הַיּוֹם לִפְנֵי שְׁמוֹנִים וָשֵׁשׁ שָׁנִים," הוּא אוֹמֵר.', '« ishti nolda hayom lifnei shmonim vashesh shanim, » hou omer.', '« Ma femme est née aujourd’hui il y a quatre-vingt-six ans », dit-il.'],
        ['הוּא קוֹנֶה שְׁתֵּי עוּגִיּוֹת, לֹא אַחַת.', 'hou koné shtei ouguiyot, lo akhat.', 'Il achète deux biscuits, pas un.'],
        ['אֵיָל סָגַר אֶת הַמַּחְשֵׁב וְלֹא אָמַר כְּלוּם.', 'Eyal sagar et hamakhshev veló amar kloum.', "Eyal a fermé l'ordinateur et n'a rien dit."]
      ],
      quiz: [
        { q: 'Combien d’heures par semaine Ora travaille-t-elle, d’après Eyal ?', opts: ['Soixante-dix-huit', 'Treize', 'Vingt-cinq'], a: 0 },
        { q: 'Pourquoi monsieur Haddad vient-il un vendredi ?', opts: ['C’est l’anniversaire de sa femme', 'Il a changé de jour', 'Il veut voir Eyal'], a: 0 },
        { q: 'Que fait Eyal à la fin du chapitre ?', opts: ['Il ferme l’ordinateur sans rien dire', 'Il recompte tout', 'Il part en colère'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Cent quatre-vingts signatures', titreHe: 'מֵאָה וּשְׁמוֹנִים חֲתִימוֹת',
      phrases: [
        ['מִירִי, הַמּוֹרָה, שָׁמְעָה עַל הַמִּכְתָּב.', 'Miri, hamora, shama al hamikhtav.', 'Miri, la professeure, a entendu parler de la lettre.'],
        ['הִיא בָּאָה בְּיוֹם רִאשׁוֹן עִם דַּף וְעֵט.', 'hi baa beyom rishon im daf veet.', 'Elle est venue le dimanche avec une feuille et un stylo.'],
        ['"נִכְתֹּב לָעִירִיָּה," הִיא אוֹמֶרֶת.', '« nikhtov lairiya, » hi oméret.', '« On va écrire à la mairie », dit-elle.'],
        ['בַּיּוֹם הָרִאשׁוֹן הָיוּ עֶשְׂרִים חֲתִימוֹת.', 'bayom harishon hayou esrim khatimot.', 'Le premier jour, il y a eu vingt signatures.'],
        ['בַּיּוֹם הַשֵּׁנִי — חֲמִשִּׁים וְאַרְבַּע.', 'bayom hasheni — khamishim vearba.', 'Le deuxième jour — cinquante-quatre.'],
        ['בַּיּוֹם הַשְּׁלִישִׁי — תִּשְׁעִים וּשְׁתַּיִם.', 'bayom hashlishi — tishim ushtayim.', 'Le troisième jour — quatre-vingt-douze.'],
        ['הַפּוֹעֲלִים מֵהַבִּנְיָן חָתְמוּ כֻּלָּם.', 'hapoalim mehabinyan khatmou koulam.', "Les ouvriers de l'immeuble ont tous signé."],
        ['הַיְּלָדִים מִבֵּית הַסֵּפֶר רָצוּ גַּם הֵם לַחְתֹּם.', 'hayeladim miveit haséfer ratsou gam hem lakhtom.', "Les enfants de l'école ont voulu signer aussi."],
        ['אָמַרְתִּי לָהֶם שֶׁהֵם קְטַנִּים מִדַּי.', 'amarti lahem shehem ktanim miday.', 'Je leur ai dit qu’ils étaient trop petits.'],
        ['הֵם חָתְמוּ בְּכָל זֹאת.', 'hem khatmou bekhol zot.', 'Ils ont signé quand même.'],
        ['אַחֲרֵי שָׁבוּעַ הָיוּ מֵאָה וּשְׁמוֹנִים חֲתִימוֹת.', 'akharei shavoua hayou méa ushmonim khatimot.', 'Au bout d’une semaine, il y avait cent quatre-vingts signatures.'],
        ['מִירִי שָׂמָה אֶת הַדַּפִּים בְּמַעֲטָפָה גְּדוֹלָה.', 'Miri sama et hadapim bemaatafa gdola.', 'Miri a mis les feuilles dans une grande enveloppe.'],
        ['הָלַכְנוּ בְּיַחַד לָעִירִיָּה בְּיוֹם שְׁלִישִׁי בְּתֵשַׁע.', 'halakhnou beyakhad lairiya beyom shlishi betésha.', 'Nous sommes allées ensemble à la mairie le mardi à neuf heures.'],
        ['חִכִּינוּ שָׁעָה וָרֶבַע.', 'khikinou shaa varéva.', 'Nous avons attendu une heure et quart.'],
        ['פְּקִידָה צְעִירָה לָקְחָה אֶת הַמַּעֲטָפָה.', 'pkida tseira lakkha et hamaatafa.', "Une jeune employée a pris l'enveloppe."],
        ['"תְּשׁוּבָה תּוֹךְ שְׁלוֹשִׁים יוֹם," הִיא אָמְרָה.', '« tshouva tokh shloshim yom, » hi amra.', '« Réponse sous trente jours », a-t-elle dit.'],
        ['בַּחוּץ מִירִי קָנְתָה לִי קָפֶה.', 'bakhouts Miri kanta li kafé.', 'Dehors, Miri m’a acheté un café.'],
        ['זֶה הָיָה הַקָּפֶה הָרִאשׁוֹן שֶׁמִּישֶׁהוּ קָנָה לִי זֶה שְׁלוֹשִׁים וְאַחַת שָׁנִים.', 'zé haya hakafé harishon shemishéhou kana li zé shloshim veakhat shanim.', "C'était le premier café que quelqu'un m'achetait depuis trente et un ans."]
      ],
      quiz: [
        { q: 'Combien de signatures en une semaine ?', opts: ['Cent quatre-vingts', 'Quatre-vingt-douze', 'Cinquante-quatre'], a: 0 },
        { q: 'Combien de temps attendent-elles à la mairie ?', opts: ['Une heure et quart', 'Trente minutes', 'Trois heures'], a: 0 },
        { q: 'Qu’est-ce qui touche Ora à la fin du chapitre ?', opts: ['Miri lui achète un café', 'La mairie répond tout de suite', 'Les enfants signent'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Mardi, dix heures', titreHe: 'יוֹם שְׁלִישִׁי, בְּעֶשֶׂר',
      phrases: [
        ['חִכִּיתִי עֶשְׂרִים וְשִׁשָּׁה יָמִים.', 'khikiti esrim veshisha yamim.', 'J’ai attendu vingt-six jours.'],
        ['בְּיוֹם שְׁלִישִׁי, בְּעֶשֶׂר, צִלְצֵל הַטֶּלֶפוֹן.', 'beyom shlishi, beéser, tsiltsel hatelefon.', 'Le mardi, à dix heures, le téléphone a sonné.'],
        ['זֹאת הָיְתָה הָעִירִיָּה.', 'zot hayta hairiya.', 'C’était la mairie.'],
        ['"גְּבֶרֶת אוֹרָה כֹּהֵן?"', '« guevéret Ora Cohen ? »', '« Madame Ora Cohen ? »'],
        ['"כֵּן," אָמַרְתִּי.', '« ken, » amarti.', '« Oui », ai-je dit.'],
        ['הַיָּדַיִם שֶׁלִּי רָעֲדוּ.', 'hayadayim sheli raadou.', 'Mes mains tremblaient.'],
        ['"הַקְּיוֹסְק נִשְׁאָר," אָמְרָה הַפְּקִידָה.', '« hakiosk nishar, » amra hapkida.', '« Le kiosque reste », a dit l’employée.'],
        ['"אֲבָל יֵשׁ שְׁלוֹשָׁה תְּנָאִים."', '« aval yesh shlosha tnaim. »', '« Mais il y a trois conditions. »'],
        ['"צֶבַע חָדָשׁ עַד הָאֶחָד בְּסֶפְּטֶמְבֶּר."', '« tséva khadash ad haekhad besseptémber. »', '« Une peinture neuve avant le premier septembre. »'],
        ['"פְּתִיחָה לֹא לִפְנֵי שֵׁשׁ בַּבֹּקֶר."', '« ptikha lo lifnei shesh baboker. »', '« Ouverture pas avant six heures du matin. »'],
        ['"סְגִירָה לֹא אַחֲרֵי עֶשֶׂר בַּלַּיְלָה."', '« sguira lo akharei éser balayla. »', '« Fermeture pas après dix heures du soir. »'],
        ['אָמַרְתִּי תּוֹדָה שָׁלוֹשׁ פְּעָמִים.', 'amarti toda shalosh peamim.', 'J’ai dit merci trois fois.'],
        ['אַחַר כָּךְ יָשַׁבְתִּי עֶשֶׂר דַּקּוֹת בְּלִי לָזוּז.', 'akhar kakh yashavti éser dakot bli lazouz.', 'Ensuite je suis restée assise dix minutes sans bouger.'],
        ['בְּעֶשֶׂר וָרֶבַע נִכְנַס לָקוֹחַ וְקָנָה מַיִם.', 'beéser varéva nikhnas lakoakh vekana mayim.', "À dix heures et quart, un client est entré et a acheté de l'eau."],
        ['חֲמִשָּׁה שְׁקָלִים.', 'khamisha shkalim.', 'Cinq shekels.'],
        ['בָּעֶרֶב הִתְקַשַּׁרְתִּי לְאֵיָל.', 'baérev hitkasharti leEyal.', 'Le soir, j’ai appelé Eyal.'],
        ['הוּא שָׁתַק שְׁנִיָּה אַחַת, וְאָז צָחַק.', 'hou shatak shniya akhat, veaz tsakhak.', 'Il s’est tu une seconde, puis il a ri.'],
        ['"טוֹב, אִמָּא. אָז אֲנִי בָּא לִצְבֹּעַ."', '« tov, ima. az ani ba litsboa. »', '« Bon, maman. Alors je viens peindre. »']
      ],
      quiz: [
        { q: 'Combien de jours Ora a-t-elle attendu la réponse ?', opts: ['Vingt-six', 'Trente', 'Quinze'], a: 0 },
        { q: 'Combien de conditions pose la mairie ?', opts: ['Trois', 'Deux', 'Une'], a: 0 },
        { q: 'Que dit Eyal au téléphone ?', opts: ['Qu’il vient peindre le kiosque', 'Qu’il faut quand même fermer', 'Qu’il ne viendra pas'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'Les nouveaux horaires', titreHe: 'הַשָּׁעוֹת הַחֲדָשׁוֹת',
      phrases: [
        ['בְּאוֹגוּסְט צָבַעְנוּ אֶת הַקְּיוֹסְק.', 'beogoust tsavanou et hakiosk.', 'En août, nous avons peint le kiosque.'],
        ['אֵיָל בָּא עִם שְׁנֵי הַיְּלָדִים שֶׁלּוֹ.', 'Eyal ba im shnei hayeladim sheló.', 'Eyal est venu avec ses deux enfants.'],
        ['עָבַדְנוּ שְׁלוֹשָׁה יָמִים, מִשֶּׁבַע בַּבֹּקֶר עַד חָמֵשׁ.', 'avadnou shlosha yamim, mishéva baboker ad khamesh.', 'Nous avons travaillé trois jours, de sept heures du matin à cinq heures.'],
        ['בָּחַרְנוּ כָּחֹל, הַצֶּבַע שֶׁל אַבָּא שֶׁלִּי.', 'bakharnou kakhol, hatséva shel aba sheli.', 'Nous avons choisi le bleu, la couleur de mon père.'],
        ['עַכְשָׁו אֲנִי פּוֹתַחַת בְּשֵׁשׁ, לֹא בְּרֶבַע לְשֵׁשׁ.', 'akhshav ani potakhat beshesh, lo beréva leshesh.', 'Maintenant j’ouvre à six heures, pas à six heures moins le quart.'],
        ['רֶבַע שָׁעָה פָּחוֹת. זֶה הַרְבֵּה.', 'réva shaa pakhot. zé harbé.', 'Un quart d’heure de moins. C’est beaucoup.'],
        ['אֲנִי סוֹגֶרֶת בְּשֶׁבַע בָּעֶרֶב, לֹא בְּתֵשַׁע.', 'ani soguéret beshéva baérev, lo betésha.', 'Je ferme à sept heures du soir, pas à neuf.'],
        ['בְּיוֹם רְבִיעִי אֲנִי לֹא עוֹבֶדֶת בִּכְלָל.', 'beyom revii ani lo ovédet bikhlal.', 'Le mercredi, je ne travaille pas du tout.'],
        ['בְּיוֹם רְבִיעִי אֲנִי נוֹסַעַת לְתֵל אָבִיב.', 'beyom revii ani nosaat leTel Aviv.', 'Le mercredi, je vais à Tel-Aviv.'],
        ['אֲנִי רוֹאָה אֶת הַנְּכָדִים פַּעַם בְּשָׁבוּעַ עַכְשָׁו.', 'ani roa et hanekhadim paam beshavoua akhshav.', 'Je vois mes petits-enfants une fois par semaine maintenant.'],
        ['מָר חַדָּד עוֹד בָּא כָּל יוֹם שֵׁנִי בְּשֶׁבַע.', 'mar Khadad od ba kol yom sheni beshéva.', 'Monsieur Haddad vient encore tous les lundis à sept heures.'],
        ['הַיֶּלֶד עִם הַגְּלִידָה בָּא כָּל יוֹם שְׁלִישִׁי.', 'hayéled im haglida ba kol yom shlishi.', "Le garçon à la glace vient tous les mardis."],
        ['הוּא תָּמִיד מֵבִיא שִׁשָּׁה שְׁקָלִים בְּדִיּוּק.', 'hou tamid mevi shisha shkalim bediyouk.', 'Il apporte toujours six shekels exactement.'],
        ['אֲנִי מוֹכֶרֶת לוֹ בְּשִׁשָּׁה, גַּם עַכְשָׁו.', 'ani mokhéret lo beshisha, gam akhshav.', 'Je lui vends à six, même maintenant.'],
        ['אֵיָל עוֹד סוֹפֵר, אֲבָל פָּחוֹת.', 'Eyal od sofer, aval pakhot.', 'Eyal compte encore, mais moins.'],
        ['הַקְּיוֹסְק עוֹמֵד פֹּה שִׁשִּׁים שָׁנִים.', 'hakiosk omed po shishim shanim.', 'Le kiosque est là depuis soixante ans.'],
        ['אֲנִי לֹא יוֹדַעַת כַּמָּה עוֹד.', 'ani lo yodaat kama od.', 'Je ne sais pas pour combien de temps encore.'],
        ['אֲבָל מָחָר בְּשֵׁשׁ אֲנִי פּוֹתַחַת.', 'aval makhar beshesh ani potakhat.', 'Mais demain à six heures, j’ouvre.']
      ],
      quiz: [
        { q: 'De quelle couleur peignent-ils le kiosque ?', opts: ['En bleu, la couleur du père', 'En blanc', 'En rouge'], a: 0 },
        { q: 'Quel jour Ora ne travaille-t-elle plus ?', opts: ['Le mercredi', 'Le lundi', 'Le jeudi'], a: 0 },
        { q: 'Comment se termine le roman ?', opts: ['Demain à six heures, elle ouvre', 'Elle vend le kiosque', 'Elle part à Tel-Aviv'], a: 0 }
      ]
    }
  ]
};
