/* Douzième roman : « Le bureau des objets trouvés » (מִשְׂרַד הָאֲבֵדוֹת), à la gare centrale de Tel-Aviv.
   Niveau A1 : phrases courtes, presque tout au présent. Son terrain de grammaire à lui :
   IL Y A, C'EST À QUI — יֵשׁ לִי, אֵין לָנוּ, יֵשׁ בּוֹ, זֶה שֶׁלִּי, שֶׁלּוֹ, שֶׁלָּהּ, שֶׁלָּהֶם,
   et les ADJECTIFS QUI S'ACCORDENT : תִּיק חוּם גָּדוֹל, מִזְוָדָה יְרֻקָּה קְטַנָּה, נַעֲלַיִם שְׁחוֹרוֹת.
   Dix chapitres de dix-huit phrases. Narrateur : un homme de vingt-six ans. */
const ROMAN12 = {
  id: 'avedot',
  titre: 'Le bureau des objets trouvés',
  titreHe: 'מִשְׂרַד הָאֲבֵדוֹת',
  em: '🧳',
  niveau: 'A1',
  accroche: 'Tout ce que les gens oublient dans les bus finit sur mes étagères.',
  resume: "Noam travaille au bureau des objets trouvés de la gare centrale de Tel-Aviv. Des parapluies, des valises, une dent en or, un violon. Un jour arrive un sac marron avec vingt-trois dessins d'enfant dedans, et personne ne vient le chercher.",
  chapitres: [
    {
      num: 1, titre: 'Un mur d’étagères', titreHe: 'קִיר שֶׁל מַדָּפִים',
      phrases: [
        ['שְׁמִי נֹעַם. אֲנִי בֶּן עֶשְׂרִים וָשֵׁשׁ.', 'shmi Noam. ani ben esrim vashesh.', "Je m'appelle Noam. J'ai vingt-six ans."],
        ['אֲנִי עוֹבֵד בְּמִשְׂרַד הָאֲבֵדוֹת בַּתַּחֲנָה הַמֶּרְכָּזִית.', 'ani oved bemisrad haavedot batakhana hamerkazit.', 'Je travaille au bureau des objets trouvés de la gare centrale.'],
        ['הַמִּשְׂרָד שֶׁלִּי קָטָן וְאָפֹר.', 'hamisrad sheli katan veafor.', 'Mon bureau est petit et gris.'],
        ['יֵשׁ בּוֹ חַלּוֹן אֶחָד וְקִיר שֶׁל מַדָּפִים.', 'yesh bo khalon ekhad vekir shel madafim.', 'Il y a dedans une fenêtre et un mur d’étagères.'],
        ['עַל הַמַּדָּפִים יֵשׁ שִׁשׁ מֵאוֹת חֲפָצִים.', 'al hamadafim yesh shesh meot khafatsim.', 'Sur les étagères, il y a six cents objets.'],
        ['יֵשׁ לָנוּ אַרְבָּעִים מַטְרִיּוֹת.', 'yesh lanou arbaim matriyot.', 'Nous avons quarante parapluies.'],
        ['יֵשׁ לָנוּ שְׁתֵּים עֶשְׂרֵה מִזְוָדוֹת.', 'yesh lanou shteim esré mizvadot.', 'Nous avons douze valises.'],
        ['יֵשׁ לָנוּ כּוֹבַע לָבָן גָּדוֹל מְאוֹד.', 'yesh lanou kova lavan gadol meod.', 'Nous avons un très grand chapeau blanc.'],
        ['יֵשׁ לָנוּ כִּנּוֹר בְּתוֹךְ תִּיק שָׁחוֹר.', 'yesh lanou kinor betokh tik shakhor.', 'Nous avons un violon dans un étui noir.'],
        ['יֵשׁ לָנוּ שֵׁן שֶׁל זָהָב בְּתוֹךְ קֻפְסָה קְטַנָּה.', 'yesh lanou shen shel zahav betokh koupsa ktana.', 'Nous avons une dent en or dans une petite boîte.'],
        ['אֵין לָנוּ כֶּסֶף וְאֵין לָנוּ תְּעוּדוֹת.', 'ein lanou késef veein lanou teoudot.', "Nous n'avons ni argent ni papiers d'identité."],
        ['כֶּסֶף וּתְעוּדוֹת הוֹלְכִים לַמִּשְׁטָרָה.', 'késef outeoudot holkhim lamishtara.', "L'argent et les papiers vont à la police."],
        ['כָּל בֹּקֶר מַגִּיעִים שְׁנֵי אַרְגָּזִים מֵהָאוֹטוֹבּוּסִים.', 'kol boker maguiim shnei argazim mehaotobousim.', 'Chaque matin, deux caisses arrivent des bus.'],
        ['אֲנִי פּוֹתֵחַ אוֹתָם וְכוֹתֵב רְשִׁימָה.', 'ani potéakh otam vekhotev reshima.', 'Je les ouvre et j’écris une liste.'],
        ['לְכָל חֵפֶץ יֵשׁ מִסְפָּר וְתַאֲרִיךְ.', 'lekhol khéfets yesh mispar vetaarikh.', 'Chaque objet a un numéro et une date.'],
        ['אַחֲרֵי אַרְבָּעָה חֳדָשִׁים הַחֵפֶץ הוֹלֵךְ.', 'akharei arbaa khodashim hakhéfets holekh.', "Au bout de quatre mois, l'objet s'en va."],
        ['אֲנָשִׁים חוֹשְׁבִים שֶׁזּוֹ עֲבוֹדָה עֲצוּבָה.', 'anashim khoshvim shezo avoda atsouva.', 'Les gens pensent que c’est un travail triste.'],
        ['הִיא לֹא עֲצוּבָה. הִיא מְלֵאָה סִפּוּרִים.', 'hi lo atsouva. hi melea sipourim.', 'Il n’est pas triste. Il est plein d’histoires.']
      ],
      quiz: [
        { q: 'Où travaille Noam ?', opts: ['Au bureau des objets trouvés', 'Dans un bus', 'À la police'], a: 0 },
        { q: 'Qu’est-ce que le bureau ne garde pas ?', opts: ['L’argent et les papiers', 'Les parapluies', 'Les valises'], a: 0 },
        { q: 'Au bout de combien de temps un objet s’en va ?', opts: ['Quatre mois', 'Quatre jours', 'Un an'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'Le parapluie rouge', titreHe: 'הַמַּטְרִיָּה הָאֲדֻמָּה',
      phrases: [
        ['בְּיוֹם רִאשׁוֹן בַּבֹּקֶר נִכְנָס אִישׁ זָקֵן.', 'beyom rishon baboker nikhnas ish zaken.', 'Dimanche matin, un vieil homme est entré.'],
        ['הוּא בֶּן שְׁמוֹנִים וְאַחַת, וְהוּא נוֹשֵׁם קָשֶׁה.', 'hou ben shmonim veakhat, vehou noshem kashé.', 'Il a quatre-vingt-un ans et il respire difficilement.'],
        ['"אִבַּדְתִּי מַטְרִיָּה," הוּא אוֹמֵר.', '« ibadeti matriya, » hou omer.', '« J’ai perdu un parapluie », dit-il.'],
        ['"אֵיזוֹ מַטְרִיָּה?" אֲנִי שׁוֹאֵל.', '« eizo matriya ? » ani shoel.', '« Quel parapluie ? » je demande.'],
        ['"אֲדֻמָּה. גְּדוֹלָה. יְשָׁנָה מְאוֹד."', '« adouma. gdola. yeshana meod. »', '« Rouge. Grand. Très vieux. »'],
        ['יֵשׁ לָנוּ שֶׁבַע מַטְרִיּוֹת אֲדֻמּוֹת.', 'yesh lanou shéva matriyot adoumot.', 'Nous avons sept parapluies rouges.'],
        ['אֲנִי מֵבִיא אֶת כֻּלָּן אֶל הַשֻּׁלְחָן.', 'ani mevi et koulan el hashoulkhan.', 'Je les apporte tous sur la table.'],
        ['"זֹאת לֹא שֶׁלִּי. גַּם זֹאת לֹא."', '« zot lo sheli. gam zot lo. »', '« Celui-là n’est pas à moi. Celui-là non plus. »'],
        ['הַמַּטְרִיָּה הַשִּׁשִּׁית קְטַנָּה וַחֲדָשָׁה.', 'hamatriya hashishit ktana vakhadasha.', 'Le sixième parapluie est petit et neuf.'],
        ['הַמַּטְרִיָּה הַשְּׁבִיעִית שְׁבוּרָה קְצָת.', 'hamatriya hashvi-it shvoura ktsat.', 'Le septième parapluie est un peu cassé.'],
        ['הָאִישׁ לוֹקֵחַ אוֹתָהּ וּמְחַיֵּךְ.', 'haish lokéakh ota oumkhayekh.', 'L’homme le prend et sourit.'],
        ['"זֹאת שֶׁלִּי. הַיָּד שְׁבוּרָה כָּכָה עֶשְׂרִים שָׁנָה."', '« zot sheli. hayad shvoura kakha esrim shana. »', '« C’est le mien. La poignée est cassée comme ça depuis vingt ans. »'],
        ['"לָמָּה לֹא לִקְנוֹת חֲדָשָׁה?" אֲנִי שׁוֹאֵל.', '« lama lo liknot khadasha ? » ani shoel.', '« Pourquoi ne pas en acheter un neuf ? » je demande.'],
        ['"הִיא שֶׁל אִשְׁתִּי," הוּא אוֹמֵר.', '« hi shel ishti, » hou omer.', '« Il est à ma femme », dit-il.'],
        ['אֲנִי לֹא שׁוֹאֵל עוֹד שְׁאֵלוֹת.', 'ani lo shoel od sheelot.', 'Je ne pose pas d’autres questions.'],
        ['הוּא חוֹתֵם עַל הַדַּף וְהוֹלֵךְ.', 'hou khotem al hadaf veholekh.', 'Il signe la feuille et s’en va.'],
        ['בַּחוּץ אֵין גֶּשֶׁם. יֵשׁ שֶׁמֶשׁ חֲזָקָה.', 'bakhouts ein guéshem. yesh shémesh khazaka.', 'Dehors il ne pleut pas. Il y a un grand soleil.'],
        ['הוּא פּוֹתֵחַ אֶת הַמַּטְרִיָּה בְּכָל זֹאת.', 'hou potéakh et hamatriya bekhol zot.', 'Il ouvre quand même le parapluie.']
      ],
      quiz: [
        { q: 'Combien de parapluies rouges a le bureau ?', opts: ['Sept', 'Quatre', 'Douze'], a: 0 },
        { q: 'À quoi le vieil homme reconnaît-il le sien ?', opts: ['La poignée est cassée', 'Il est tout neuf', 'Il est très petit'], a: 0 },
        { q: 'Pourquoi tient-il tant à ce parapluie ?', opts: ['Il était à sa femme', 'Il coûte cher', 'Il est rouge'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'La valise verte', titreHe: 'הַמִּזְוָדָה הַיְרֻקָּה',
      phrases: [
        ['בְּיוֹם שֵׁנִי הִגִּיעָה מִזְוָדָה יְרֻקָּה.', 'beyom sheni higuia mizvada yerouka.', 'Lundi, une valise verte est arrivée.'],
        ['הִיא קְטַנָּה, יְשָׁנָה וּכְבֵדָה מְאוֹד.', 'hi ktana, yeshana oukhveda meod.', 'Elle est petite, vieille et très lourde.'],
        ['הִיא בָּאָה מִקַּו חֲמֵשׁ מֵאוֹת וָשֵׁשׁ.', 'hi baa mikav khamesh meot vashesh.', 'Elle vient de la ligne cinq cent six.'],
        ['אֲנִי פּוֹתֵחַ אוֹתָהּ. זֶה הַחֹק.', 'ani potéakh ota. zé hakhok.', "Je l'ouvre. C'est la loi."],
        ['בִּפְנִים יֵשׁ שְׁתֵּי שְׂמָלוֹת כְּחֻלּוֹת.', 'bifnim yesh shtei smalot kkhoulot.', 'Dedans, il y a deux robes bleues.'],
        ['יֵשׁ נַעֲלַיִם שְׁחוֹרוֹת, מִסְפָּר שְׁלוֹשִׁים וָשֶׁבַע.', 'yesh naalayim shkhorot, mispar shloshim vashéva.', 'Il y a des chaussures noires, pointure trente-sept.'],
        ['יֵשׁ סֵפֶר בְּרוּסִית וּמִשְׁקָפַיִם.', 'yesh séfer berousit oumishkafayim.', 'Il y a un livre en russe et des lunettes.'],
        ['יֵשׁ שַׂקִּית עִם עוּגִיּוֹת.', 'yesh sakit im ouguiyot.', 'Il y a un sachet de biscuits.'],
        ['אֵין שֵׁם. אֵין טֶלֶפוֹן. אֵין כְּתֹבֶת.', 'ein shem. ein telefon. ein ktovet.', "Il n'y a pas de nom. Pas de téléphone. Pas d'adresse."],
        ['הַמִּזְוָדָה הַזֹּאת שֶׁל מִישֶׁהִי.', 'hamizvada hazot shel mishéhi.', 'Cette valise est à quelqu’une.'],
        ['אֲנִי שָׂם אוֹתָהּ עַל הַמַּדָּף הַשְּׁלִישִׁי.', 'ani sam ota al hamadaf hashlishi.', 'Je la mets sur la troisième étagère.'],
        ['מִסְפָּר אֶלֶף וּמָאתַיִם וְאַרְבַּע.', 'mispar élef oumatayim vearba.', 'Numéro mille deux cent quatre.'],
        ['אַחֲרֵי שְׁלוֹשָׁה יָמִים בָּאָה אִשָּׁה צְעִירָה.', 'akharei shlosha yamim baa isha tseira.', 'Trois jours après, une jeune femme est venue.'],
        ['"סָבְתָא שֶׁלִּי אִבְּדָה מִזְוָדָה," הִיא אוֹמֶרֶת.', '« savta sheli ibda mizvada, » hi oméret.', '« Ma grand-mère a perdu une valise », dit-elle.'],
        ['"אֵיזֶה צֶבַע?" אֲנִי שׁוֹאֵל.', '« eizé tséva ? » ani shoel.', '« De quelle couleur ? » je demande.'],
        ['"אֲנִי לֹא יוֹדַעַת," הִיא אוֹמֶרֶת. "יְרֻקָּה, נִדְמֶה לִי."', '« ani lo yodaat, » hi oméret. « yerouka, nidmé li. »', '« Je ne sais pas », dit-elle. « Verte, je crois. »'],
        ['"מָה יֵשׁ בִּפְנִים?"', '« ma yesh bifnim ? »', '« Qu’est-ce qu’il y a dedans ? »'],
        ['"עוּגִיּוֹת," הִיא אוֹמֶרֶת. "תָּמִיד יֵשׁ אֶצְלָהּ עוּגִיּוֹת."', '« ouguiyot, » hi oméret. « tamid yesh etsla ouguiyot. »', '« Des biscuits », dit-elle. « Il y a toujours des biscuits chez elle. »']
      ],
      quiz: [
        { q: 'Qu’y a-t-il dans la valise verte ?', opts: ['Des robes, des chaussures, un livre russe', 'De l’argent', 'Un violon'], a: 0 },
        { q: 'Pourquoi Noam ouvre-t-il la valise ?', opts: ['C’est la loi', 'Il est curieux', 'La police le demande'], a: 0 },
        { q: 'Comment la jeune femme reconnaît-elle la valise ?', opts: ['Par les biscuits', 'Par la couleur', 'Par les lunettes'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'C’est à toi ?', titreHe: 'זֶה שֶׁלְּךָ?',
      phrases: [
        ['בְּכָל יוֹם אֲנִי שׁוֹאֵל אֶת אוֹתָהּ שְׁאֵלָה.', 'bekhol yom ani shoel et ota sheela.', 'Chaque jour je pose la même question.'],
        ['"זֶה שֶׁלְּךָ? זֹאת שֶׁלָּךְ?"', '« zé shelkha ? zot shelakh ? »', '« C’est à toi ? Elle est à toi ? »'],
        ['זֹאת לֹא שְׁאֵלָה פְּשׁוּטָה.', 'zot lo sheela pshouta.', 'Ce n’est pas une question simple.'],
        ['אֲנָשִׁים אוֹמְרִים "כֵּן" מַהֵר מְאוֹד.', 'anashim omrim « ken » maher meod.', 'Les gens disent « oui » très vite.'],
        ['יֵשׁ לָנוּ חֹק קָטָן אֶחָד.', 'yesh lanou khok katan ekhad.', 'Nous avons une petite règle.'],
        ['אֲנִי לֹא מַרְאֶה אֶת הַחֵפֶץ קֹדֶם.', 'ani lo maré et hakhéfets kodem.', "Je ne montre pas l'objet d'abord."],
        ['קֹדֶם הֵם צְרִיכִים לְתָאֵר אוֹתוֹ.', 'kodem hem tsrikhim letaer oto.', 'Ils doivent d’abord le décrire.'],
        ['"אֵיזֶה צֶבַע? גָּדוֹל אוֹ קָטָן? מָה יֵשׁ בִּפְנִים?"', '« eizé tséva ? gadol o katan ? ma yesh bifnim ? »', '« Quelle couleur ? Grand ou petit ? Qu’est-ce qu’il y a dedans ? »'],
        ['בַּחֹדֶשׁ הַזֶּה בָּאוּ שְׁנֵי אֲנָשִׁים בִּשְׁבִיל תִּיק אֶחָד.', 'bakhodesh hazé baou shnei anashim bishvil tik ekhad.', 'Ce mois-ci, deux personnes sont venues pour le même sac.'],
        ['הָרִאשׁוֹן אָמַר: "הוּא חוּם. יֵשׁ בּוֹ מַחְשֵׁב."', 'harishon amar : « hou khoum. yesh bo makhshev. »', 'Le premier a dit : « Il est marron. Il y a un ordinateur dedans. »'],
        ['הַשֵּׁנִי אָמַר: "הוּא חוּם וְיֵשׁ בּוֹ מַחְשֵׁב שָׁחוֹר."', 'hasheni amar : « hou khoum veyesh bo makhshev shakhor. »', 'Le second a dit : « Il est marron et il y a un ordinateur noir dedans. »'],
        ['שְׁנֵיהֶם צָדְקוּ.', 'shneihem tsadkou.', 'Les deux avaient raison.'],
        ['שָׁאַלְתִּי: "מָה יֵשׁ בַּכִּיס הַקָּטָן?"', 'shaalti : « ma yesh bakis hakatan ? »', 'J’ai demandé : « Qu’est-ce qu’il y a dans la petite poche ? »'],
        ['הָרִאשׁוֹן לֹא יָדַע.', 'harishon lo yada.', 'Le premier ne savait pas.'],
        ['הַשֵּׁנִי אָמַר: "כַּרְטִיס אוֹטוֹבּוּס וְשָׁלוֹשׁ סֻכָּרִיּוֹת."', 'hasheni amar : « kartis otobous veshalosh soukariyot. »', 'Le second a dit : « Un ticket de bus et trois bonbons. »'],
        ['הַתִּיק הָיָה שֶׁלּוֹ.', 'hatik haya sheló.', 'Le sac était à lui.'],
        ['הָרִאשׁוֹן הָלַךְ בְּלִי לְהַגִּיד שָׁלוֹם.', 'harishon halakh bli lehaguid shalom.', 'Le premier est parti sans dire au revoir.'],
        ['אֲנָשִׁים לֹא גְּנָבִים גְּדוֹלִים. הֵם רַק עֲיֵפִים.', 'anashim lo ganavim gdolim. hem rak ayefim.', 'Les gens ne sont pas de grands voleurs. Ils sont juste fatigués.']
      ],
      quiz: [
        { q: 'Que doivent faire les gens avant de voir l’objet ?', opts: ['Le décrire', 'Payer', 'Montrer leurs papiers'], a: 0 },
        { q: 'Qu’est-ce qui départage les deux hommes ?', opts: ['Le contenu de la petite poche', 'La couleur du sac', 'L’ordinateur'], a: 0 },
        { q: 'Que pense Noam des gens qui mentent ?', opts: ['Qu’ils sont surtout fatigués', 'Que ce sont des voleurs', 'Qu’il faut appeler la police'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'Le sac marron', titreHe: 'הַתִּיק הֶחוּם',
      phrases: [
        ['בְּיוֹם שְׁלִישִׁי, בַּסּוֹף שֶׁל אוֹקְטוֹבֶּר, הִגִּיעַ תִּיק חוּם.', 'beyom shlishi, basof shel oktober, higuia tik khoum.', 'Mardi, à la fin du mois d’octobre, un sac marron est arrivé.'],
        ['הוּא בָּא מִקַּו אַרְבָּעִים, מִבְּאֵר שֶׁבַע.', 'hou ba mikav arbaim, mi-Beer Shéva.', 'Il venait de la ligne quarante, de Beer-Sheva.'],
        ['הוּא גָּדוֹל, מֵעוֹר, וְהָעוֹר קָרוּעַ קְצָת.', 'hou gadol, meor, vehaor karoua ktsat.', 'Il est grand, en cuir, et le cuir est un peu déchiré.'],
        ['אֲנִי פּוֹתֵחַ אוֹתוֹ בִּשְׁתַּיִם אַחֲרֵי הַצָּהֳרַיִם.', 'ani potéakh oto bishtayim akharei hatsohorayim.', "Je l'ouvre à deux heures de l'après-midi."],
        ['אֵין בּוֹ בְּגָדִים. אֵין בּוֹ מַחְשֵׁב.', 'ein bo bgadim. ein bo makhshev.', "Il n'y a pas de vêtements dedans. Pas d'ordinateur."],
        ['יֵשׁ בּוֹ צִיּוּרִים שֶׁל יֶלֶד.', 'yesh bo tsiyourim shel yéled.', 'Il y a dedans des dessins d’enfant.'],
        ['אֲנִי סוֹפֵר אוֹתָם: עֶשְׂרִים וּשְׁלוֹשָׁה צִיּוּרִים.', 'ani sofer otam : esrim oushlosha tsiyourim.', 'Je les compte : vingt-trois dessins.'],
        ['יֵשׁ גַּם מַחְבֶּרֶת כְּחֻלָּה דַּקָּה.', 'yesh gam makhbéret kkhoula daka.', 'Il y a aussi un cahier bleu, mince.'],
        ['וְיֵשׁ חֻלְצָה קְטַנָּה שֶׁל יֶלֶד, צְהֻבָּה.', 'veyesh khoultsa ktana shel yéled, tsehouba.', 'Et il y a un petit tee-shirt d’enfant, jaune.'],
        ['הַחֻלְצָה נְקִיָּה וּמְקֻפֶּלֶת.', 'hakhoultsa nekiya oumkoupélet.', 'Le tee-shirt est propre et plié.'],
        ['אֵין שֵׁם עַל הַתִּיק.', 'ein shem al hatik.', "Il n'y a pas de nom sur le sac."],
        ['אֵין טֶלֶפוֹן בַּמַּחְבֶּרֶת.', 'ein telefon bamakhbéret.', "Il n'y a pas de téléphone dans le cahier."],
        ['הַמַּחְבֶּרֶת רֵיקָה חוּץ מֵעַמּוּד אֶחָד.', 'hamakhbéret reika khouts meamoud ekhad.', 'Le cahier est vide sauf une page.'],
        ['בָּעַמּוּד כָּתוּב: "יוֹם רִאשׁוֹן, שְׁתַּיִם עֶשְׂרֵה וָחֵצִי."', 'baamoud katouv : « yom rishon, shteim esré vakhétsi. »', 'Sur la page il est écrit : « Dimanche, midi et demi. »'],
        ['אֲנִי שָׂם אֶת הַתִּיק עַל הַמַּדָּף הָרִאשׁוֹן.', 'ani sam et hatik al hamadaf harishon.', 'Je mets le sac sur la première étagère.'],
        ['הַמַּדָּף הָרִאשׁוֹן הוּא לַדְּבָרִים שֶׁאֲנִי אוֹהֵב.', 'hamadaf harishon hou lad-vrim sheani ohev.', "La première étagère est pour les choses que j'aime."],
        ['מִסְפָּר אֶלֶף שְׁלוֹשׁ מֵאוֹת תִּשְׁעִים.', 'mispar élef shalosh meot tishim.', 'Numéro mille trois cent quatre-vingt-dix.'],
        ['אֲנִי בָּטוּחַ שֶׁמִּישֶׁהוּ יָבוֹא מָחָר.', 'ani batouakh shemishéhou yavo makhar.', 'Je suis sûr que quelqu’un viendra demain.']
      ],
      quiz: [
        { q: 'Qu’y a-t-il dans le sac marron ?', opts: ['Vingt-trois dessins d’enfant', 'Un ordinateur', 'Des robes bleues'], a: 0 },
        { q: 'Qu’est-ce qui est écrit dans le cahier ?', opts: ['« Dimanche, midi et demi »', 'Un numéro de téléphone', 'Un nom'], a: 0 },
        { q: 'Pourquoi Noam met-il le sac sur la première étagère ?', opts: ['C’est celle des choses qu’il aime', 'Elle est vide', 'C’est la règle'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'Vingt-trois dessins', titreHe: 'עֶשְׂרִים וּשְׁלוֹשָׁה צִיּוּרִים',
      phrases: [
        ['בָּעֶרֶב אֲנִי מִסְתַּכֵּל עַל הַצִּיּוּרִים.', 'baérev ani mistakel al hatsiyourim.', 'Le soir, je regarde les dessins.'],
        ['הַיֶּלֶד מְצַיֵּר תָּמִיד אֶת אוֹתוֹ בַּיִת.', 'hayéled metsayer tamid et oto bayit.', 'L’enfant dessine toujours la même maison.'],
        ['הַבַּיִת לָבָן וְהַגַּג אָדֹם.', 'habayit lavan vehagag adom.', 'La maison est blanche et le toit est rouge.'],
        ['יֵשׁ חַלּוֹן אֶחָד גָּדוֹל וּשְׁנֵי חַלּוֹנוֹת קְטַנִּים.', 'yesh khalon ekhad gadol oushnei khalonot ktanim.', 'Il y a une grande fenêtre et deux petites fenêtres.'],
        ['לְיַד הַבַּיִת יֵשׁ עֵץ יָרֹק גָּדוֹל.', 'leyad habayit yesh ets yarok gadol.', 'À côté de la maison il y a un grand arbre vert.'],
        ['בְּכָל צִיּוּר יֵשׁ שְׁלוֹשָׁה אֲנָשִׁים.', 'bekhol tsiyour yesh shlosha anashim.', 'Dans chaque dessin il y a trois personnes.'],
        ['אִישׁ גָּדוֹל, אִשָּׁה גְּדוֹלָה וְיֶלֶד קָטָן.', 'ish gadol, isha gdola veyéled katan.', 'Un grand homme, une grande femme et un petit garçon.'],
        ['בַּצִּיּוּר הַשְּׁנֵים עָשָׂר יֵשׁ רַק שְׁנַיִם.', 'batsiyour hashneim asar yesh rak shnayim.', 'Dans le douzième dessin il n’y en a que deux.'],
        ['הָאִישׁ הַגָּדוֹל וְהַיֶּלֶד הַקָּטָן.', 'haish hagadol vehayéled hakatan.', 'Le grand homme et le petit garçon.'],
        ['הָאִשָּׁה לֹא שָׁם.', 'haisha lo sham.', 'La femme n’est pas là.'],
        ['בַּצִּיּוּרִים שֶׁאַחֲרֵי זֶה, הִיא כְּבָר לֹא חוֹזֶרֶת.', 'batsiyourim sheakharei zé, hi kvar lo khozéret.', 'Dans les dessins d’après, elle ne revient plus.'],
        ['בַּצִּיּוּר הָאַחֲרוֹן הַבַּיִת כָּחֹל, לֹא לָבָן.', 'batsiyour haakharon habayit kakhol, lo lavan.', 'Dans le dernier dessin, la maison est bleue, pas blanche.'],
        ['מֵאֲחוֹרֵי כָּל צִיּוּר יֵשׁ מִסְפָּר.', 'meakhorei kol tsiyour yesh mispar.', 'Derrière chaque dessin il y a un numéro.'],
        ['אַחַת, שְׁתַּיִם, שָׁלוֹשׁ, עַד עֶשְׂרִים וְשָׁלוֹשׁ.', 'akhat, shtayim, shalosh, ad esrim veshalosh.', 'Un, deux, trois, jusqu’à vingt-trois.'],
        ['מִישֶׁהוּ גָּדוֹל כָּתַב אֶת הַמִּסְפָּרִים.', 'mishéhou gadol katav et hamisparim.', 'Quelqu’un de grand a écrit les numéros.'],
        ['זֶה לֹא תִּיק שֶׁל יֶלֶד.', 'zé lo tik shel yéled.', "Ce n'est pas le sac d'un enfant."],
        ['זֶה תִּיק שֶׁל אַבָּא.', 'zé tik shel aba.', "C'est le sac d'un père."],
        ['אֲנִי סוֹגֵר אֶת הַמִּשְׂרָד בְּשֶׁבַע וְלֹא הוֹלֵךְ הַבַּיְתָה מִיָּד.', 'ani soguer et hamisrad beshéva veló holekh habayta miyad.', 'Je ferme le bureau à sept heures et je ne rentre pas tout de suite.']
      ],
      quiz: [
        { q: 'Que dessine toujours l’enfant ?', opts: ['La même maison', 'Des bus', 'La mer'], a: 0 },
        { q: 'Qu’est-ce qui change à partir du douzième dessin ?', opts: ['La femme n’est plus là', 'La maison disparaît', 'L’arbre tombe'], a: 0 },
        { q: 'Que comprend Noam ?', opts: ['Que c’est le sac d’un père', 'Que c’est le sac d’un enfant', 'Que c’est le sac d’une école'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'Personne ne vient', titreHe: 'אַף אֶחָד לֹא בָּא',
      phrases: [
        ['עוֹבֵר שָׁבוּעַ. אַף אֶחָד לֹא בָּא.', 'over shavoua. af ekhad lo ba.', 'Une semaine passe. Personne ne vient.'],
        ['עוֹבֵר חֹדֶשׁ. אַף אֶחָד לֹא בָּא.', 'over khodesh. af ekhad lo ba.', 'Un mois passe. Personne ne vient.'],
        ['כָּל בֹּקֶר אֲנִי מִסְתַּכֵּל עַל הַמַּדָּף הָרִאשׁוֹן.', 'kol boker ani mistakel al hamadaf harishon.', 'Chaque matin je regarde la première étagère.'],
        ['הַתִּיק הֶחוּם עוֹד שָׁם.', 'hatik hekhoum od sham.', 'Le sac marron est encore là.'],
        ['דָּנָה עוֹבֶדֶת אִתִּי בַּמִּשְׂרָד.', 'Dana ovédet iti bamisrad.', 'Dana travaille avec moi au bureau.'],
        ['הִיא בַּת חֲמִשִּׁים וּשְׁתַּיִם וְהִיא פֹּה כְּבָר תֵּשַׁע עֶשְׂרֵה שָׁנִים.', 'hi bat khamishim oushtayim vehi po kvar tsha esré shanim.', 'Elle a cinquante-deux ans et elle est là depuis dix-neuf ans.'],
        ['"אַל תִּתְחַבֵּר לַחֲפָצִים," הִיא אוֹמֶרֶת לִי.', '« al titkhaber lakhafatsim, » hi oméret li.', '« Ne t’attache pas aux objets », me dit-elle.'],
        ['"אֲנִי לֹא מְחֻבָּר," אֲנִי אוֹמֵר.', '« ani lo mekhoubar, » ani omer.', '« Je ne suis pas attaché », je dis.'],
        ['זֶה לֹא נָכוֹן וּשְׁנֵינוּ יוֹדְעִים.', 'zé lo nakhon oushneinou yodim.', 'Ce n’est pas vrai et nous le savons tous les deux.'],
        ['הַחֹק אוֹמֵר: אַרְבָּעָה חֳדָשִׁים.', 'hakhok omer : arbaa khodashim.', 'La loi dit : quatre mois.'],
        ['אַחֲרֵי אַרְבָּעָה חֳדָשִׁים הַכֹּל הוֹלֵךְ לַעֲמוּתָה.', 'akharei arbaa khodashim hakol holekh laamouta.', 'Au bout de quatre mois, tout va à une association.'],
        ['לַתִּיק יֵשׁ זְמַן עַד הָאֶחָד בְּמַרְס.', 'latik yesh zman ad haekhad bemars.', "Le sac a jusqu'au premier mars."],
        ['בְּיַנּוּאָר אֲנִי מַתְחִיל לַעֲשׂוֹת דְּבָרִים אֲסוּרִים קְצָת.', 'beyanouar ani matkhil laassot dvarim assourim ktsat.', 'En janvier, je commence à faire des choses un peu interdites.'],
        ['אֲנִי מְצַלֵּם אֶת הַצִּיּוּר הָרִאשׁוֹן.', 'ani metsalem et hatsiyour harishon.', 'Je photographie le premier dessin.'],
        ['אֲנִי שָׂם אֶת הַתְּמוּנָה עַל הַקִּיר בַּתַּחֲנָה.', 'ani sam et hatmouna al hakir batakhana.', 'Je mets la photo au mur de la gare.'],
        ['כּוֹתֵב עָלֶיהָ: "מִי צִיֵּר אֶת הַבַּיִת הַזֶּה?"', 'kotev aléha : « mi tsiyer et habayit hazé ? »', 'J’écris dessus : « Qui a dessiné cette maison ? »'],
        ['וְאֶת מִסְפַּר הַטֶּלֶפוֹן שֶׁל הַמִּשְׂרָד.', 'veet mispar hatelefon shel hamisrad.', 'Et le numéro de téléphone du bureau.'],
        ['דָּנָה רוֹאָה אֶת זֶה וְלֹא אוֹמֶרֶת כְּלוּם.', 'Dana roa et zé veló oméret kloum.', 'Dana le voit et ne dit rien.']
      ],
      quiz: [
        { q: 'Combien de temps le bureau garde-t-il un objet ?', opts: ['Quatre mois', 'Un mois', 'Un an'], a: 0 },
        { q: 'Que conseille Dana à Noam ?', opts: ['De ne pas s’attacher aux objets', 'De jeter le sac', 'D’appeler la police'], a: 0 },
        { q: 'Que fait Noam en janvier ?', opts: ['Il affiche une photo du dessin dans la gare', 'Il garde le sac chez lui', 'Il ouvre une enquête'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'Une photo dans la poche', titreHe: 'תְּמוּנָה בַּכִּיס',
      phrases: [
        ['בְּפֶבְּרוּאָר אֲנִי פּוֹתֵחַ אֶת הַתִּיק שׁוּב.', 'befebrouar ani potéakh et hatik shouv.', 'En février, j’ouvre le sac de nouveau.'],
        ['יֵשׁ בּוֹ כִּיס קָטָן שֶׁלֹּא רָאִיתִי.', 'yesh bo kis katan sheló raiti.', "Il y a dedans une petite poche que je n'avais pas vue."],
        ['בַּכִּיס יֵשׁ תְּמוּנָה.', 'bakis yesh tmouna.', 'Dans la poche il y a une photo.'],
        ['בַּתְּמוּנָה: אִישׁ, יֶלֶד, וְאוֹטוֹבּוּס.', 'batmouna : ish, yéled, veotobous.', 'Sur la photo : un homme, un enfant, et un bus.'],
        ['הַיֶּלֶד בֶּן חָמֵשׁ אוֹ שֵׁשׁ.', 'hayéled ben khamesh o shesh.', "L'enfant a cinq ou six ans."],
        ['הוּא לוֹבֵשׁ חֻלְצָה צְהֻבָּה.', 'hou lovesh khoultsa tsehouba.', 'Il porte un tee-shirt jaune.'],
        ['אוֹתָהּ חֻלְצָה שֶׁנִּמְצֵאת בַּתִּיק.', 'ota khoultsa shenimtset batik.', 'Le même tee-shirt que celui qui est dans le sac.'],
        ['עַל הָאוֹטוֹבּוּס כָּתוּב מִסְפָּר: אַרְבָּעִים.', 'al haotobous katouv mispar : arbaim.', 'Sur le bus il y a un numéro écrit : quarante.'],
        ['מֵאֲחוֹרֵי הַתְּמוּנָה כָּתוּב: "אָבִיב, בֶּן חָמֵשׁ."', 'meakhorei hatmouna katouv : « Aviv, ben khamesh. »', 'Derrière la photo il est écrit : « Aviv, cinq ans. »'],
        ['אָבִיב. יֵשׁ לִי שֵׁם.', 'Aviv. yesh li shem.', 'Aviv. J’ai un nom.'],
        ['אֲנִי מִתְקַשֵּׁר לַחֶבְרָה שֶׁל הָאוֹטוֹבּוּסִים.', 'ani mitkasher lakhevra shel haotobousim.', 'J’appelle la compagnie de bus.'],
        ['"אֲנִי מְחַפֵּשׂ אִישׁ מִקַּו אַרְבָּעִים," אֲנִי אוֹמֵר.', '« ani mekhapes ish mikav arbaim, » ani omer.', '« Je cherche un homme de la ligne quarante », je dis.'],
        ['הַפָּקִיד צוֹחֵק. "יֵשׁ שָׁם אֶלֶף אֲנָשִׁים בְּיוֹם."', 'hapakid tsokhek. « yesh sham élef anashim beyom. »', "L'employé rit. « Il y a là mille personnes par jour. »"],
        ['אֲנִי מֵבִין שֶׁזֶּה לֹא יַעֲזֹר.', 'ani mevin shezé lo yaazor.', 'Je comprends que ça ne servira à rien.'],
        ['אֲבָל בְּיוֹם חֲמִישִׁי מְצַלְצֵל הַטֶּלֶפוֹן.', 'aval beyom khamishi metsaltsel hatelefon.', 'Mais le jeudi, le téléphone sonne.'],
        ['קוֹל שֶׁל אִשָּׁה: "רָאִיתִי אֶת הַתְּמוּנָה בַּתַּחֲנָה."', 'kol shel isha : « raiti et hatmouna batakhana. »', "Une voix de femme : « J'ai vu la photo dans la gare. »"],
        ['"אֲנִי מַכִּירָה אֶת הַבַּיִת הַזֶּה."', '« ani makira et habayit hazé. »', '« Je connais cette maison. »'],
        ['"הוּא לֹא בְּתֵל אָבִיב. הוּא בְּמוֹשָׁב לְיַד בְּאֵר שֶׁבַע."', '« hou lo beTel Aviv. hou bemoshav leyad Beer Shéva. »', '« Elle n’est pas à Tel-Aviv. Elle est dans un mochav près de Beer-Sheva. »']
      ],
      quiz: [
        { q: 'Que trouve Noam dans la petite poche ?', opts: ['Une photo', 'Un téléphone', 'De l’argent'], a: 0 },
        { q: 'Comment s’appelle l’enfant ?', opts: ['Aviv', 'Noam', 'Dana'], a: 0 },
        { q: 'Qui téléphone le jeudi ?', opts: ['Une femme qui reconnaît la maison', 'Le père', 'La compagnie de bus'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'L’homme du sac', titreHe: 'הָאִישׁ שֶׁל הַתִּיק',
      phrases: [
        ['בְּיוֹם רִאשׁוֹן, בִּשְׁתַּיִם עֶשְׂרֵה וָחֵצִי, נִכְנָס אִישׁ.', 'beyom rishon, bishteim esré vakhétsi, nikhnas ish.', 'Dimanche, à midi et demi, un homme est entré.'],
        ['הוּא בֶּן אַרְבָּעִים וְאַחַת. הוּא גָּבוֹהַּ וְרָזֶה.', 'hou ben arbaim veakhat. hou gavoa verazé.', 'Il a quarante et un ans. Il est grand et maigre.'],
        ['הוּא לֹא אוֹמֵר שָׁלוֹם.', 'hou lo omer shalom.', 'Il ne dit pas bonjour.'],
        ['"יֵשׁ לָכֶם תִּיק חוּם?" הוּא שׁוֹאֵל.', '« yesh lakhem tik khoum ? » hou shoel.', '« Vous avez un sac marron ? » demande-t-il.'],
        ['"מָה יֵשׁ בִּפְנִים?" אֲנִי שׁוֹאֵל.', '« ma yesh bifnim ? » ani shoel.', '« Qu’est-ce qu’il y a dedans ? » je demande.'],
        ['הוּא שׁוֹתֵק הַרְבֵּה זְמַן.', 'hou shotek harbé zman.', 'Il se tait longtemps.'],
        ['"עֶשְׂרִים וּשְׁלוֹשָׁה צִיּוּרִים," הוּא אוֹמֵר.', '« esrim oushlosha tsiyourim, » hou omer.', '« Vingt-trois dessins », dit-il.'],
        ['"וּמָה עוֹד?"', '« ouma od ? »', '« Et quoi d’autre ? »'],
        ['"חֻלְצָה צְהֻבָּה. מִסְפָּר אַרְבַּע."', '« khoultsa tsehouba. mispar arba. »', '« Un tee-shirt jaune. Taille quatre. »'],
        ['אֲנִי מֵבִיא לוֹ אֶת הַתִּיק.', 'ani mevi lo et hatik.', 'Je lui apporte le sac.'],
        ['הוּא לֹא פּוֹתֵחַ אוֹתוֹ. הוּא רַק שָׂם עָלָיו יָד.', 'hou lo potéakh oto. hou rak sam alav yad.', 'Il ne l’ouvre pas. Il pose seulement une main dessus.'],
        ['"אִבַּדְתִּי אוֹתוֹ בְּאוֹקְטוֹבֶּר," הוּא אוֹמֵר.', '« ibadeti oto beoktober, » hou omer.', '« Je l’ai perdu en octobre », dit-il.'],
        ['"לָמָּה בָּאתָ רַק עַכְשָׁו?" אֲנִי שׁוֹאֵל.', '« lama bata rak akhshav ? » ani shoel.', '« Pourquoi venez-vous seulement maintenant ? » je demande.'],
        ['"כִּי חָשַׁבְתִּי שֶׁאֲנִי לֹא זַכַּאי," הוּא אוֹמֵר.', '« ki khashavti sheani lo zakai, » hou omer.', '« Parce que je pensais que je n’y avais pas droit », dit-il.'],
        ['אָבִיב בֶּן שְׁתֵּים עֶשְׂרֵה עַכְשָׁו, וְגָר עִם אִמָּא שֶׁלּוֹ.', 'Aviv ben shteim esré akhshav, vegar im ima sheló.', 'Aviv a douze ans maintenant, et il vit avec sa mère.'],
        ['הָאִישׁ רוֹאֶה אוֹתוֹ פַּעַם בְּחֹדֶשׁ.', 'haish roé oto paam bekhodesh.', "L'homme le voit une fois par mois."],
        ['הוּא חוֹתֵם עַל הַדַּף. הַיָּד שֶׁלּוֹ רוֹעֶדֶת.', 'hou khotem al hadaf. hayad sheló roédet.', 'Il signe la feuille. Sa main tremble.'],
        ['בַּדֶּלֶת הוּא עוֹצֵר וְאוֹמֵר: "אַתָּה רוֹצֶה אֶחָד?"', 'badélet hou otser veomer : « ata rotsé ekhad ? »', 'À la porte il s’arrête et dit : « Vous en voulez un ? »']
      ],
      quiz: [
        { q: 'Comment l’homme prouve-t-il que le sac est à lui ?', opts: ['Il décrit les dessins et le tee-shirt', 'Il montre ses papiers', 'Il donne un numéro'], a: 0 },
        { q: 'Pourquoi n’est-il pas venu plus tôt ?', opts: ['Il pensait ne pas y avoir droit', 'Il était à l’étranger', 'Il ne savait pas où chercher'], a: 0 },
        { q: 'Que propose-t-il à Noam à la porte ?', opts: ['Un dessin', 'De l’argent', 'Un café'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'Un dessin sur mon mur', titreHe: 'צִיּוּר עַל הַקִּיר שֶׁלִּי',
      phrases: [
        ['לָקַחְתִּי אֶת הַצִּיּוּר מִסְפָּר שְׁתֵּים עֶשְׂרֵה.', 'lakakhti et hatsiyour mispar shteim esré.', 'J’ai pris le dessin numéro douze.'],
        ['זֶה הַצִּיּוּר עִם שְׁנֵי אֲנָשִׁים בִּלְבַד.', 'zé hatsiyour im shnei anashim bilvad.', 'C’est le dessin avec deux personnes seulement.'],
        ['הוּא תָּלוּי עַל הַקִּיר שֶׁלִּי בַּבַּיִת.', 'hou taloui al hakir sheli babayit.', 'Il est accroché au mur chez moi.'],
        ['הַבַּיִת בַּצִּיּוּר לָבָן, הַגַּג אָדֹם, הָעֵץ יָרֹק.', 'habayit batsiyour lavan, hagag adom, haets yarok.', 'La maison du dessin est blanche, le toit rouge, l’arbre vert.'],
        ['דָּנָה אָמְרָה שֶׁזֶּה אָסוּר. הִיא צוֹדֶקֶת.', 'Dana amra shezé assour. hi tsodéket.', 'Dana a dit que c’était interdit. Elle a raison.'],
        ['הִיא גַּם אָמְרָה שֶׁהוּא יָפֶה.', 'hi gam amra shehou yafé.', 'Elle a dit aussi qu’il était beau.'],
        ['עַכְשָׁו עוֹבְרִים שִׁשָּׁה חֳדָשִׁים.', 'akhshav ovrim shisha khodashim.', 'Maintenant six mois ont passé.'],
        ['עַל הַמַּדָּפִים יֵשׁ שֵׁשׁ מֵאוֹת חֲפָצִים חֲדָשִׁים.', 'al hamadafim yesh shesh meot khafatsim khadashim.', 'Sur les étagères il y a six cents nouveaux objets.'],
        ['יֵשׁ מַטְרִיּוֹת, יֵשׁ מִזְוָדוֹת, יֵשׁ מִשְׁקָפַיִם.', 'yesh matriyot, yesh mizvadot, yesh mishkafayim.', 'Il y a des parapluies, des valises, des lunettes.'],
        ['יֵשׁ גִּיטָרָה אַחַת וְאֵין לָהּ בְּעָלִים.', 'yesh guitara akhat veein la bealim.', 'Il y a une guitare et elle n’a pas de propriétaire.'],
        ['כָּל חֵפֶץ פֹּה הוּא שֶׁל מִישֶׁהוּ.', 'kol khéfets po hou shel mishéhou.', 'Chaque objet ici est à quelqu’un.'],
        ['הָאֲנָשִׁים לֹא מְאַבְּדִים רַק חֲפָצִים.', 'haanashim lo meabdim rak khafatsim.', 'Les gens ne perdent pas que des objets.'],
        ['הַתִּיק הֶחוּם חָזַר הַבַּיְתָה.', 'hatik hekhoum khazar habayta.', 'Le sac marron est rentré chez lui.'],
        ['אָבִיב בֶּן שְׁתֵּים עֶשְׂרֵה. הוּא כְּבָר לֹא מְצַיֵּר בָּתִּים.', 'Aviv ben shteim esré. hou kvar lo metsayer batim.', 'Aviv a douze ans. Il ne dessine plus de maisons.'],
        ['אַבָּא שֶׁלּוֹ שָׁלַח לִי תְּמוּנָה בְּמַרְס.', 'aba sheló shalakh li tmouna bemars.', 'Son père m’a envoyé une photo en mars.'],
        ['בַּתְּמוּנָה הֵם שְׁנֵיהֶם, לְיַד אוֹטוֹבּוּס אַרְבָּעִים.', 'batmouna hem shneihem, leyad otobous arbaim.', 'Sur la photo ils sont tous les deux, à côté du bus quarante.'],
        ['אֲנִי עוֹבֵד פֹּה שָׁלוֹשׁ שָׁנִים וַחֲצִי.', 'ani oved po shalosh shanim vakhatsi.', 'Je travaille ici depuis trois ans et demi.'],
        ['עוֹד לֹא אִבַּדְתִּי כְּלוּם. אֲבָל אֲנִי יוֹדֵעַ אֵיפֹה לְחַפֵּשׂ.', 'od lo ibadeti kloum. aval ani yodéa eifo lekhapes.', "Je n'ai encore rien perdu. Mais je sais où chercher."]
      ],
      quiz: [
        { q: 'Quel dessin Noam a-t-il gardé ?', opts: ['Le numéro douze', 'Le premier', 'Le dernier'], a: 0 },
        { q: 'Que fait Aviv maintenant ?', opts: ['Il ne dessine plus de maisons', 'Il dessine tous les jours', 'Il habite chez son père'], a: 0 },
        { q: 'Comment finit le roman ?', opts: ['Noam dit qu’il sait où chercher', 'Noam quitte le bureau', 'Le sac revient'], a: 0 }
      ]
    }
  ]
};
