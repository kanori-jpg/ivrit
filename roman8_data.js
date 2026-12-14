/* Huitième roman : « Le taxi de Ronit » (הַמּוֹנִית שֶׁל רוֹנִית), dix courses dans Tel-Aviv.
   Niveau facile : phrases courtes, presque tout au présent. Son terrain de grammaire à lui :
   LES QUESTIONS — לְאָן? מֵאַיִן? מִי? מָה? אֵיפֹה? מָתַי? לָמָּה? אֵיךְ? כַּמָּה? אֵיזֶה?
   Une chauffeuse de taxi passe ses journées à en poser ; chaque chapitre est un passager.
   Dix chapitres de dix-huit phrases. Narratrice : une femme de quarante-quatre ans. */
const ROMAN8 = {
  id: 'monit',
  titre: 'Le taxi de Ronit',
  titreHe: 'הַמּוֹנִית שֶׁל רוֹנִית',
  em: '🚕',
  niveau: 'Facile',
  accroche: 'Dix passagers, dix questions, une ville entière.',
  resume: "Ronit conduit un taxi à Tel-Aviv depuis douze ans. Elle commence à cinq heures du matin et elle demande toujours la même chose : « Où allez-vous ? » Un roman tout en questions — et en réponses auxquelles elle ne s'attendait pas.",
  chapitres: [
    {
      num: 1, titre: 'Le premier passager', titreHe: 'הַנּוֹסֵעַ הָרִאשׁוֹן',
      phrases: [
        ['שְׁמִי רוֹנִית. אֲנִי בַּת אַרְבָּעִים וְאַרְבַּע.', 'shmi Ronit. ani bat arbaim vearba.', "Je m'appelle Ronit. J'ai quarante-quatre ans."],
        ['אֲנִי נַהֶגֶת מוֹנִית בְּתֵל אָבִיב.', 'ani naheguet monit beTel Aviv.', 'Je suis chauffeuse de taxi à Tel-Aviv.'],
        ['אֲנִי עוֹשָׂה אֶת זֶה שְׁתֵּים עֶשְׂרֵה שָׁנִים.', 'ani osa et ze shteim esre shanim.', 'Je fais ça depuis douze ans.'],
        ['אֲנִי קָמָה כָּל בֹּקֶר בְּחָמֵשׁ.', 'ani kama kol boker bekhamesh.', 'Je me lève tous les matins à cinq heures.'],
        ['הַנּוֹסֵעַ הָרִאשׁוֹן תָּמִיד נוֹסֵעַ לִשְׂדֵה הַתְּעוּפָה.', 'hanosea harishon tamid nosea lisde hateufa.', "Le premier passager va toujours à l'aéroport."],
        ['"בֹּקֶר טוֹב. לְאָן?" אֲנִי שׁוֹאֶלֶת.', 'boker tov. lean? ani shoelet.', '« Bonjour. Où allez-vous ? » je demande.'],
        ['"לִשְׂדֵה הַתְּעוּפָה," הוּא אוֹמֵר. "טֶרְמִינָל שָׁלוֹשׁ."', 'lisde hateufa, hu omer. terminal shalosh.', "« À l'aéroport », dit-il. « Terminal trois. »"],
        ['"לְאֵיזֶה מָקוֹם אַתָּה טָס?"', 'leeze makom ata tas?', '« Pour quel endroit vous envolez-vous ? »'],
        ['"לְבֶּרְלִין. לַעֲבוֹדָה."', 'leBerlin. laavoda.', '« Pour Berlin. Pour le travail. »'],
        ['"כַּמָּה זְמַן אַתָּה נִשְׁאָר שָׁם?"', 'kama zman ata nishar sham?', '« Combien de temps restez-vous là-bas ? »'],
        ['"אַרְבָּעָה יָמִים."', 'arbaa yamim.', '« Quatre jours. »'],
        ['אַחֲרֵי זֶה הוּא לֹא מְדַבֵּר.', 'akharei ze hu lo medaber.', 'Après ça, il ne parle plus.'],
        ['רֹב הָאֲנָשִׁים לֹא רוֹצִים לְדַבֵּר בְּחָמֵשׁ וָחֵצִי.', 'rov haanashim lo rotsim ledaber bekhamesh vakhetsi.', 'La plupart des gens ne veulent pas parler à cinq heures et demie.'],
        ['זֶה בְּסֵדֶר. אֲנִי מַכִּירָה אֶת הַשֶּׁקֶט הַזֶּה.', 'ze beseder. ani makira et hashéket haze.', "C'est bien ainsi. Je connais ce silence."],
        ['הַכְּבִישׁ רֵיק, וְהַשָּׁמַיִם מַתְחִילִים לִהְיוֹת כְּתֻמִּים.', 'hakvish reik, vehashamayim matkhilim lihyot ketumim.', 'La route est vide, et le ciel commence à devenir orange.'],
        ['בַּמַּרְאָה אֲנִי רוֹאָה שֶׁהוּא נִרְדָּם.', 'bamara ani roa shehu nirdam.', "Dans le rétroviseur, je vois qu'il s'endort."],
        ['אֲנִי נוֹסַעַת לְאַט יוֹתֵר.', 'ani nosaat leat yoter.', 'Je roule un peu plus lentement.'],
        ['יֵשׁ יָמִים שֶׁאֲנִי אוֹהֶבֶת אֶת הָעֲבוֹדָה הַזֹּאת מְאוֹד.', 'yesh yamim sheani ohévet et haavoda hazot meod.', "Il y a des jours où j'aime beaucoup ce travail."]
      ],
      quiz: [
        { q: 'Depuis combien de temps Ronit conduit-elle un taxi ?', opts: ['Depuis douze ans', 'Depuis quatre ans', 'Depuis vingt ans'], a: 0 },
        { q: 'Où va le premier passager ?', opts: ["À l'aéroport", 'Au marché', 'À Jérusalem'], a: 0 },
        { q: 'Que fait Ronit quand elle voit que le passager s’endort ?', opts: ['Elle roule plus lentement', 'Elle met la radio', 'Elle le réveille'], a: 0 }
      ]
    },
    {
      num: 2, titre: 'La femme qui pleure', titreHe: 'הָאִשָּׁה שֶׁבּוֹכָה',
      phrases: [
        ['בְּשֶׁבַע וָרֶבַע אִשָּׁה עוֹלָה לַמּוֹנִית בִּרְחוֹב אַרְלוֹזוֹרוֹב.', 'besheva varéva isha ola lamonit birkhov Arlozorov.', 'À sept heures et quart, une femme monte dans le taxi rue Arlozorov.'],
        ['הִיא בַּת שְׁלוֹשִׁים, אוּלַי פָּחוֹת.', 'hi bat shloshim, ulai pakhot.', 'Elle a trente ans, peut-être moins.'],
        ['"לְאָן?" אֲנִי שׁוֹאֶלֶת.', 'lean? ani shoelet.', '« Où allez-vous ? » je demande.'],
        ['"לְבֵית הַחוֹלִים."', 'leveit hakholim.', "« À l'hôpital. »"],
        ['אַחֲרֵי שְׁתֵּי דַּקּוֹת הִיא מַתְחִילָה לִבְכּוֹת.', 'akharei shtei dakot hi matkhila livkot.', 'Au bout de deux minutes, elle se met à pleurer.'],
        ['אֲנִי לֹא שׁוֹאֶלֶת לָמָּה.', 'ani lo shoelet lama.', 'Je ne demande pas pourquoi.'],
        ['אַחֲרֵי שְׁתֵּים עֶשְׂרֵה שָׁנִים אֲנִי יוֹדַעַת מָתַי לִשְׁאֹל וּמָתַי לֹא.', 'akharei shteim esre shanim ani yodaat matai lishol umatai lo.', 'Après douze ans, je sais quand demander et quand non.'],
        ['אֲנִי נוֹתֶנֶת לָהּ מִמְחָטוֹת וּמַמְשִׁיכָה לִנְסֹעַ.', 'ani noténet la mimkhatot umamshikha linsoa.', 'Je lui donne des mouchoirs et je continue de rouler.'],
        ['"אַתְּ רוֹצָה מוּסִיקָה?" אֲנִי שׁוֹאֶלֶת.', 'at rotsa musika? ani shoelet.', '« Vous voulez de la musique ? » je demande.'],
        ['"לֹא, תּוֹדָה."', 'lo, toda.', '« Non, merci. »'],
        ['לִפְנֵי בֵּית הַחוֹלִים הִיא אוֹמֶרֶת: "אַבָּא שֶׁלִּי."', 'lifnei veit hakholim hi omeret: aba sheli.', "Devant l'hôpital, elle dit : « Mon père. »"],
        ['"אֲנִי מְבִינָה," אֲנִי אוֹמֶרֶת.', 'ani mevina, ani oméret.', '« Je comprends », je dis.'],
        ['"כַּמָּה אֲנִי חַיֶּבֶת?"', 'kama ani khayévet?', '« Combien je vous dois ? »'],
        ['"שׁוּם דָּבָר."', 'shum davar.', '« Rien. »'],
        ['הִיא מִסְתַּכֶּלֶת עָלַי בַּמַּרְאָה.', 'hi mistakélet alai bamara.', 'Elle me regarde dans le rétroviseur.'],
        ['"לָמָּה?" הִיא שׁוֹאֶלֶת.', 'lama? hi shoelet.', '« Pourquoi ? » demande-t-elle.'],
        ['"כִּי גַּם לִי הָיָה אַבָּא," אֲנִי אוֹמֶרֶת.', 'ki gam li haya aba, ani oméret.', "« Parce que moi aussi j'ai eu un père », je dis."],
        ['הִיא יוֹצֵאת, וַאֲנִי יוֹשֶׁבֶת שָׁם עוֹד חָמֵשׁ דַּקּוֹת.', 'hi yotset, vaani yoshévet sham od khamesh dakot.', 'Elle sort, et je reste là encore cinq minutes.']
      ],
      quiz: [
        { q: 'Pourquoi Ronit ne demande-t-elle pas pourquoi la femme pleure ?', opts: ['Parce qu’elle sait quand il ne faut pas demander', 'Parce qu’elle ne l’entend pas', 'Parce qu’elle est pressée'], a: 0 },
        { q: 'Combien la femme paie-t-elle ?', opts: ['Rien du tout', 'Quarante shekels', 'La moitié du prix'], a: 0 },
        { q: 'Que répond Ronit quand la femme demande pourquoi ?', opts: ['Qu’elle aussi a eu un père', 'Qu’elle a fini sa journée', 'Que le compteur est cassé'], a: 0 }
      ]
    },
    {
      num: 3, titre: 'Les touristes', titreHe: 'הַתַּיָּרִים',
      phrases: [
        ['בְּתֵשַׁע אֲנִי לוֹקַחַת זוּג מִמָּלוֹן בְּיָפוֹ.', 'betesha ani lokakhat zug mimalon beYafo.', 'À neuf heures je prends un couple dans un hôtel à Jaffa.'],
        ['הֵם מְדַבְּרִים אַנְגְּלִית עִם מִבְטָא כָּבֵד.', 'hem medabrim anglit im mivta kaved.', 'Ils parlent anglais avec un accent lourd.'],
        ['"מֵאַיִן אַתֶּם?" אֲנִי שׁוֹאֶלֶת.', 'meayin atem? ani shoelet.', "« D'où êtes-vous ? » je demande."],
        ['"מִפּוֹלִין," אוֹמֵר הַגֶּבֶר.', 'miPolin, omer haguéver.', '« De Pologne », dit l’homme.'],
        ['"זֹאת הַפַּעַם הָרִאשׁוֹנָה שֶׁלָּכֶם פֹּה?"', 'zot hapaam harishona shelakhem po?', '« C’est votre première fois ici ? »'],
        ['"כֵּן. וְלֹא."', 'ken. velo.', '« Oui. Et non. »'],
        ['הוּא מַרְאֶה לִי כְּתֹבֶת עַל נְיָר.', 'hu maré li ktovet al neyar.', 'Il me montre une adresse sur un papier.'],
        ['"סַבְתָּא שֶׁלִּי גָּרָה פֹּה לִפְנֵי שִׁבְעִים שָׁנָה," הוּא אוֹמֵר.', 'savta sheli gara po lifnei shivim shana, hu omer.', '« Ma grand-mère a habité ici il y a soixante-dix ans », dit-il.'],
        ['"אֵיפֹה זֶה?" הוּא שׁוֹאֵל.', 'eifo ze? hu shoel.', '« Où est-ce ? » demande-t-il.'],
        ['זֶה רְחוֹב קָטָן לְיַד הַשּׁוּק.', 'ze rekhov katan leyad hashuk.', 'C’est une petite rue à côté du marché.'],
        ['אֲנִי נוֹסַעַת לְשָׁם וְעוֹצֶרֶת.', 'ani nosaat lesham veotséret.', 'J’y vais et je m’arrête.'],
        ['הַבַּיִת כְּבָר לֹא קַיָּם. יֵשׁ שָׁם בִּנְיָן חָדָשׁ.', 'habayit kvar lo kayam. yesh sham binyan khadash.', 'La maison n’existe plus. Il y a un immeuble neuf.'],
        ['הֵם יוֹרְדִים וְעוֹמְדִים בָּרְחוֹב עֶשְׂרִים דַּקּוֹת.', 'hem yordim veomdim barkhov esrim dakot.', 'Ils descendent et restent dans la rue vingt minutes.'],
        ['אֲנִי מְחַכָּה בְּלִי לְהַפְעִיל אֶת הַמּוֹנֶה.', 'ani mekhaka bli lehafil et hamoné.', 'J’attends sans faire tourner le compteur.'],
        ['כְּשֶׁהֵם חוֹזְרִים, הָאִשָּׁה שׁוֹאֶלֶת: "כַּמָּה אֲנַחְנוּ חַיָּבִים עַל הַזְּמַן?"', 'keshehem khozrim, haisha shoelet: kama anakhnu khayavim al hazman?', 'Quand ils reviennent, la femme demande : « Combien devons-nous pour le temps ? »'],
        ['"עַל זְמַן כָּזֶה לֹא מְשַׁלְּמִים," אֲנִי אוֹמֶרֶת.', 'al zman kaze lo meshalmim, ani oméret.', '« Pour ce temps-là, on ne paie pas », je dis.'],
        ['הֵם לֹא מְבִינִים הַכֹּל, אֲבָל הֵם מְבִינִים אֶת זֶה.', 'hem lo mevinim hakol, aval hem mevinim et ze.', 'Ils ne comprennent pas tout, mais ça, ils le comprennent.'],
        ['לִפְעָמִים אֲנִי לֹא נַהֶגֶת. אֲנִי מַשֶּׁהוּ אַחֵר.', 'lifamim ani lo naheguet. ani mashéhu akher.', 'Parfois je ne suis pas chauffeuse. Je suis autre chose.']
      ],
      quiz: [
        { q: 'D’où viennent les touristes ?', opts: ['De Pologne', 'De France', 'd’Argentine'], a: 0 },
        { q: 'Que cherche l’homme à Jaffa ?', opts: ['La maison de sa grand-mère', 'Un restaurant', 'La plage'], a: 0 },
        { q: 'Que trouvent-ils à l’adresse ?', opts: ['Un immeuble neuf', 'La maison intacte', 'Un jardin'], a: 0 }
      ]
    },
    {
      num: 4, titre: 'La soldate', titreHe: 'הַחַיֶּילֶת',
      phrases: [
        ['אַחֲרֵי הַצָּהֳרַיִם אֲנִי לוֹקַחַת חַיֶּילֶת מֵהַתַּחֲנָה הַמֶּרְכָּזִית.', 'akharei hatsohorayim ani lokakhat khayélet mehatakhana hamerkazit.', 'L’après-midi, je prends une soldate à la gare routière.'],
        ['הִיא בַּת תְּשַׁע עֶשְׂרֵה, בְּדִיּוּק כְּמוֹ סְתָו.', 'hi bat tsha esre, bediyuk kmo Stav.', 'Elle a dix-neuf ans, exactement comme Stav.'],
        ['סְתָו הִיא הַבַּת שֶׁלִּי. הִיא בַּצָּבָא בַּדָּרוֹם.', 'Stav hi habat sheli. hi batsava badarom.', 'Stav est ma fille. Elle est à l’armée, dans le sud.'],
        ['"לְאָן?" אֲנִי שׁוֹאֶלֶת.', 'lean? ani shoelet.', '« Où ? » je demande.'],
        ['"לִרְמַת גַּן. לַהוֹרִים."', 'liRamat Gan. lahorim.', '« À Ramat Gan. Chez mes parents. »'],
        ['הַתִּיק שֶׁלָּהּ גָּדוֹל מִמֶּנָּה.', 'hatik shela gadol miména.', 'Son sac est plus grand qu’elle.'],
        ['"מָתַי אַתְּ חוֹזֶרֶת לַבָּסִיס?"', 'matai at khozéret labasis?', '« Quand rentres-tu à la base ? »'],
        ['"בְּיוֹם רִאשׁוֹן בְּחָמֵשׁ בַּבֹּקֶר."', 'beyom rishon bekhamesh baboker.', '« Dimanche à cinq heures du matin. »'],
        ['"אַתְּ אוֹהֶבֶת אֶת זֶה?"', 'at ohévet et ze?', '« Tu aimes ça ? »'],
        ['הִיא חוֹשֶׁבֶת הַרְבֵּה זְמַן.', 'hi khoshévet harbé zman.', 'Elle réfléchit longtemps.'],
        ['"אֲנִי לֹא יוֹדַעַת," הִיא אוֹמֶרֶת. "אֲנִי עֲיֵפָה."', 'ani lo yodaat, hi oméret. ani ayefa.', '« Je ne sais pas », dit-elle. « Je suis fatiguée. »'],
        ['"גַּם הַבַּת שֶׁלִּי עֲיֵפָה," אֲנִי אוֹמֶרֶת.', 'gam habat sheli ayefa, ani oméret.', '« Ma fille aussi est fatiguée », je dis.'],
        ['"בַּת כַּמָּה הִיא?"', 'bat kama hi?', '« Quel âge a-t-elle ? »'],
        ['"בַּת תְּשַׁע עֶשְׂרֵה. כָּמוֹךְ."', 'bat tsha esre. kamokh.', '« Dix-neuf ans. Comme toi. »'],
        ['הִיא נִרְדֶּמֶת אַחֲרֵי חָמֵשׁ דַּקּוֹת.', 'hi nirdémet akharei khamesh dakot.', 'Elle s’endort au bout de cinq minutes.'],
        ['אֲנִי נוֹסַעַת בִּשְׁקֵט וְלֹא מַדְלִיקָה רַדְיוֹ.', 'ani nosaat bishket velo madlika radio.', 'Je roule doucement et je n’allume pas la radio.'],
        ['בִּרְמַת גַּן אֲנִי קוֹרֵאת לָהּ בְּשֶׁקֶט.', 'biRamat Gan ani koret la beshéket.', 'À Ramat Gan, je l’appelle doucement.'],
        ['אַבָּא שֶׁלָּהּ מְחַכֶּה בָּרְחוֹב, וַאֲנִי חוֹשֶׁבֶת עַל סְתָו כָּל הַדֶּרֶךְ חֲזָרָה.', 'aba shela mekhaké barkhov, vaani khoshévet al Stav kol hadérekh khazara.', 'Son père attend dans la rue, et je pense à Stav tout le chemin du retour.']
      ],
      quiz: [
        { q: 'Quel âge a la soldate ?', opts: ['Dix-neuf ans', 'Vingt-quatre ans', 'Dix-sept ans'], a: 0 },
        { q: 'Qui est Stav ?', opts: ['La fille de Ronit', 'La sœur de Ronit', 'Une amie de la soldate'], a: 0 },
        { q: 'Pourquoi Ronit n’allume-t-elle pas la radio ?', opts: ['Parce que la soldate dort', 'Parce qu’elle est cassée', 'Parce qu’elle déteste la musique'], a: 0 }
      ]
    },
    {
      num: 5, titre: 'L’homme qui ne dit pas où', titreHe: 'הָאִישׁ שֶׁלֹּא אוֹמֵר לְאָן',
      phrases: [
        ['בְּאַרְבַּע גֶּבֶר עוֹלֶה וְלֹא אוֹמֵר כְּלוּם.', 'bearba guéver olé velo omer klum.', 'À quatre heures, un homme monte et ne dit rien.'],
        ['"לְאָן?" אֲנִי שׁוֹאֶלֶת.', 'lean? ani shoelet.', '« Où ? » je demande.'],
        ['"סַע," הוּא אוֹמֵר. "פָּשׁוּט סַע."', 'sa, hu omer. pashut sa.', '« Roulez », dit-il. « Roulez, c’est tout. »'],
        ['אֲנִי לֹא זָזָה.', 'ani lo zaza.', 'Je ne bouge pas.'],
        ['"אֲדוֹנִי, אֲנִי צְרִיכָה כְּתֹבֶת."', 'adoni, ani tsrikha ktovet.', '« Monsieur, j’ai besoin d’une adresse. »'],
        ['הוּא מִסְתַּכֵּל בַּחַלּוֹן.', 'hu mistakel bakhalon.', 'Il regarde par la fenêtre.'],
        ['"אֵין לִי כְּתֹבֶת הַיּוֹם," הוּא אוֹמֵר.', 'ein li ktovet hayom, hu omer.', '« Je n’ai pas d’adresse aujourd’hui », dit-il.'],
        ['אֲנִי מְסוֹבֶבֶת אֶת הָרֹאשׁ וּמִסְתַּכֶּלֶת עָלָיו.', 'ani mesovévet et harosh umistakélet alav.', 'Je tourne la tête et je le regarde.'],
        ['הוּא בֶּן חֲמִשִּׁים, בְּחֻלְצָה לְבָנָה, עִם תִּיק עֲבוֹדָה.', 'hu ben khamishim, bekhultsa levana, im tik avoda.', 'Il a cinquante ans, une chemise blanche, une sacoche de travail.'],
        ['"פִּטְּרוּ אוֹתִי הַבֹּקֶר," הוּא אוֹמֵר.', 'pitru oti haboker, hu omer.', '« On m’a licencié ce matin », dit-il.'],
        ['"אֲנִי לֹא יָכוֹל לַחֲזֹר הַבַּיְתָה בְּאַרְבַּע."', 'ani lo yakhol lakhazor habaita bearba.', '« Je ne peux pas rentrer à la maison à quatre heures. »'],
        ['"אִשְׁתְּךָ לֹא יוֹדַעַת?"', 'ishtekha lo yodaat?', '« Votre femme ne sait pas ? »'],
        ['"עוֹד לֹא."', 'od lo.', '« Pas encore. »'],
        ['אֲנִי נוֹסַעַת אִתּוֹ לְאֹרֶךְ הַיָּם, מִצָּפוֹן לְדָרוֹם.', 'ani nosaat ito leorekh hayam, mitsafon ledarom.', 'Je roule avec lui le long de la mer, du nord au sud.'],
        ['אֲנַחְנוּ לֹא מְדַבְּרִים אַרְבָּעִים דַּקּוֹת.', 'anakhnu lo medabrim arbaim dakot.', 'Nous ne parlons pas pendant quarante minutes.'],
        ['אַחַר כָּךְ הוּא אוֹמֵר: "טוֹב. עַכְשָׁו אֶפְשָׁר הַבַּיְתָה."', 'akhar kakh hu omer: tov. akhshav efshar habaita.', 'Ensuite il dit : « Bon. Maintenant on peut rentrer. »'],
        ['הוּא נוֹתֵן לִי כֶּסֶף וְאוֹמֵר תּוֹדָה שָׁלוֹשׁ פְּעָמִים.', 'hu noten li késef veomer toda shalosh peamim.', 'Il me donne de l’argent et dit merci trois fois.'],
        ['יֵשׁ אֲנָשִׁים שֶׁצְּרִיכִים מוֹנִית, וְיֵשׁ אֲנָשִׁים שֶׁצְּרִיכִים זְמַן.', 'yesh anashim shetsrikhim monit, veyesh anashim shetsrikhim zman.', 'Il y a des gens qui ont besoin d’un taxi, et des gens qui ont besoin de temps.']
      ],
      quiz: [
        { q: 'Que refuse de dire le passager ?', opts: ['Où il va', 'Son nom', 'Son âge'], a: 0 },
        { q: 'Que lui est-il arrivé le matin ?', opts: ['Il a été licencié', 'Il a perdu ses clés', 'Il s’est disputé avec sa femme'], a: 0 },
        { q: 'Où Ronit roule-t-elle avec lui ?', opts: ['Le long de la mer', 'Vers Jérusalem', 'Autour de la gare'], a: 0 }
      ]
    },
    {
      num: 6, titre: 'L’enfant', titreHe: 'הַיֶּלֶד',
      phrases: [
        ['בְּיוֹם שְׁלִישִׁי, בְּשֵׁשׁ בָּעֶרֶב, יֶלֶד עוֹמֵד לְבַד בָּרְחוֹב.', 'beyom shlishi, beshesh baérev, yéled omed levad barkhov.', 'Un mardi, à six heures du soir, un enfant est seul dans la rue.'],
        ['הוּא בֶּן תֵּשַׁע אוּלַי, עִם תִּיק בֵּית סֵפֶר.', 'hu ben tesha ulai, im tik beit séfer.', 'Il a neuf ans peut-être, avec un cartable.'],
        ['הוּא מְסַמֵּן לִי לַעֲצֹר.', 'hu mesamen li laatsor.', 'Il me fait signe de m’arrêter.'],
        ['"אַתָּה לְבַד?" אֲנִי שׁוֹאֶלֶת.', 'ata levad? ani shoelet.', '« Tu es seul ? » je demande.'],
        ['"כֵּן. אֲנִי צָרִיךְ לִנְסֹעַ לְסַבְתָּא."', 'ken. ani tsarikh linsoa lesavta.', '« Oui. Je dois aller chez ma grand-mère. »'],
        ['"אֵיפֹה אִמָּא שֶׁלְּךָ?"', 'eifo ima shelkha?', '« Où est ta maman ? »'],
        ['"בָּעֲבוֹדָה. הִיא לֹא עוֹנָה בַּטֶּלֶפוֹן."', 'baavoda. hi lo ona baténefon.', '« Au travail. Elle ne répond pas au téléphone. »'],
        ['"יֵשׁ לְךָ כֶּסֶף?"', 'yesh lekha késef?', '« Tu as de l’argent ? »'],
        ['הוּא מַרְאֶה לִי שִׁבְעָה שְׁקָלִים.', 'hu maré li shiva shkalim.', 'Il me montre sept shekels.'],
        ['"מָה הַמִּסְפָּר שֶׁל סַבְתָּא?" אֲנִי שׁוֹאֶלֶת.', 'ma hamispar shel savta? ani shoelet.', '« Quel est le numéro de ta grand-mère ? » je demande.'],
        ['אֲנִי מִתְקַשֶּׁרֶת וּמְדַבֶּרֶת אִתָּהּ שָׁלוֹשׁ דַּקּוֹת.', 'ani mitkashéret umedabéret ita shalosh dakot.', 'J’appelle et je lui parle trois minutes.'],
        ['אַחַר כָּךְ אֲנִי מִתְקַשֶּׁרֶת לָאִמָּא בָּעֲבוֹדָה.', 'akhar kakh ani mitkashéret laima baavoda.', 'Ensuite j’appelle sa mère au travail.'],
        ['הָאִמָּא צוֹעֶקֶת, אֲבָל הִיא צוֹעֶקֶת מִפַּחַד.', 'haima tsoéket, aval hi tsoéket mipakhad.', 'La mère crie, mais elle crie de peur.'],
        ['אֲנִי מְבִיאָה אוֹתוֹ לְסַבְתָּא בִּגְבַעָתַיִם.', 'ani mevia oto lesavta biGvatayim.', 'Je l’emmène chez sa grand-mère à Guivataïm.'],
        ['הוּא מְנַסֶּה לָתֵת לִי אֶת שִׁבְעַת הַשְּׁקָלִים.', 'hu menassé latet li et shivat hashkalim.', 'Il essaie de me donner les sept shekels.'],
        ['"תִּשְׁמֹר אוֹתָם," אֲנִי אוֹמֶרֶת. "לַפַּעַם הַבָּאָה."', 'tishmor otam, ani oméret. lapaam habaa.', '« Garde-les », je dis. « Pour la prochaine fois. »'],
        ['"לֹא תִּהְיֶה פַּעַם הַבָּאָה," אוֹמֶרֶת סַבְתָּא בַּדֶּלֶת.', 'lo tihyé paam habaa, oméret savta badélet.', '« Il n’y aura pas de prochaine fois », dit la grand-mère à la porte.'],
        ['אֲנִי מְקַוָּה שֶׁהִיא צוֹדֶקֶת.', 'ani mekava shehi tsodéket.', 'J’espère qu’elle a raison.']
      ],
      quiz: [
        { q: 'Pourquoi l’enfant est-il seul dans la rue ?', opts: ['Sa mère est au travail et ne répond pas', 'Il s’est perdu en vacances', 'Il a fugué'], a: 0 },
        { q: 'Combien d’argent a-t-il ?', opts: ['Sept shekels', 'Cent shekels', 'Rien du tout'], a: 0 },
        { q: 'Que fait Ronit avant de l’emmener ?', opts: ['Elle téléphone à la grand-mère et à la mère', 'Elle appelle la police', 'Elle lui achète à manger'], a: 0 }
      ]
    },
    {
      num: 7, titre: 'Le soir de shabbat', titreHe: 'לֵיל שַׁבָּת',
      phrases: [
        ['בְּלֵיל שַׁבָּת תֵּל אָבִיב שׁוֹנָה.', 'beleil shabat Tel Aviv shona.', 'Le soir de shabbat, Tel-Aviv est différente.'],
        ['בְּשֶׁבַע וָחֵצִי הָרְחוֹבוֹת כִּמְעַט רֵיקִים.', 'besheva vakhetsi harkhovot kimat reikim.', 'À sept heures et demie, les rues sont presque vides.'],
        ['אֲנִי אוֹהֶבֶת לַעֲבֹד בָּעֶרֶב הַזֶּה.', 'ani ohévet laavod baérev haze.', 'J’aime travailler ce soir-là.'],
        ['הַנּוֹסְעִים יוֹתֵר נְעִימִים.', 'hanosim yoter neimim.', 'Les passagers sont plus agréables.'],
        ['כֻּלָּם נוֹסְעִים לַאֲרוּחָה אֵצֶל מִישֶׁהוּ.', 'kulam nosim laarukha étsel míshehu.', 'Tout le monde va dîner chez quelqu’un.'],
        ['"לְאָן?" — "לְאִמָּא." "לְאָן?" — "לַחֲמוֹת."', 'lean? — leima. lean? — lakhamot.', '« Où ? » — « Chez ma mère. » « Où ? » — « Chez ma belle-mère. »'],
        ['בַּמּוֹנִית יֵשׁ רֵיחַ שֶׁל פְּרָחִים וְשֶׁל עוּגוֹת.', 'bamonit yesh réakh shel prakhim veshel ugot.', 'Dans le taxi il y a une odeur de fleurs et de gâteaux.'],
        ['אִשָּׁה אַחַת שׁוֹאֶלֶת אוֹתִי: "וְאַתְּ? אֵצֶל מִי אַתְּ אוֹכֶלֶת?"', 'isha akhat shoelet oti: veat? étsel mi at okhélet?', 'Une femme me demande : « Et vous ? Chez qui mangez-vous ? »'],
        ['"אֲנִי עוֹבֶדֶת," אֲנִי עוֹנָה.', 'ani ovédet, ani ona.', '« Je travaille », je réponds.'],
        ['"כָּל שַׁבָּת?"', 'kol shabat?', '« Tous les shabbat ? »'],
        ['"רֹב הַשַּׁבָּתוֹת."', 'rov hashabatot.', '« La plupart. »'],
        ['הִיא שׁוֹתֶקֶת רֶגַע.', 'hi shotéket réga.', 'Elle se tait un instant.'],
        ['אַחַר כָּךְ הִיא אוֹמֶרֶת: "בּוֹאִי אֵלֵינוּ. יֵשׁ מָקוֹם."', 'akhar kakh hi oméret: boi eleinu. yesh makom.', 'Ensuite elle dit : « Venez chez nous. Il y a de la place. »'],
        ['אֲנִי צוֹחֶקֶת וְאוֹמֶרֶת תּוֹדָה.', 'ani tsokhéket veoméret toda.', 'Je ris et je dis merci.'],
        ['"אֲנִי רְצִינִית," הִיא אוֹמֶרֶת, וְנוֹתֶנֶת לִי מִסְפָּר.', 'ani retsinit, hi oméret, venoténet li mispar.', '« Je suis sérieuse », dit-elle, et elle me donne un numéro.'],
        ['אֲנִי שָׂמָה אֶת הַנְּיָר בַּכִּיס וְלֹא זוֹרֶקֶת אוֹתוֹ.', 'ani sama et haneyar bakis velo zoréket oto.', 'Je mets le papier dans ma poche et je ne le jette pas.'],
        ['בְּאַחַת עֶשְׂרֵה אֲנִי עוֹצֶרֶת לְיַד הַיָּם וְאוֹכֶלֶת כָּרִיךְ.', 'beakhat esre ani otséret leyad hayam veokhélet karikh.', 'À onze heures, je m’arrête près de la mer et je mange un sandwich.'],
        ['הַשֶּׁקֶט שֶׁל לֵיל שַׁבָּת הוּא הַשֶּׁקֶט הֲכִי יָפֶה בָּעִיר.', 'hashéket shel leil shabat hu hashéket hakhi yafé bair.', 'Le silence du soir de shabbat est le plus beau silence de la ville.']
      ],
      quiz: [
        { q: 'Comment sont les rues le soir de shabbat ?', opts: ['Presque vides', 'Pleines de monde', 'Fermées à la circulation'], a: 0 },
        { q: 'Que propose la femme à Ronit ?', opts: ['De venir manger chez elle', 'De payer double', 'De changer de métier'], a: 0 },
        { q: 'Où Ronit mange-t-elle à onze heures ?', opts: ['Près de la mer, dans son taxi', 'Chez sa fille', 'Au restaurant'], a: 0 }
      ]
    },
    {
      num: 8, titre: 'La dame et la mer', titreHe: 'הַגְּבֶרֶת וְהַיָּם',
      phrases: [
        ['בְּיוֹם רִאשׁוֹן בַּבֹּקֶר אֲנִי לוֹקַחַת אִשָּׁה זְקֵנָה מִבֵּית אָבוֹת.', 'beyom rishon baboker ani lokakhat isha zkena mibeit avot.', 'Un dimanche matin, je prends une vieille dame dans une maison de retraite.'],
        ['הִיא בַּת שְׁמוֹנִים וְשֶׁבַע, וְקוֹרְאִים לָהּ חַוָּה.', 'hi bat shmonim vashéva, vekorim la Khava.', 'Elle a quatre-vingt-sept ans, et elle s’appelle Hava.'],
        ['"לְאָן, גְּבֶרֶת?"', 'lean, guevéret?', '« Où, madame ? »'],
        ['"לַיָּם," הִיא אוֹמֶרֶת.', 'layam, hi oméret.', '« À la mer », dit-elle.'],
        ['"לְאֵיזֶה חוֹף?"', 'leeze khof?', '« À quelle plage ? »'],
        ['"לֹא חָשׁוּב. רַק שֶׁאֶרְאֶה אֶת הַמַּיִם."', 'lo khashuv. rak sheeré et hamayim.', '« Peu importe. Pourvu que je voie l’eau. »'],
        ['אֲנִי נוֹסַעַת לְחוֹף פְרִישְׁמַן.', 'ani nosaat lekhof Frishman.', 'Je vais à la plage Frishman.'],
        ['"מָתַי הָיִית פֹּה בַּפַּעַם הָאַחֲרוֹנָה?" אֲנִי שׁוֹאֶלֶת.', 'matai hayit po bapaam haakharona? ani shoelet.', '« Quand êtes-vous venue ici la dernière fois ? » je demande.'],
        ['"לִפְנֵי אַרְבַּע שָׁנִים," הִיא אוֹמֶרֶת.', 'lifnei arba shanim, hi oméret.', '« Il y a quatre ans », dit-elle.'],
        ['אֲנִי עוֹזֶרֶת לָהּ לָרֶדֶת.', 'ani ozéret la larédet.', 'Je l’aide à descendre.'],
        ['הִיא לֹא יְכוֹלָה לָלֶכֶת עַל הַחוֹל.', 'hi lo yekhola lalékhet al hakhol.', 'Elle ne peut pas marcher sur le sable.'],
        ['אָז אֲנַחְנוּ יוֹשְׁבוֹת עַל סַפְסָל וּמִסְתַּכְּלוֹת.', 'az anakhnu yoshvot al safsal umistaklot.', 'Alors nous nous asseyons sur un banc et nous regardons.'],
        ['"בַּגִּיל שֶׁלִּי אַף אֶחָד לֹא שׁוֹאֵל אוֹתִי מָה אֲנִי רוֹצָה," הִיא אוֹמֶרֶת.', 'baguil sheli af ekhad lo shoel oti ma ani rotsa, hi oméret.', '« À mon âge, personne ne me demande ce que je veux », dit-elle.'],
        ['"אָז מָה אַתְּ רוֹצָה?" אֲנִי שׁוֹאֶלֶת.', 'az ma at rotsa? ani shoelet.', '« Alors qu’est-ce que vous voulez ? » je demande.'],
        ['הִיא צוֹחֶקֶת וְלֹא עוֹנָה.', 'hi tsokhéket velo ona.', 'Elle rit et ne répond pas.'],
        ['אֲנַחְנוּ יוֹשְׁבוֹת שָׁם שָׁעָה וָחֵצִי.', 'anakhnu yoshvot sham shaa vakhetsi.', 'Nous restons assises là une heure et demie.'],
        ['אַחַר כָּךְ אֲנִי מַחֲזִירָה אוֹתָהּ, וְהִיא מַחֲזִיקָה לִי אֶת הַיָּד בַּדֶּלֶת.', 'akhar kakh ani makhazira ota, vehi makhazika li et hayad badélet.', 'Ensuite je la ramène, et elle me tient la main à la porte.'],
        ['בְּיוֹם רִאשׁוֹן הַבָּא אֲנִי בָּאָה שׁוּב, בְּלִי שֶׁהִיא מְבַקֶּשֶׁת.', 'beyom rishon haba ani baa shuv, bli shehi mevakéshet.', 'Le dimanche suivant, je reviens, sans qu’elle le demande.']
      ],
      quiz: [
        { q: 'Où Hava veut-elle aller ?', opts: ['Voir la mer', 'Au marché', 'Chez son fils'], a: 0 },
        { q: 'Pourquoi s’assoient-elles sur un banc ?', opts: ['Hava ne peut pas marcher sur le sable', 'Il pleut', 'La plage est fermée'], a: 0 },
        { q: 'Que fait Ronit le dimanche suivant ?', opts: ['Elle revient la chercher sans qu’on le lui demande', 'Elle téléphone seulement', 'Elle prend sa journée'], a: 0 }
      ]
    },
    {
      num: 9, titre: 'Ceux qui ne paient pas', titreHe: 'מִי שֶׁלֹּא מְשַׁלֵּם',
      phrases: [
        ['לֹא הַכֹּל יָפֶה בָּעֲבוֹדָה הַזֹּאת.', 'lo hakol yafé baavoda hazot.', 'Tout n’est pas beau dans ce travail.'],
        ['בְּיוֹם חֲמִישִׁי בַּלַּיְלָה שְׁנֵי בַּחוּרִים עוֹלִים בִּצְפוֹן הָעִיר.', 'beyom khamishi balaila shnei bakhurim olim bitsfon hair.', 'Un jeudi soir, deux jeunes hommes montent au nord de la ville.'],
        ['הֵם שְׁתוּיִים וּמְדַבְּרִים בְּקוֹל.', 'hem shtuyim umedabrim bekol.', 'Ils sont ivres et parlent fort.'],
        ['"לְאָן?" — "תִּסְעִי, אֲנַחְנוּ נַגִּיד לָךְ."', 'lean? — tisi, anakhnu naguid lakh.', '« Où ? » — « Roulez, on vous dira. »'],
        ['אֲנִי נוֹסַעַת עֶשְׂרִים דַּקּוֹת.', 'ani nosaat esrim dakot.', 'Je roule vingt minutes.'],
        ['בַּסּוֹף הֵם אוֹמְרִים לַעֲצֹר וְיוֹצְאִים מַהֵר.', 'basof hem omrim laatsor veyotsim maher.', 'À la fin ils disent de m’arrêter et sortent vite.'],
        ['"מֵאָה וְעֶשְׂרִים שְׁקָלִים," אֲנִי אוֹמֶרֶת.', 'mea veesrim shkalim, ani oméret.', '« Cent vingt shekels », je dis.'],
        ['"אֵין לָנוּ," אוֹמֵר אֶחָד, וְצוֹחֵק.', 'ein lanu, omer ekhad, vetsokhek.', '« On n’en a pas », dit l’un, et il rit.'],
        ['הֵם הוֹלְכִים, וַאֲנִי נִשְׁאֶרֶת עִם הָאוֹרוֹת דּוֹלְקִים.', 'hem holkhim, vaani nishéret im haorot dolkim.', 'Ils partent, et je reste avec les phares allumés.'],
        ['זֶה קָרָה לִי שֶׁבַע פְּעָמִים בִּשְׁתֵּים עֶשְׂרֵה שָׁנִים.', 'ze kara li shéva peamim bishteim esre shanim.', 'Ça m’est arrivé sept fois en douze ans.'],
        ['בְּכָל פַּעַם אֲנִי חוֹשֶׁבֶת לְהַפְסִיק.', 'bekhol paam ani khoshévet lehafsik.', 'Chaque fois, je pense à arrêter.'],
        ['אֲנִי מִתְקַשֶּׁרֶת לִסְתָו, לַמְרוֹת שֶׁהַשָּׁעָה אַחַת.', 'ani mitkashéret liStav, lamrot shehashaa akhat.', 'J’appelle Stav, bien qu’il soit une heure.'],
        ['"אַתְּ בְּסֵדֶר, אִמָּא?" הִיא שׁוֹאֶלֶת.', 'at beseder, ima? hi shoelet.', '« Ça va, maman ? » demande-t-elle.'],
        ['"כֵּן. רָצִיתִי לִשְׁמֹעַ אוֹתָךְ."', 'ken. ratsiti lishmoa otakh.', '« Oui. Je voulais t’entendre. »'],
        ['"הָיָה לָךְ יוֹם רַע?"', 'haya lakh yom ra?', '« Tu as eu une mauvaise journée ? »'],
        ['"הָיְתָה לִי שָׁעָה רָעָה," אֲנִי אוֹמֶרֶת.', 'haita li shaa raa, ani oméret.', '« J’ai eu une mauvaise heure », je dis.'],
        ['אֲנַחְנוּ מְדַבְּרוֹת עֶשְׂרִים דַּקּוֹת עַל כְּלוּם.', 'anakhnu medabrot esrim dakot al klum.', 'Nous parlons vingt minutes de rien.'],
        ['אַחַר כָּךְ אֲנִי נוֹסַעַת הַבַּיְתָה וִישֵׁנָה טוֹב.', 'akhar kakh ani nosaat habaita vishena tov.', 'Ensuite je rentre et je dors bien.']
      ],
      quiz: [
        { q: 'Que font les deux jeunes hommes ?', opts: ['Ils partent sans payer', 'Ils donnent un gros pourboire', 'Ils se trompent d’adresse'], a: 0 },
        { q: 'Combien de fois cela lui est-il arrivé en douze ans ?', opts: ['Sept fois', 'Une seule fois', 'Toutes les semaines'], a: 0 },
        { q: 'Qui Ronit appelle-t-elle à une heure du matin ?', opts: ['Sa fille Stav', 'La police', 'Son patron'], a: 0 }
      ]
    },
    {
      num: 10, titre: 'La dernière passagère', titreHe: 'הַנּוֹסַעַת הָאַחֲרוֹנָה',
      phrases: [
        ['בְּיוֹם שִׁשִּׁי בָּאָה סְתָו הַבַּיְתָה לְשָׁבוּעַ.', 'beyom shishi baa Stav habaita leshavua.', 'Un vendredi, Stav rentre à la maison pour une semaine.'],
        ['אֲנִי בָּאָה לָקַחַת אוֹתָהּ מֵהַתַּחֲנָה.', 'ani baa lakakhat ota mehatakhana.', 'Je viens la chercher à la gare.'],
        ['הִיא עוֹלָה מֵאָחוֹר, כִּבְדִיחָה.', 'hi ola meakhor, kivdikha.', 'Elle monte à l’arrière, pour rire.'],
        ['"לְאָן, גְּבֶרֶת?" אֲנִי שׁוֹאֶלֶת.', 'lean, guevéret? ani shoelet.', '« Où, madame ? » je demande.'],
        ['"הַבַּיְתָה, בְּבַקָּשָׁה."', 'habaita, bevakasha.', '« À la maison, s’il vous plaît. »'],
        ['"וּמֵאַיִן אַתְּ בָּאָה?"', 'umeayin at baa?', '« Et d’où venez-vous ? »'],
        ['"מִמָּקוֹם רָחוֹק," הִיא אוֹמֶרֶת.', 'mimakom rakhok, hi oméret.', '« D’un endroit lointain », dit-elle.'],
        ['אֲנַחְנוּ צוֹחֲקוֹת כָּל הַדֶּרֶךְ.', 'anakhnu tsokhakot kol hadérekh.', 'Nous rions tout le chemin.'],
        ['בָּעֶרֶב אֲנִי מְסַפֶּרֶת לָהּ עַל חַוָּה וְעַל הַיֶּלֶד.', 'baérev ani mesapéret la al Khava veal hayéled.', 'Le soir je lui parle de Hava et de l’enfant.'],
        ['"לָמָּה אַתְּ לֹא מַפְסִיקָה?" הִיא שׁוֹאֶלֶת.', 'lama at lo mafsika? hi shoelet.', '« Pourquoi n’arrêtes-tu pas ? » demande-t-elle.'],
        ['אֲנִי חוֹשֶׁבֶת עַל זֶה הַרְבֵּה זְמַן.', 'ani khoshévet al ze harbé zman.', 'Je réfléchis longtemps.'],
        ['"כִּי אֲנִי שׁוֹאֶלֶת אֲנָשִׁים לְאָן הֵם נוֹסְעִים," אֲנִי אוֹמֶרֶת.', 'ki ani shoelet anashim lean hem nosim, ani oméret.', '« Parce que je demande aux gens où ils vont », je dis.'],
        ['"וְהֵם עוֹנִים לִי."', 'vehem onim li.', '« Et ils me répondent. »'],
        ['סְתָו לֹא צוֹחֶקֶת. הִיא מְהַנְהֶנֶת.', 'Stav lo tsokhéket. hi mehanhénet.', 'Stav ne rit pas. Elle hoche la tête.'],
        ['בַּשָּׁבוּעַ הַבָּא אֲנִי לוֹקַחַת חֻפְשָׁה רִאשׁוֹנָה אַחֲרֵי אַרְבַּע שָׁנִים.', 'bashavua haba ani lokakhat khufsha rishona akharei arba shanim.', 'La semaine suivante, je prends mes premières vacances depuis quatre ans.'],
        ['אֲנַחְנוּ נוֹסְעוֹת צָפוֹנָה, שְׁתֵּינוּ, בַּמּוֹנִית.', 'anakhnu nosot tsafona, shteinu, bamonit.', 'Nous partons vers le nord, toutes les deux, en taxi.'],
        ['הַמּוֹנֶה כָּבוּי כָּל הַדֶּרֶךְ.', 'hamoné kavui kol hadérekh.', 'Le compteur est éteint tout le long du chemin.'],
        ['זֹאת הַנְּסִיעָה הֲכִי טוֹבָה שֶׁל שְׁתֵּים עֶשְׂרֵה שָׁנִים.', 'zot hansia hakhi tova shel shteim esre shanim.', 'C’est la plus belle course de douze ans.']
      ],
      quiz: [
        { q: 'Pourquoi Stav monte-t-elle à l’arrière ?', opts: ['Pour rire, comme une passagère', 'Parce que l’avant est cassé', 'Parce qu’elle est fâchée'], a: 0 },
        { q: 'Pourquoi Ronit n’arrête-t-elle pas ce métier ?', opts: ['Parce qu’elle demande aux gens où ils vont, et ils répondent', 'Parce qu’elle gagne bien sa vie', 'Parce qu’elle ne sait rien faire d’autre'], a: 0 },
        { q: 'Comment finit le roman ?', opts: ['Elles partent vers le nord ensemble, compteur éteint', 'Ronit vend son taxi', 'Stav devient chauffeuse'], a: 0 }
      ]
    }
  ]
};
