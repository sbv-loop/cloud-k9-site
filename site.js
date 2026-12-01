// Language switch and reveal-on-scroll. The page works without this file: it stays Russian.
// Russian is the text in index.html; every other language is in T below, under the same keys
// (data-i18n for text, data-i18n-alt for image descriptions).
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var T = {
    en: {
      title: "Cloud K9 — an endless world for our dogs",
      soon: "Coming soon",
      tag1: "All dogs go to heaven.",
      tag2: "We are building it.",
      intro: "Our dogs stay with us. In memory, and in an endless world we are making for them.",
      rb_t: "They deserve more",
      rb_p: "When a dog goes, photos, videos and memory remain. We want the dog itself to remain: a digital twin with its looks, its gait and its character, one you can meet again.",
      steps_title: "How it works",
      t1_t: "Upload photos and videos",
      t1_p: "Ordinary phone pictures and clips, old ones included. The more angles, the closer the likeness.",
      t2_t: "We scan your dog",
      t2_p: "From the pictures we build its 3D model: coat, build, face and gait. That is how its digital twin is born.",
      t3_t: "Tell us who it is",
      t3_p: "Character and habits: what it loves, what it fears, how it says hello, where it sleeps. The twin behaves the same way.",
      t4_t: "Meet again",
      t4_p: "Your dog gets its own corner of the endless world. Come and visit: call it, play, walk together.",
      hud: "Scanning",
      hud_done: "3D model ready",
      meet_t: "Not just a memory. A meeting.",
      meet_p: "A digital twin is not a photo in a frame. It moves, responds and behaves like your dog.",
      m1_t: "Call it by name",
      m1_p: "It hears you and comes running, just like before.",
      m2_t: "Play together",
      m2_p: "Throw the ball, walk across the meadow, sit side by side.",
      m3_t: "It is not alone",
      m3_p: "Other dogs who have gone are there to meet it. There is always someone to play with.",
      alt_scan: "A 3D model of the dog, turning as a scan line passes over it.",
      cards_t: "Every twin has its own story",
      cards_p: "Name, years, character, favourite things. This is how those who meet it in the world get to know it.",
      l_char: "Character",
      l_loves: "Loves",
      d1_name: "Taylik",
      d1_meta: "Doberman · on the rainbow",
      d1_char: "always the first to say hello",
      d1_loves: "the red ball, puddles, shade under the tree",
      d2_name: "Buran",
      d2_meta: "hound · 2009–2023 · on the rainbow",
      d2_char: "stubborn, loyal, always out in front",
      d2_loves: "long walks and the first snow",
      d3_name: "Dik",
      d3_meta: "German Shepherd · on the rainbow",
      d3_char: "stern to look at, gentle at home",
      d3_loves: "carrying sticks, guarding the yard, a scratch behind the ear",
      alt_card3: "A portrait of a German Shepherd on its meadow.",
      world_t: "An endless world",
      world_p: "Every dog gets its own corner of the world. The more dogs, the more endless it becomes.",
      closing: "Let’s build a heaven for our dogs. Even a virtual one.",
      alt_hero: "A chestnut dog stands on a cloud meadow with a paw on its ball, watching a white dog run along a rainbow to the next island.",
      alt_step1: "Pictures of the dog on the grass beside a red ball.",
      alt_step2: "A study sheet: the dog standing, trotting, playing and sitting.",
      alt_step3: "The dog steps off a cloud path onto a meadow, and two dogs come to greet it.",
      alt_rainbow: "A white dog runs along a rainbow that is vivid behind it and faint ahead.",
      alt_card1: "A portrait of the dog on its meadow.",
      alt_card2: "A portrait of a white dog against the sky with an arc of rainbow.",
      alt_world: "Cloud islands with meadows run to the horizon; dogs play, and one runs along a rainbow.",
    },
    es: {
      title: "Cloud K9 — un mundo infinito para nuestros perros",
      soon: "Próximamente",
      tag1: "Todos los perros van al cielo.",
      tag2: "Lo estamos construyendo.",
      intro: "Nuestros perros se quedan con nosotros. En la memoria y en un mundo infinito que estamos creando para ellos.",
      rb_t: "Se merecen más",
      rb_p: "Cuando un perro se va, quedan las fotos, los vídeos y el recuerdo. Queremos que quede él: un gemelo digital con su aspecto, su manera de andar y su carácter, al que se puede volver a encontrar.",
      steps_title: "Cómo funciona",
      t1_t: "Sube fotos y vídeos",
      t1_p: "Fotos y clips corrientes del móvil, también los antiguos. Cuantos más ángulos, más fiel el parecido.",
      t2_t: "Escaneamos a tu perro",
      t2_p: "Con las fotos construimos su modelo 3D: pelaje, complexión, cara y forma de andar. Así nace su gemelo digital.",
      t3_t: "Cuéntanos cómo es",
      t3_p: "Carácter y costumbres: qué le gusta, qué le da miedo, cómo saluda, dónde duerme. El gemelo se comporta igual.",
      t4_t: "Volved a encontraros",
      t4_p: "Tu perro tiene su propio rincón del mundo infinito. Ve a verlo: llámalo, jugad, pasead juntos.",
      hud: "Escaneando",
      hud_done: "Modelo 3D listo",
      meet_t: "No solo un recuerdo. Un reencuentro.",
      meet_p: "Un gemelo digital no es una foto en un marco. Se mueve, responde y se comporta como tu perro.",
      m1_t: "Llámalo por su nombre",
      m1_p: "Te oye y viene corriendo, como antes.",
      m2_t: "Jugad juntos",
      m2_p: "Lánzale la pelota, pasead por la pradera, sentaos uno al lado del otro.",
      m3_t: "No está solo",
      m3_p: "Lo reciben otros perros que también se fueron. Siempre hay con quién jugar.",
      alt_scan: "Modelo 3D del perro, que gira mientras lo recorre una línea de escaneo.",
      cards_t: "Cada gemelo tiene su historia",
      cards_p: "Nombre, años, carácter, cosas favoritas. Así lo conocen quienes se lo encuentran en el mundo.",
      l_char: "Carácter",
      l_loves: "Le gusta",
      d1_name: "Teilik",
      d1_meta: "dóberman · en el arcoíris",
      d1_char: "siempre es el primero en saludar",
      d1_loves: "la pelota roja, los charcos, la sombra bajo el árbol",
      d2_name: "Burán",
      d2_meta: "sabueso · 2009–2023 · en el arcoíris",
      d2_char: "terco, leal, siempre por delante",
      d2_loves: "los paseos largos y la primera nieve",
      d3_name: "Dik",
      d3_meta: "pastor alemán · en el arcoíris",
      d3_char: "serio por fuera, cariñoso en casa",
      d3_loves: "llevar palos, vigilar el patio, que le rasquen detrás de la oreja",
      alt_card3: "Retrato de un pastor alemán en su pradera.",
      world_t: "Un mundo infinito",
      world_p: "Cada perro tiene su propio rincón del mundo. Cuantos más perros, más infinito se vuelve.",
      closing: "Creemos un cielo para nuestros perros. Aunque sea virtual.",
      alt_hero: "Un perro castaño, con una pata sobre su pelota, mira desde una pradera de nubes cómo un perro blanco corre por un arcoíris hacia la isla vecina.",
      alt_step1: "Fotos del perro sobre la hierba, junto a una pelota roja.",
      alt_step2: "Una hoja de estudios: el perro de pie, al trote, jugando y sentado.",
      alt_step3: "El perro pasa de un sendero de nubes a la pradera y dos perros salen a recibirlo.",
      alt_rainbow: "Un perro blanco corre por un arcoíris, vivo detrás de él y apenas visible por delante.",
      alt_card1: "Retrato del perro en su pradera.",
      alt_card2: "Retrato de un perro blanco contra el cielo, con un arco de arcoíris.",
      alt_world: "Islas de nubes con praderas hasta el horizonte; los perros juegan y uno corre por un arcoíris.",
    },
    fr: {
      title: "Cloud K9 — un monde infini pour nos chiens",
      soon: "Bientôt",
      tag1: "Tous les chiens vont au paradis.",
      tag2: "Nous le construisons.",
      intro: "Nos chiens restent avec nous. Dans notre mémoire et dans un monde infini que nous créons pour eux.",
      rb_t: "Ils méritent davantage",
      rb_p: "Quand un chien s’en va, il reste des photos, des vidéos et des souvenirs. Nous voulons qu’il reste lui-même : un jumeau numérique avec son apparence, sa démarche et son caractère, que l’on peut retrouver.",
      steps_title: "Comment ça marche",
      t1_t: "Importez des photos et des vidéos",
      t1_p: "De simples photos et vidéos prises au téléphone, même anciennes. Plus il y a d’angles, plus la ressemblance est fidèle.",
      t2_t: "Nous scannons votre chien",
      t2_p: "À partir des photos, nous construisons son modèle 3D : pelage, silhouette, tête et démarche. Ainsi naît son jumeau numérique.",
      t3_t: "Dites-nous qui il est",
      t3_p: "Caractère et habitudes : ce qu’il aime, ce qui lui fait peur, sa façon de dire bonjour, l’endroit où il dort. Le jumeau se comporte de la même façon.",
      t4_t: "Retrouvez-vous",
      t4_p: "Votre chien a son propre coin du monde infini. Venez le voir : appelez-le, jouez, promenez-vous ensemble.",
      hud: "Scan en cours",
      hud_done: "Modèle 3D prêt",
      meet_t: "Plus qu’un souvenir. Des retrouvailles.",
      meet_p: "Un jumeau numérique n’est pas une photo dans un cadre. Il bouge, réagit et se comporte comme votre chien.",
      m1_t: "Appelez-le par son nom",
      m1_p: "Il vous entend et accourt, comme avant.",
      m2_t: "Jouez ensemble",
      m2_p: "Lancez la balle, traversez la prairie, asseyez-vous côte à côte.",
      m3_t: "Il n’est pas seul",
      m3_p: "D’autres chiens partis eux aussi l’accueillent. Il y a toujours quelqu’un avec qui jouer.",
      alt_scan: "Modèle 3D du chien, qui tourne pendant qu’une ligne de scan le parcourt.",
      cards_t: "Chaque jumeau a son histoire",
      cards_p: "Nom, années, caractère, choses préférées. C’est ainsi que ceux qui le croisent dans le monde font sa connaissance.",
      l_char: "Caractère",
      l_loves: "Aime",
      d1_name: "Teilik",
      d1_meta: "dobermann · sur l’arc-en-ciel",
      d1_char: "toujours le premier à dire bonjour",
      d1_loves: "la balle rouge, les flaques, l’ombre sous l’arbre",
      d2_name: "Bourane",
      d2_meta: "chien courant · 2009–2023 · sur l’arc-en-ciel",
      d2_char: "têtu, fidèle, toujours devant",
      d2_loves: "les longues promenades et la première neige",
      d3_name: "Dik",
      d3_meta: "berger allemand · sur l’arc-en-ciel",
      d3_char: "l’air sévère, tendre à la maison",
      d3_loves: "porter des bâtons, garder la cour, les gratouilles derrière l’oreille",
      alt_card3: "Portrait d’un berger allemand dans sa prairie.",
      world_t: "Un monde infini",
      world_p: "Chaque chien a son propre coin du monde. Plus il y a de chiens, plus il devient infini.",
      closing: "Créons un paradis pour nos chiens. Même virtuel.",
      alt_hero: "Un chien roux, une patte sur sa balle, regarde depuis une prairie de nuages un chien blanc courir sur un arc-en-ciel vers l’île voisine.",
      alt_step1: "Des photos du chien sur l’herbe, près d’une balle rouge.",
      alt_step2: "Une planche d’études : le chien debout, au trot, en train de jouer et assis.",
      alt_step3: "Le chien passe d’un sentier de nuages à la prairie, et deux chiens viennent à sa rencontre.",
      alt_rainbow: "Un chien blanc court sur un arc-en-ciel, éclatant derrière lui et à peine visible devant.",
      alt_card1: "Portrait du chien dans sa prairie.",
      alt_card2: "Portrait d’un chien blanc sur fond de ciel, avec un arc d’arc-en-ciel.",
      alt_world: "Des îles de nuages couvertes de prairies jusqu’à l’horizon ; des chiens jouent, l’un court sur un arc-en-ciel.",
    },
    de: {
      title: "Cloud K9 — eine endlose Welt für unsere Hunde",
      soon: "Demnächst",
      tag1: "Alle Hunde kommen in den Himmel.",
      tag2: "Wir bauen ihn.",
      intro: "Unsere Hunde bleiben bei uns. In der Erinnerung und in einer endlosen Welt, die wir für sie erschaffen.",
      rb_t: "Sie verdienen mehr",
      rb_p: "Wenn ein Hund geht, bleiben Fotos, Videos und Erinnerungen. Wir möchten, dass er selbst bleibt: ein digitaler Zwilling mit seinem Aussehen, seinem Gang und seinem Charakter, dem man wieder begegnen kann.",
      steps_title: "So funktioniert es",
      t1_t: "Lade Fotos und Videos hoch",
      t1_p: "Ganz normale Handyfotos und Clips, auch alte. Je mehr Blickwinkel, desto genauer die Ähnlichkeit.",
      t2_t: "Wir scannen deinen Hund",
      t2_p: "Aus den Bildern bauen wir sein 3D-Modell: Fell, Statur, Gesicht und Gang. So entsteht sein digitaler Zwilling.",
      t3_t: "Erzähl uns, wie er ist",
      t3_p: "Charakter und Gewohnheiten: was er liebt, wovor er sich fürchtet, wie er grüßt, wo er schläft. Der Zwilling verhält sich genauso.",
      t4_t: "Begegnet euch wieder",
      t4_p: "Dein Hund bekommt seinen eigenen Winkel der endlosen Welt. Besuche ihn: ruf ihn, spielt, geht zusammen spazieren.",
      hud: "Scan läuft",
      hud_done: "3D-Modell fertig",
      meet_t: "Nicht nur Erinnerung. Ein Wiedersehen.",
      meet_p: "Ein digitaler Zwilling ist kein Foto im Rahmen. Er bewegt sich, reagiert und verhält sich wie dein Hund.",
      m1_t: "Ruf ihn beim Namen",
      m1_p: "Er hört dich und kommt angelaufen, wie früher.",
      m2_t: "Spielt zusammen",
      m2_p: "Wirf den Ball, lauft über die Wiese, sitzt nebeneinander.",
      m3_t: "Er ist nicht allein",
      m3_p: "Andere Hunde, die auch gegangen sind, empfangen ihn. Es ist immer jemand zum Spielen da.",
      alt_scan: "3D-Modell des Hundes, das sich dreht, während eine Scanlinie darüberläuft.",
      cards_t: "Jeder Zwilling hat seine Geschichte",
      cards_p: "Name, Jahre, Charakter, Lieblingsdinge. So lernen ihn alle kennen, die ihm in der Welt begegnen.",
      l_char: "Charakter",
      l_loves: "Liebt",
      d1_name: "Teilik",
      d1_meta: "Dobermann · auf dem Regenbogen",
      d1_char: "begrüßt alle immer als Erster",
      d1_loves: "den roten Ball, Pfützen, den Schatten unterm Baum",
      d2_name: "Buran",
      d2_meta: "Laufhund · 2009–2023 · auf dem Regenbogen",
      d2_char: "stur, treu, immer vorneweg",
      d2_loves: "lange Spaziergänge und den ersten Schnee",
      d3_name: "Dik",
      d3_meta: "Deutscher Schäferhund · auf dem Regenbogen",
      d3_char: "streng im Blick, zärtlich zu Hause",
      d3_loves: "Stöcke tragen, den Hof bewachen, hinter dem Ohr gekrault werden",
      alt_card3: "Porträt eines Deutschen Schäferhundes auf seiner Wiese.",
      world_t: "Eine endlose Welt",
      world_p: "Jeder Hund bekommt seinen eigenen Winkel der Welt. Je mehr Hunde, desto endloser wird sie.",
      closing: "Lasst uns einen Himmel für unsere Hunde erschaffen. Auch wenn er virtuell ist.",
      alt_hero: "Ein rotbrauner Hund steht mit einer Pfote auf seinem Ball auf einer Wolkenwiese und sieht zu, wie ein weißer Hund über einen Regenbogen zur Nachbarinsel läuft.",
      alt_step1: "Fotos des Hundes im Gras neben einem roten Ball.",
      alt_step2: "Ein Studienblatt: der Hund stehend, trabend, spielend und sitzend.",
      alt_step3: "Der Hund tritt von einem Wolkenpfad auf die Wiese, zwei Hunde kommen ihm entgegen.",
      alt_rainbow: "Ein weißer Hund läuft über einen Regenbogen, der hinter ihm leuchtet und vor ihm kaum zu sehen ist.",
      alt_card1: "Porträt des Hundes auf seiner Wiese.",
      alt_card2: "Porträt eines weißen Hundes vor dem Himmel mit einem Regenbogen.",
      alt_world: "Wolkeninseln mit Wiesen bis zum Horizont; Hunde spielen, einer läuft über einen Regenbogen.",
    },
    uk: {
      title: "Cloud K9 — нескінченний світ для наших собак",
      soon: "Незабаром",
      tag1: "Усі пси потрапляють до раю.",
      tag2: "Ми його будуємо.",
      intro: "Наші собаки лишаються з нами. У пам’яті й у нескінченному світі, який ми для них створюємо.",
      rb_t: "Вони заслуговують на більше",
      rb_p: "Коли собака йде, лишаються фотографії, відео й пам’ять. Ми хочемо, щоб лишився він сам: цифровий двійник із його виглядом, ходою і характером, з яким можна знову зустрітися.",
      steps_title: "Як це працює",
      t1_t: "Завантажте фото й відео",
      t1_p: "Звичайні знімки та ролики з телефона, зокрема старі. Що більше ракурсів, то точніша схожість.",
      t2_t: "Ми скануємо собаку",
      t2_p: "За знімками будуємо його 3D-модель: забарвлення, статуру, морду, ходу. Так з’являється цифровий двійник.",
      t3_t: "Розкажіть, який він",
      t3_p: "Характер і звички: що любить, чого боїться, як вітається, де спить. Двійник поводиться так само.",
      t4_t: "Зустрічайтеся знову",
      t4_p: "У собаки з’являється свій куточок нескінченного світу. Приходьте до нього: кличте, грайтеся, гуляйте разом.",
      hud: "Сканування",
      hud_done: "3D-модель готова",
      meet_t: "Не просто пам’ять. Зустріч.",
      meet_p: "Цифровий двійник — не фотографія в рамці. Він рухається, відгукується і поводиться як ваш собака.",
      m1_t: "Покличте на ім’я",
      m1_p: "Він почує і прибіжить, як раніше.",
      m2_t: "Грайтеся разом",
      m2_p: "Киньте м’яч, пройдіться лукою, посидьте поруч.",
      m3_t: "Він не сам",
      m3_p: "Його зустрічають інші собаки, які теж пішли. Їм є з ким гратися.",
      alt_scan: "3D-модель собаки: вона обертається, поки по ній проходить лінія сканування.",
      cards_t: "У кожного двійника своя історія",
      cards_p: "Ім’я, роки, характер, улюблені речі. Так його пізнають ті, хто зустріне його у світі.",
      l_char: "Характер",
      l_loves: "Любить",
      d1_name: "Тейлік",
      d1_meta: "доберман · на веселці",
      d1_char: "вітається з усіма першим",
      d1_loves: "червоний м’яч, калюжі, тінь під деревом",
      d2_name: "Буран",
      d2_meta: "гончак · 2009–2023 · на веселці",
      d2_char: "впертий, вірний, завжди попереду",
      d2_loves: "довгі прогулянки й перший сніг",
      d3_name: "Дік",
      d3_meta: "німецька вівчарка · на веселці",
      d3_char: "суворий на вигляд, лагідний удома",
      d3_loves: "носити палиці, стерегти двір, коли чухають за вухом",
      alt_card3: "Портрет німецької вівчарки на луці.",
      world_t: "Нескінченний світ",
      world_p: "Кожен собака отримує свій куточок світу. Що більше собак, то нескінченніший він стає.",
      closing: "Створімо рай для наших псів. Хай і віртуальний.",
      alt_hero: "Рудий собака стоїть на хмарній луці, поклавши лапу на м’яч, і дивиться, як білий собака біжить веселкою до сусіднього острова.",
      alt_step1: "Знімки собаки на траві біля червоного м’яча.",
      alt_step2: "Аркуш етюдів: собака стоїть, біжить риссю, грається і сидить.",
      alt_step3: "Собака сходить із хмарної стежки на луку, два собаки йдуть йому назустріч.",
      alt_rainbow: "Білий собака біжить веселкою: позаду вона яскрава, попереду ледь помітна.",
      alt_card1: "Портрет собаки на луці.",
      alt_card2: "Портрет білого собаки на тлі неба з дугою веселки.",
      alt_world: "Хмарні острови з луками тягнуться до обрію; собаки граються, один біжить веселкою.",
    },
    ka: {
      title: "Cloud K9 — უსასრულო სამყარო ჩვენი ძაღლებისთვის",
      soon: "მალე",
      tag1: "ყველა ძაღლი სამოთხეში ხვდება.",
      tag2: "ჩვენ მას ვაშენებთ.",
      intro: "ჩვენი ძაღლები ჩვენთან რჩებიან. მეხსიერებაში და უსასრულო სამყაროში, რომელსაც მათთვის ვქმნით.",
      rb_t: "ისინი მეტს იმსახურებენ",
      rb_p: "როცა ძაღლი მიდის, რჩება ფოტოები, ვიდეოები და მოგონებები. ჩვენ გვინდა, რომ თავად ის დარჩეს: ციფრული ტყუპი მისი გარეგნობით, სიარულითა და ხასიათით, რომელსაც კვლავ შეხვდებით.",
      steps_title: "როგორ მუშაობს",
      t1_t: "ატვირთეთ ფოტოები და ვიდეოები",
      t1_p: "ჩვეულებრივი ტელეფონით გადაღებული კადრები, ძველებიც. რაც მეტი რაკურსია, მით უფრო ზუსტია მსგავსება.",
      t2_t: "ჩვენ ვასკანირებთ ძაღლს",
      t2_p: "კადრების მიხედვით ვაგებთ მის 3D მოდელს: ბეწვს, აღნაგობას, დრუნჩსა და სიარულს. ასე ჩნდება ციფრული ტყუპი.",
      t3_t: "მოგვიყევით, როგორია",
      t3_p: "ხასიათი და ჩვევები: რა უყვარს, რისი ეშინია, როგორ გესალმებათ, სად სძინავს. ტყუპიც ასევე იქცევა.",
      t4_t: "კვლავ შეხვდით ერთმანეთს",
      t4_p: "თქვენს ძაღლს უსასრულო სამყაროში საკუთარი კუთხე ეძლევა. ესტუმრეთ: დაუძახეთ, ეთამაშეთ, ერთად ისეირნეთ.",
      hud: "სკანირება",
      hud_done: "3D მოდელი მზადაა",
      meet_t: "არა მხოლოდ მოგონება. შეხვედრა.",
      meet_p: "ციფრული ტყუპი ჩარჩოში ჩასმული ფოტო არ არის. ის მოძრაობს, გეხმიანებათ და თქვენი ძაღლივით იქცევა.",
      m1_t: "დაუძახეთ სახელით",
      m1_p: "გაიგონებს და მოგირბენთ, როგორც ადრე.",
      m2_t: "ითამაშეთ ერთად",
      m2_p: "გადაუგდეთ ბურთი, გაიარეთ მდელოზე, ისხედით გვერდიგვერდ.",
      m3_t: "ის მარტო არ არის",
      m3_p: "მას სხვა ძაღლები ხვდებიან, რომლებიც ასევე წავიდნენ. ყოველთვის არის, ვისთან ითამაშოს.",
      alt_scan: "ძაღლის 3D მოდელი, რომელიც ბრუნავს, სანამ მასზე სკანირების ხაზი გადადის.",
      cards_t: "ყველა ტყუპს თავისი ისტორია აქვს",
      cards_p: "სახელი, წლები, ხასიათი, საყვარელი ნივთები. ასე გაიცნობენ მას ისინი, ვინც სამყაროში შეხვდება.",
      l_char: "ხასიათი",
      l_loves: "უყვარს",
      d1_name: "თეილიკი",
      d1_meta: "დობერმანი · ცისარტყელაზე",
      d1_char: "ყველას პირველი ესალმება",
      d1_loves: "წითელი ბურთი, გუბეები, ხის ჩრდილი",
      d2_name: "ბურანი",
      d2_meta: "მეძებარი · 2009–2023 · ცისარტყელაზე",
      d2_char: "ჯიუტი, ერთგული, ყოველთვის წინ",
      d2_loves: "ხანგრძლივი სეირნობა და პირველი თოვლი",
      d3_name: "დიკი",
      d3_meta: "გერმანული ნაგაზი · ცისარტყელაზე",
      d3_char: "გარეგნულად მკაცრი, შინ ალერსიანი",
      d3_loves: "ჯოხების ტარება, ეზოს დარაჯობა, ყურს უკან მოფხანა",
      alt_card3: "გერმანული ნაგაზის პორტრეტი მდელოზე.",
      world_t: "უსასრულო სამყარო",
      world_p: "ყველა ძაღლი სამყაროში საკუთარ კუთხეს იღებს. რაც მეტი ძაღლია, მით უფრო უსასრულო ხდება ის.",
      closing: "მოდით, შევქმნათ სამოთხე ჩვენი ძაღლებისთვის. თუნდაც ვირტუალური.",
      alt_hero: "წაბლისფერი ძაღლი ღრუბლის მდელოზე დგას, თათი ბურთზე უდევს და უყურებს, როგორ გარბის თეთრი ძაღლი ცისარტყელაზე მეზობელი კუნძულისკენ.",
      alt_step1: "ძაღლის ფოტოები ბალახზე, წითელი ბურთის გვერდით.",
      alt_step2: "ესკიზების ფურცელი: ძაღლი დგას, მირბის, თამაშობს და ზის.",
      alt_step3: "ძაღლი ღრუბლის ბილიკიდან მდელოზე გადმოდის, ორი ძაღლი მის შესახვედრად მოდის.",
      alt_rainbow: "თეთრი ძაღლი ცისარტყელაზე გარბის: მის უკან ცისარტყელა კაშკაშაა, წინ კი ძლივს ჩანს.",
      alt_card1: "ძაღლის პორტრეტი მდელოზე.",
      alt_card2: "თეთრი ძაღლის პორტრეტი ცის ფონზე, ცისარტყელას რკალით.",
      alt_world: "მდელოებიანი ღრუბლის კუნძულები ჰორიზონტამდე; ძაღლები თამაშობენ, ერთი ცისარტყელაზე გარბის.",
    },
  };

  var LANGS = ["ru", "en", "es", "fr", "de", "uk", "ka"];

  // Russian comes from the page itself, so the switch can go back to it.
  var textNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var altNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-alt]"));
  T.ru = { title: document.title };
  textNodes.forEach(function (el) { T.ru[el.getAttribute("data-i18n")] = el.textContent; });
  altNodes.forEach(function (el) { T.ru[el.getAttribute("data-i18n-alt")] = el.getAttribute("alt") || ""; });

  // ---- motion tied to scroll ----
  // site.js writes numbers from 0 to 1 into CSS variables and styles.css turns them into
  // movement, so the motion follows the scroll position and stops when the scrolling stops.
  // With "reduce motion" on, the "motion" class is not set: nothing is pinned and nothing moves.
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (!reduce) root.classList.add("motion");

  var BAR = 52;                                      // height of the top bar, as in styles.css
  var tracked = Array.prototype.slice.call(document.querySelectorAll("[data-scroll]"));
  var statement = document.querySelector(".intro p");
  var hero = document.querySelector(".hero");
  var twin = document.querySelector(".twin");
  var steps = twin ? Array.prototype.slice.call(twin.querySelectorAll(".twin__step")) : [];
  var dots = twin ? Array.prototype.slice.call(twin.querySelectorAll(".twin__dots span")) : [];
  var scan = document.querySelector(".scan");
  var scanPct = document.querySelector("[data-scan-pct]");
  var scanHud = document.querySelector("[data-scan-hud]");
  var ticking = false;

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function easeOut(v) { return 1 - Math.pow(1 - v, 3); }
  function easeInOut(v) { return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }

  // How far a pinned block has been scrolled through: 0 when it sticks, 1 when it lets go.
  function pinned(el, vh) {
    var r = el.getBoundingClientRect();
    return clamp01((BAR - r.top) / Math.max(1, r.height - (vh - BAR)));
  }

  function splitWords() {
    if (!statement || reduce) return;
    var words = statement.textContent.trim().split(/\s+/);
    statement.textContent = "";
    words.forEach(function (word, i) {
      var span = document.createElement("span");
      span.className = "w";
      span.textContent = word;
      statement.appendChild(span);
      if (i < words.length - 1) statement.appendChild(document.createTextNode(" "));
    });
  }

  function frame() {
    ticking = false;
    var vh = window.innerHeight;

    // the hero: the painting grows from a card to the whole screen
    if (hero) hero.style.setProperty("--h", easeInOut(pinned(hero, vh)).toFixed(4));

    // wide paintings and the closing block
    tracked.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > 2 * vh) return;          // far off screen: leave it
      el.style.setProperty("--p", clamp01((vh - r.top) / (vh + r.height)).toFixed(4));
      el.style.setProperty("--g", easeOut(clamp01((vh - r.top) / (vh * 0.8))).toFixed(4));
      el.style.setProperty("--e", easeOut(clamp01((vh - r.top) / Math.min(vh * 0.85, r.height))).toFixed(4));
    });

    // the opening statement lights up word by word
    if (statement) {
      var words = statement.querySelectorAll(".w");
      var box = statement.getBoundingClientRect();
      var head = clamp01((vh * 0.9 - box.top) / (vh * 0.5 + box.height * 0.5)) * (words.length + 5);
      for (var i = 0; i < words.length; i++) {
        words[i].style.opacity = (0.14 + 0.86 * clamp01((head - i) / 5)).toFixed(3);
      }
    }

    // how it works: four steps share one pinned stage
    if (twin && steps.length) {
      var p = pinned(twin, vh);
      var n = steps.length;
      var fade = 0.035;
      steps.forEach(function (el, k) {
        var from = k / n, to = (k + 1) / n;
        var comeIn = k === 0 ? 1 : clamp01((p - from + fade) / (2 * fade));
        var goOut = k === n - 1 ? 1 : clamp01((to + fade - p) / (2 * fade));
        var v = Math.min(comeIn, goOut);
        el.style.setProperty("--v", v.toFixed(3));
        el.style.setProperty("--l", clamp01((p - from) / (to - from)).toFixed(4));
        el.style.opacity = v.toFixed(3);
        el.style.visibility = v < 0.01 ? "hidden" : "visible";
      });
      var current = Math.min(n - 1, Math.floor(p * n));
      dots.forEach(function (d, k) { d.classList.toggle("is-on", k === current); });
      if (scan) {
        // the scan runs over the first 70% of the second step and then rests, finished
        var s = clamp01((p - 1 / n - fade) / (0.7 / n));
        scan.style.setProperty("--s", s.toFixed(4));
        if (scanPct) scanPct.textContent = Math.round(s * 100) + "%";
        if (scanHud) scanHud.classList.toggle("is-done", s >= 1);
      }
    }
  }

  // The closing word is set as large as fits on one line. Letters differ in width from script
  // to script, so the word is measured: --len is its width in letters of 0.62 em.
  function fitSoon() {
    document.querySelectorAll(".closing__soon").forEach(function (el) {
      var probe = document.createElement("span");
      var cs = window.getComputedStyle(el);
      probe.textContent = el.textContent;
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0;" +
        "font-size:100px;letter-spacing:-0.05em;font-weight:" + cs.fontWeight + ";font-family:" + cs.fontFamily;
      document.body.appendChild(probe);
      var em = probe.getBoundingClientRect().width / 100;
      document.body.removeChild(probe);
      if (em > 0) el.style.setProperty("--len", (em * 1.06 / 0.62).toFixed(3));
    });
  }

  function requestFrame() {
    if (reduce || ticking) return;
    ticking = true;
    window.requestAnimationFrame(frame);
  }

  var menu = document.querySelector(".lang");
  var code = document.querySelector("[data-lang-code]");
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-set-lang]"));

  function setLang(lang) {
    var dict = T[lang] || T.ru;
    root.setAttribute("lang", lang);
    document.title = dict.title || T.ru.title;
    textNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = dict[key] != null ? dict[key] : T.ru[key];
    });
    altNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", dict[key] != null ? dict[key] : T.ru[key]);
    });
    fitSoon();
    if (code) code.textContent = lang.toUpperCase();
    splitWords();
    requestFrame();
    buttons.forEach(function (b) {
      if (b.getAttribute("data-set-lang") === lang) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
  }

  function pick() {
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) { /* private window */ }
    if (LANGS.indexOf(saved) !== -1) return saved;
    var wanted = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < wanted.length; i++) {
      var short = String(wanted[i]).toLowerCase().split("-")[0];
      if (LANGS.indexOf(short) !== -1) return short;
    }
    return "en";
  }

  setLang(pick());

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-set-lang");
      setLang(lang);
      try { localStorage.setItem("lang", lang); } catch (e) { /* private window */ }
      if (menu) menu.removeAttribute("open");
    });
  });
  document.addEventListener("click", function (e) {
    if (menu && menu.hasAttribute("open") && !menu.contains(e.target)) menu.removeAttribute("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && menu.hasAttribute("open")) {
      menu.removeAttribute("open");
      menu.querySelector("summary").focus();
    }
  });

  // measure again once the web fonts are in
  window.addEventListener("load", fitSoon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSoon);

  if (!reduce) {
    window.addEventListener("scroll", requestFrame, { passive: true });
    window.addEventListener("resize", requestFrame);
    window.addEventListener("load", requestFrame);
  }

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        seen.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach(function (el) { seen.observe(el); });
})();
