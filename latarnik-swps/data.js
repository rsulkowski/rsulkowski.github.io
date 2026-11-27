// Latarnik Specjalności SWPS — dane pytań, wag, uzasadnień i programu studiów (2025/2026)
// Opracowane na podstawie nagrań/transkrypcji spotkań specjalnościowych oraz harmonogramu studiów
// (Wydział Psychologii w Warszawie, Uniwersytet SWPS, IOS niestacjonarne 2025/2026).

window.LATARNIK_DATA = {
  scale: [
    { value: 2, label: "Zdecydowanie tak", short: "++", badge: "Zdecydowanie tak" },
    { value: 1, label: "Raczej tak", short: "+", badge: "Raczej tak" },
    { value: 0, label: "Nie mam zdania", short: "0", badge: "Neutralnie" },
    { value: -1, label: "Raczej nie", short: "−", badge: "Raczej nie" },
    { value: -2, label: "Zdecydowanie nie", short: "−−", badge: "Zdecydowanie nie" }
  ],

  axes: [
    { id: "klinika", label: "Klinika i zdrowie", short: "Klinika" },
    { id: "edukacja", label: "Dzieci i edukacja", short: "Edukacja" },
    { id: "behawioryzm", label: "Dane i behawioryzm", short: "Behawioryzm" },
    { id: "systemy", label: "Relacje i systemy", short: "Systemy" },
    { id: "warsztat", label: "Warsztat i praktyka", short: "Warsztat" },
    { id: "kariera", label: "Ścieżka zawodowa", short: "Kariera" }
  ],

  specializations: {
    kliniczna: {
      id: "kliniczna",
      name: "Psychologia kliniczna i zdrowia",
      shortName: "Kliniczna i zdrowia",
      code: "PKZ",
      color: "#2563EB",
      colorSoft: "rgba(37, 99, 235, 0.12)",
      tagline: "Myślenie kliniczne, podejście transdiagnostyczne, psychopatologia i pomoc w chorobie somatycznej.",
      summary:
        "Specjalność o profilu ogólnoakademickim przygotowująca do roli „psychologa pierwszego kontaktu”. Koncentruje się na diagnozie rozumianej jako stawianie i weryfikacja hipotez klinicznych, podejściu transdiagnostycznym (w kontekście ICD-11), psychologii zdrowia (salutogeneza, zmiana nawyków, praca z chorymi somatycznie) oraz przekrojowym poznaniu nurtów psychoterapii opartych na dowodach.",
      targetGroups: "Dorośli z zaburzeniami psychicznymi (afektywne, lękowe, osobowości, psychozy, uzależnienia), pacjenci somatyczni (onkologia, kardiologia, geriatria, okres okołoporodowy), osoby w kryzysie; dzieci i młodzież w mniejszym zakresie (1 moduł).",
      style: "Profil ogólnoakademicki; wykłady, ćwiczenia, seminaria i analiza studiów przypadku z kadrą reprezentującą różne nurty terapeutyczne (CBT, schematy, psychodynamiczny, systemowy, EFT, ericksonowski).",
      career: [
        "Pierwszy krok do 4-letnich szkół psychoterapii oraz podyplomowej specjalizacji z psychologii klinicznej",
        "Szpitale i oddziały psychiatryczne, poradnie zdrowia psychicznego, gabinety",
        "Praca z pacjentami somatycznymi, seniorami oraz w opiece okołoporodowej",
        "Diagnoza i opiniowanie (w tym dla sądów i prokuratury), doradztwo psychologiczne"
      ],
      credentials: "Dyplom magistra psychologii (jak każda specjalność). Nie daje od razu uprawnień psychoterapeuty ani specjalisty psychologii klinicznej — wymaga dalszego kształcenia podyplomowego.",
      recruitment: "Najwyższa konkurencja — obowiązują limity miejsc (np. 6 grup na stacjonarnych i 3,5-letnich niestacjonarnych, 4 grupy na 5-letnich); decyduje średnia ocen i ostateczna ankieta wiosenna.",
      forWhom: [
        "Osób ciekawych głębokich mechanizmów zaburzeń psychicznych i myślenia diagnostycznego",
        "Zainteresowanych pracą z dorosłymi, uzależnieniami, sytuacjami kryzysowymi oraz zdrowiem somatycznym",
        "Gotowych na kształcenie ustawiczne (szkoła psychoterapii lub specjalizacja kliniczna)"
      ],
      watchOut: [
        "Ma profil ogólnoakademicki — nie daje gotowych uprawnień psychoterapeutycznych od razu po dyplomie.",
        "Praca z dziećmi i młodzieżą to tu tylko wycinek programu (jeden moduł o zaburzeniach neurorozwojowych).",
        "Wysokie zainteresowanie oznacza realny próg średniej ocen przy rekrutacji."
      ],
      myths: [
        "Mit: „Muszę wybrać kliniczną, żeby dostać się do szkoły psychoterapii” — Fakt: każda z 4 specjalności daje pełny dyplom magistra psychologii i żadna nie blokuje rekrutacji.",
        "Mit: „Psychozy spotyka się tylko w szpitalach” — Fakt: wykładowcy podkreślają, że pojawiają się również w poradniach i gabinetach pierwszego kontaktu.",
        "Mit: „Diagnoza to odhaczanie kryteriów jednego zaburzenia” — Fakt: specjalność uczy myślenia klinicznego i przestrzega przed strategią konfirmacyjną (np. szukaniem wyłącznie ADHD)."
      ],
      courses: {
        "Semestr 5": [
          "Transdiagnostyczne mechanizmy zdrowia psychicznego (24h, 4 ECTS)",
          "Zaburzenia neurorozwojowe i współwystępujące (24h, 4 ECTS)",
          "Doradztwo psychologiczne (24h, 4 ECTS)",
          "Zastosowania psychologii zdrowia I: rozwijanie zdrowia (24h, 4 ECTS)"
        ],
        "Semestr 6": [
          "Zaburzenia afektywne i lękowe (24h, 4 ECTS)",
          "Psychoterapia: metody i procesy (24h, 4 ECTS)",
          "Zastosowania psychologii zdrowia II: pomoc w chorobie (24h, 4 ECTS)",
          "Zaburzenia osobowości (24h, 4 ECTS)"
        ],
        "Semestr 7": [
          "Uzależnienia (24h, 4 ECTS)",
          "Wybrane problemy psychiczne osób dorosłych (24h, 4 ECTS)",
          "Zaburzenia ze spektrum schizofrenii (24h, 4 ECTS)",
          "Zaawansowana diagnoza kliniczna (24h, 4 ECTS)"
        ]
      }
    },

    pps: {
      id: "pps",
      name: "Praktyczna psychologia społeczna",
      shortName: "Praktyczna społeczna (PPS)",
      code: "PPS",
      color: "#0D9488",
      colorSoft: "rgba(13, 148, 136, 0.12)",
      tagline: "Człowiek w systemach, bliskie relacje, konflikty, władza, przywództwo i kryzysy społeczne.",
      summary:
        "Specjalność oparta na trzech filarach: podejściu evidence-based, tożsamości akademickiej oraz dwukierunkowym transferze wiedzy. Koncentruje się na człowieku w systemach (rodzinnych, organizacyjnych, społecznych) oraz relacjach władzy, przywództwa, bliskich związkach i rozwiązywaniu konfliktów oraz kryzysów.",
      targetGroups: "Jednostki (rozwój 1 na 1), pary i rodziny, grupy i zespoły, liderzy i menedżerowie, organizacje, społeczności oraz sfera publiczna (media, debaty, zdrowie publiczne).",
      style: "Partnerski, mocno aktywizujący i warsztatowy: studia przypadków, gry symulacyjne, role-playing, negocjacje, mediacje oraz krytyczne komentowanie bieżących zjawisk w oparciu o badania.",
      career: [
        "Biznes, zarządzanie, HR — projektowanie interwencji rozwojowych, kierowanie zespołami, szkolenia",
        "Mediacje, negocjacje i diagnoza konfliktów (w organizacjach i rodzinach)",
        "Psychoterapia (zwłaszcza rozumienie systemowe i praca z parami — pełnoprawna baza pod szkołę psychoterapii)",
        "NGO, sektor publiczny, zarządzanie kryzysowe, adaptacja międzykulturowa, rola eksperta w mediach i nauce"
      ],
      credentials: "Dyplom magistra psychologii. Stanowi pełnoprawną podstawę zarówno do pracy w organizacjach, jak i do dalszego kształcenia w szkołach psychoterapii (np. terapia par, podejście systemowe).",
      recruitment: "Dobra dostępność — wybiera się 1. i 2. preferencję; decyduje średnia i limity organizacyjne, ale według wykładowców niemal wszyscy chętni z pierwszego wyboru się dostają.",
      forWhom: [
        "Osób chcących szeroko rozumieć kontekst społeczny, relacyjny i systemowy",
        "Ceniących rzetelne badania (evidence-based) połączone z intensywną pracą warsztatową",
        "Zainteresowanych „jasną stroną” psychologii: rozwojem, zasobami, przywództwem, relacjami i rozwiązywaniem konfliktów"
      ],
      watchOut: [
        "Nie skupia się na jednostkach chorobowych, psychopatologii ani stażach klinicznych.",
        "Wymaga aktywnego udziału w grach symulacyjnych, role-playing i dyskusjach.",
        "Mocno akcentuje warsztat badawczy i odróżnianie nauki od pop-psychologii (np. krytyczne spojrzenie na modny neuroleadership)."
      ],
      myths: [
        "Mit: „PPS nie przygotowuje do psychoterapii” — Fakt: wykładowcy podkreślają, że to świetny punkt wyjścia, szczególnie do pracy z parami i w podejściu systemowym.",
        "Mit: „Psychologia miłości to tylko lekki dodatek” — Fakt: trudności w bliskich związkach bezpośrednio przekładają się na funkcjonowanie człowieka w pracy i innych rolach społecznych.",
        "Mit: „Współczesne wyzwania psychologii to przegląd metodologii” — Fakt: przedmiot dotyczy realnych problemów społecznych: polaryzacji, nierówności, samotności i izolacji."
      ],
      courses: {
        "Semestr 5": [
          "Współczesne wyzwania psychologii społecznej (24h, 4 ECTS)",
          "Władza w relacjach społecznych (24h, 4 ECTS)",
          "Psychologia miłości, przyjaźni i bliskich związków I (24h, 4 ECTS)",
          "Konflikty – uwarunkowania, dynamika, rozwiązywanie (24h, 4 ECTS)"
        ],
        "Semestr 6": [
          "Psychologia polityczna (24h, 4 ECTS)",
          "Psychologia miłości, przyjaźni i bliskich związków II (24h, 4 ECTS)",
          "Kryzysy i dylematy społeczne (24h, 4 ECTS)",
          "Społeczna psychologia zrównoważonego rozwoju (24h, 4 ECTS)"
        ],
        "Semestr 7": [
          "Systemowe podejście do kryzysów społecznych (24h, 4 ECTS)",
          "Przywództwo (24h, 4 ECTS)",
          "Zastosowania psychologii społecznej (24h, 4 ECTS)",
          "Wspomaganie rozwoju (24h, 4 ECTS)"
        ]
      }
    },

    saz: {
      id: "saz",
      name: "Stosowana i kliniczna analiza zachowania",
      shortName: "Analiza zachowania (SAZ)",
      code: "SAZ",
      color: "#D97706",
      colorSoft: "rgba(217, 119, 6, 0.12)",
      tagline: "Spójny paradygmat behawioralny, analiza funkcjonalna, dane, spektrum autyzmu i III fala (ACT, FAP).",
      summary:
        "Specjalność wyróżniająca się spójnością teoretyczną i metodologiczną. Łączy Stosowaną Analizę Zachowania (SAZ — praktyczne programy uczenia umiejętności i pracy z wyzwaniami behawioralnymi) z Kliniczną Analizą Zachowania opartą na funkcjonalnym kontekstualizmie (III fala terapii: ACT, FAP).",
      targetGroups: "Dzieci i młodzież z potrzebami rozwojowymi i w spektrum autyzmu, uczniowie klas integracyjnych, klienci kliniczni (ACT/FAP), a także dorośli w coachingu i organizacjach (OBM / BHP).",
      style: "Konkretny, empiryczny i ustrukturyzowany: pomiar zachowania, graficzna prezentacja danych, analiza funkcjonalna, konstruowanie programów edukacyjno-terapeutycznych oraz projekt zmiany zachowań własnych.",
      career: [
        "Ośrodki terapii behawioralnej i wspierania rozwoju dzieci (m.in. praktyki w Fundacji Krok po Kroku, Skolar)",
        "Ścieżka certyfikowanego terapeuty/analityka zachowania (PLTB oraz międzynarodowy certyfikat IBA)",
        "Szkoły i przedszkola (po uzupełnieniu uprawnień pedagogicznych) oraz własna praktyka pod superwizją",
        "Szkoły psychoterapii (szczególnie CBT i III fala / ACT) oraz coaching / OBM w biznesie"
      ],
      credentials: "Realizuje część teoretyczną Polskiej Licencji Terapeuty Behawioralnego (PLTB) oraz wymogi akademickie do międzynarodowego certyfikatu IBA (SWPS jako Approved Content Provider IBAO). Do pełnej certyfikacji potrzebne są dodatkowe godziny praktyki pod superwizją.",
      recruitment: "Kameralna specjalność: na studiach niestacjonarnych (IOS) 1–2 grupy (układ przedmiotów 3–4–5 w trzech semestrach), na stacjonarnych 1 grupa (ok. 24–30 osób).",
      forWhom: [
        "Osób ceniących jasną filozofię nauki o zachowaniu, mierzalne cele, dane i wykresy",
        "Chcących realnie wspierać dzieci w spektrum autyzmu i z wyzwaniami rozwojowymi",
        "Zainteresowanych trzecią falą terapii behawioralnej (ACT, FAP, elastyczność psychologiczna)"
      ],
      watchOut: [
        "Mniejszy nacisk na klasyczną diagnozę nozologiczną niż na psychologii klinicznej.",
        "PLTB i IBA to certyfikaty środowiskowe (nie państwowe), a studia pokrywają część akademicką — praktykę pod superwizją robi się osobno.",
        "Certyfikat BCBA nie jest już dostępny poza Ameryką Północną (zastępuje go m.in. IBA)."
      ],
      myths: [
        "Mit: „Analiza zachowania to wyłącznie praca z autyzmem” — Fakt: obejmuje też kliniczną analizę zachowania (ACT, FAP), zmianę własnych nawyków, edukację oraz OBM w organizacjach.",
        "Mit: „Po tej specjalności mam inny dyplom niż po klinicznej” — Fakt: dyplom magistra psychologii jest identyczny i otwiera dokładnie te same drzwi.",
        "Mit: „Bez diagnozy lekarskiej nie da się pracować” — Fakt: podstawą oddziaływań jest analiza funkcjonalna zachowania, choć poznaje się też wybrane narzędzia diagnostyczne."
      ],
      courses: {
        "Semestr 5": [
          "Analiza zachowania I: filozofia, prawa zachowania, zachowania werbalne (24h, 4 ECTS)",
          "Stosowana analiza zachowania I: podstawy i umiejętności praktyczne (24h, 4 ECTS)",
          "Metody pomiaru i analiza danych I (24h, 4 ECTS)"
        ],
        "Semestr 6": [
          "Analiza zachowania II: eksperymentalna i kontekstualna nauka o zachowaniu (24h, 4 ECTS)",
          "Stosowana analiza zachowania II: wdrażanie teorii w praktykę (24h, 4 ECTS)",
          "Metody pomiaru i analiza danych II: prezentacja danych i ocena behawioralna (24h, 4 ECTS)",
          "Terapia behawioralna dzieci z zaburzeniami rozwoju (24h, 4 ECTS)"
        ],
        "Semestr 7": [
          "Stosowana analiza zachowania w edukacji (24h, 4 ECTS)",
          "Zmiana zachowań własnych i elastyczność psychologiczna (24h, 4 ECTS)",
          "Zagadnienia etyczne dotyczące pracy analityków zachowania (24h, 4 ECTS)",
          "Budowanie repertuaru nowych umiejętności (24h, 4 ECTS)",
          "Zachowania trudne: ocena funkcjonalna i metody oddziaływań (24h, 4 ECTS)"
        ]
      }
    },

    edukacyjna: {
      id: "edukacyjna",
      name: "Psychologia edukacyjna",
      shortName: "Psychologia edukacyjna",
      code: "EDU",
      color: "#7C3AED",
      colorSoft: "rgba(124, 58, 237, 0.12)",
      tagline: "Rozwój i uczenie się, praca z dziećmi, młodzieżą i rodzicami, prowadzenie grup oraz praktyka w terenie.",
      summary:
        "Kameralna, mocno praktyczna specjalność łącząca psychologię rozwoju, edukacji, diagnozę szkolną, interwencję kryzysową, elementy SAZ oraz projektowanie oddziaływań indywidualnych i grupowych. Edukację rozumie szeroko — jako uczenie się i twórczy rozwój w biegu życia.",
      targetGroups: "Dzieci i młodzież (ze specjalnymi potrzebami, neuroróżnorodne, z ADHD, nieśmiałe, ale też wybitnie zdolne), rodzice, nauczyciele, opiekunowie oraz dorośli uczestnicy warsztatów.",
      style: "Bardzo praktyczny i warsztatowy, prowadzony przez praktyków w małych grupach. Bliskie relacje z kadrą, bezpłatne superwizje dla absolwentów oraz realne praktyki m.in. w liceum SWPS, stowarzyszeniu Wspólne Podwórko i na oddziale dziecięcym IPiN.",
      career: [
        "Psycholog w szkole, przedszkolu lub poradni psychologiczno-pedagogicznej (wysokie zapotrzebowanie na rynku)",
        "Prowadzenie grup warsztatowych, profilaktycznych i terapeutycznych (np. dla dzieci z ADHD, nieśmiałych, rodziców)",
        "Tutoring, coaching edukacyjny, mentoring, interwencja kryzysowa, organizacje pozarządowe (NGO)",
        "Solidna baza do szkoły psychoterapii (np. terapia dzieci, młodzieży i rodzin) oraz tworzenie komercyjnych programów edukacyjnych"
      ],
      credentials: "Dyplom magistra psychologii. Uwaga: program obecnego rocznika nie zawiera w sobie przygotowania pedagogicznego (wymaganego formalnie w szkołach — trzeba je uzupełnić osobno, choć dyrektorzy często dają na to czas po zatrudnieniu).",
      recruitment: "Łatwa dostępność i kameralność — w przeciwieństwie do klinicznej nie ma ostrego odsiewu, a kadra zna studentów osobiście i wspiera ich nawet po studiach.",
      forWhom: [
        "Osób nastawionych na konkretne, wymierne umiejętności (diagnoza przesiewowa, opinie, prowadzenie grup)",
        "Chcących wspierać dzieci, młodzież, rodziców i nauczycieli (również w obszarze neuroróżnorodności i kryzysu)",
        "Ceniących kameralną atmosferę, mentoring wykładowców i bogate praktyki terenowe"
      ],
      watchOut: [
        "Nie daje automatycznie przygotowania pedagogicznego ani uprawnień psychoterapeutycznych.",
        "Praktyki terenowe (np. IPiN, szkoły, stowarzyszenie) trudno zrealizować wyłącznie w soboty i niedziele — wymaga to elastyczności w tygodniu.",
        "Nie koncentruje się na psychopatologii dorosłych (choć daje elementy pracy z dorosłymi w edukacji i z rodzicami)."
      ],
      myths: [
        "Mit: „Po edukacyjnej jestem skazany/-a tylko na szkołę” — Fakt: umiejętności projektowania warsztatów, grup i programów rozwojowych sprawdzają się w poradniach, NGO, coachingu i poza oświatą.",
        "Mit: „Na edukacyjnej nie ma kontaktu z kliniczną praktyką” — Fakt: studenci mogą prowadzić grupy na oddziale otwartym Kliniki Psychiatrii Dzieci i Młodzieży IPiN oraz pracować z dziećmi neuroróżnorodnymi pod superwizją.",
        "Mit: „Trudno się dostać na dobrą praktyczną specjalność” — Fakt: miejsca są dostępne, a część studentów przenosiła się tu z klinicznej, chwaląc większą praktyczność zajęć."
      ],
      courses: {
        "Semestr 5": [
          "Wstęp do psychologii edukacyjnej (24h, 4 ECTS)",
          "Edukacyjne i rozwojowe potrzeby ucznia (24h, 4 ECTS)",
          "Nowatorskie metody w edukacji i psychoedukacji (24h, 4 ECTS)",
          "Praca z grupą (24h, 4 ECTS)"
        ],
        "Semestr 6": [
          "Specjalne potrzeby edukacyjne (24h, 4 ECTS)",
          "Diagnoza psychologiczna w edukacji (24h, 4 ECTS)",
          "Wspieranie poznawczego i emocjonalnego rozwoju dziecka (24h, 4 ECTS)",
          "Programy profilaktyczne i wychowawcze z elementami interwencji kryzysowej (24h, 4 ECTS)"
        ],
        "Semestr 7": [
          "Wstęp do programów modyfikacji zachowania (24h, 4 ECTS)",
          "Diagnoza przesiewowa w szkole i przedszkolu z elementami praktyki (24h, 4 ECTS)",
          "Opinie psychologiczne w edukacji (24h, 4 ECTS)",
          "Edukacja spersonalizowana: Tutoring, Coaching i Mentoring (24h, 4 ECTS)"
        ]
      }
    }
  },

  questions: [
    // --- BLOK 1: Z kim chcesz pracować? ---
    {
      id: 1,
      block: "Z kim chcesz pracować?",
      axis: "klinika",
      text: "Najbardziej interesuje mnie praca z osobami dorosłymi doświadczającymi zaburzeń psychicznych (np. depresji, zaburzeń lękowych, osobowości czy psychoz).",
      help: "Dotyczy głównej grupy odbiorców, z którą chcesz spotykać się na zajęciach i w przyszłej praktyce.",
      weights: { kliniczna: 2, pps: -1, saz: 0, edukacyjna: -2 },
      reasons: {
        kliniczna: "To rdzeń Psychologii klinicznej i zdrowia — aż kilka przedmiotów dotyczy wprost zaburzeń afektywnych, lękowych, osobowości i spektrum schizofrenii u dorosłych.",
        pps: "PPS skupia się na funkcjonowaniu w relacjach, grupach i kryzysach systemowych, a nie na psychopatologii klinicznej.",
        saz: "SAZ obejmuje pracę z dorosłymi (m.in. w nurcie ACT/FAP), lecz bez klasycznego podziału na jednostki chorobowe.",
        edukacyjna: "Edukacyjna koncentruje się na rozwoju, uczeniu się oraz wsparciu dzieci, młodzieży, rodziców i nauczycieli."
      }
    },
    {
      id: 2,
      block: "Z kim chcesz pracować?",
      axis: "edukacja",
      text: "Chcę pracować głównie z dziećmi i młodzieżą — wspierać ich rozwój poznawczy, emocjonalny oraz funkcjonowanie w szkole lub przedszkolu.",
      help: "Obejmuje zarówno dzieci z trudnościami, jak i rozwijanie zasobów młodych ludzi.",
      weights: { kliniczna: -1, pps: -2, saz: 1, edukacyjna: 2 },
      reasons: {
        kliniczna: "Na Klinicznej zagadnienia dziecięce zajmują tylko jeden moduł (zaburzenia neurorozwojowe) — wykładowcy zalecają tu specjalizację podyplomową.",
        pps: "PPS koncentruje się na dorosłych, parach, zespołach, organizacjach i zjawiskach społecznych.",
        saz: "Duża część SAZ dotyczy terapii behawioralnej dzieci oraz zastosowań w edukacji i przedszkolach integracyjnych.",
        edukacyjna: "To główny obszar Psychologii edukacyjnej — od wspierania rozwoju dziecka po diagnozę szkolną i współpracę z placówkami."
      }
    },
    {
      id: 3,
      block: "Z kim chcesz pracować?",
      axis: "behawioryzm",
      text: "Bliska jest mi praca z dziećmi i młodzieżą w spektrum autyzmu lub z innymi wyzwaniami neurorozwojowymi nad samodzielnością, komunikacją i redukcją zachowań trudnych.",
      help: "Np. budowanie mowy funkcjonalnej, trening umiejętności społecznych, wsparcie w ośrodkach terapeutycznych.",
      weights: { kliniczna: 0, pps: -2, saz: 2, edukacyjna: 1 },
      reasons: {
        kliniczna: "Omawia zaburzenia neurorozwojowe w jednym module, ale głównie z perspektywy diagnostyczno-klinicznej.",
        pps: "Tematyka spektrum autyzmu i terapii rozwojowej dzieci nie jest częścią programu PPS.",
        saz: "Jedna z najsilniejszych stron SAZ: osobne przedmioty z terapii behawioralnej dzieci z zaburzeniami rozwoju, oceny funkcjonalnej i budowania umiejętności oraz praktyki w wyspecjalizowanych fundacjach.",
        edukacyjna: "Mocno obecne w ramach specjalnych potrzeb edukacyjnych oraz praktyk „Ułatwiamy życie z neuroróżnorodnością” w stowarzyszeniu Wspólne Podwórko."
      }
    },
    {
      id: 4,
      block: "Z kim chcesz pracować?",
      axis: "systemy",
      text: "Zamiast indywidualnej pracy z jednym pacjentem wolę pracować z grupami, zespołami, liderami lub całymi organizacjami.",
      help: "Np. dynamika zespołu, zarządzanie, szkolenia, budowanie relacji w grupie.",
      weights: { kliniczna: -2, pps: 2, saz: -1, edukacyjna: 1 },
      reasons: {
        kliniczna: "Program koncentruje się głównie na indywidualnej relacji klinicznej i diagnozie pacjenta.",
        pps: "PPS stawia w centrum człowieka w systemach organizacyjnych i społecznych — uczy pracy z zespołami, liderami i instytucjami.",
        saz: "Choć istnieje obszar OBM (motywowanie pracowników), większość programu dotyczy indywidualnej analizy funkcjonalnej.",
        edukacyjna: "Zawiera mocny blok „Praca z grupą” oraz projektowanie warsztatów i programów profilaktycznych dla grup."
      }
    },
    {
      id: 5,
      block: "Z kim chcesz pracować?",
      axis: "klinika",
      text: "Ciekawi mnie pomoc psychologiczna w kontekście zdrowia somatycznego — np. pacjentom kardiologicznym, onkologicznym, seniorom lub rodzinom w okresie okołoporodowym.",
      help: "Psychologia zdrowia: towarzyszenie w chorobie, rehabilitacji, geriatrii i zmianie nawyków zdrowotnych.",
      weights: { kliniczna: 2, pps: -1, saz: -2, edukacyjna: -1 },
      reasons: {
        kliniczna: "Unikalny atut tej specjalności: aż dwa przedmioty z Zastosowań psychologii zdrowia (rozwijanie zdrowia oraz pomoc w chorobie, geriatrii i okresie okołoporodowym).",
        pps: "Dotyka zdrowia publicznego w skali makro, ale nie pracy klinicznej z pacjentem chorym somatycznie.",
        saz: "Nie obejmuje psychologii chorób somatycznych, geriatrii ani opieki okołoporodowej.",
        edukacyjna: "Porusza temat uczniów z chorobami somatycznymi w szkole, lecz nie pracy szpitalnej z dorosłymi pacjentami."
      }
    },
    {
      id: 6,
      block: "Z kim chcesz pracować?",
      axis: "edukacja",
      text: "Widzę siebie we współpracy z całym otoczeniem młodego człowieka: rodzicami, nauczycielami, wychowawcami oraz innymi specjalistami (np. psychiatrami, prawnikami).",
      help: "System wsparcia wokół dziecka, konsultacje rodzicielskie, współpraca ze szkołą.",
      weights: { kliniczna: -1, pps: 0, saz: 1, edukacyjna: 2 },
      reasons: {
        kliniczna: "Współpraca interdyscyplinarna dotyczy tu raczej zespołów szpitalnych i psychiatrów dorosłych.",
        pps: "Porusza system rodzinny i komunikację w rodzinie, ale bez kontekstu szkolnego i nauczycieli.",
        saz: "Praca behawioralna z dzieckiem wymaga ścisłej współpracy z rodzicami i nauczycielami w celu generalizacji umiejętności.",
        edukacyjna: "Kierowniczka specjalności wprost podkreśla: „z młodym człowiekiem dostajemy też rodzica, nauczyciela i opiekuna”; na zajęciach pojawiają się też psychiatrzy i prawnicy od praw dziecka."
      }
    },

    // --- BLOK 2: Co najbardziej Cię kręci merytorycznie? ---
    {
      id: 7,
      block: "Obszar merytoryczny",
      axis: "klinika",
      text: "Fascynuje mnie psychopatologia, podejście transdiagnostyczne (m.in. w świetle ICD-11) i odkrywanie wspólnych mechanizmów stojących za różnymi zaburzeniami.",
      help: "Np. mechanizmy samoregulacji, emocji i procesów poznawczych wykraczające poza sztywne etykiety.",
      weights: { kliniczna: 2, pps: -2, saz: 0, edukacyjna: -1 },
      reasons: {
        kliniczna: "Semestr 5 otwiera przedmiot „Transdiagnostyczne mechanizmy zdrowia psychicznego”, a podejście dymensjonalne i ICD-11 to motyw przewodni specjalności.",
        pps: "PPS świadomie odchodzi od psychopatologii na rzecz procesów społecznych i rozwojowych.",
        saz: "Szuka uniwersalnych praw zachowania i funkcji objawu, ale w zupełnie innym języku teoretycznym niż klasyfikacje ICD.",
        edukacyjna: "Odwołuje się do najczęstszych zaburzeń spotykanych u dzieci w szkole, bez głębokiej psychopatologii dorosłych."
      }
    },
    {
      id: 8,
      block: "Obszar merytoryczny",
      axis: "systemy",
      text: "Bardzo interesują mnie bliskie relacje międzyludzkie: psychologia miłości, przyjaźni, funkcjonowania par oraz komunikacji i konfliktów w rodzinie.",
      help: "Analiza związków przez różne teorie (m.in. Gottmana, mentalizację, terapię par).",
      weights: { kliniczna: 0, pps: 2, saz: -1, edukacyjna: 0 },
      reasons: {
        kliniczna: "Relacje pojawiają się w kontekście zaburzeń i relacji terapeutycznej, nie jako osobny dwusemestralny cykl o związkach.",
        pps: "Dwa pełne przedmioty: „Psychologia miłości, przyjaźni i bliskich związków I i II” (w tym warsztaty diagnozy i rozwoju systemu rodzinnego).",
        saz: "Nie koncentruje się na psychologii związków romantycznych ani terapii par.",
        edukacyjna: "Omawia dynamikę rodziny w kontekście etapów rozwojowych dziecka, ale bez dedykowanego bloku o związkach par."
      }
    },
    {
      id: 9,
      block: "Obszar merytoryczny",
      axis: "behawioryzm",
      text: "Pociąga mnie współczesny behawioryzm i trzecia fala terapii (ACT, FAP) — rozwijanie elastyczności psychologicznej oraz badanie roli ludzkiego języka w zachowaniu.",
      help: "Funkcjonalny kontekstualizm, Terapia Akceptacji i Zaangażowania (ACT), Terapia Oparta na Analizie Funkcjonalnej (FAP).",
      weights: { kliniczna: 0, pps: -2, saz: 2, edukacyjna: -1 },
      reasons: {
        kliniczna: "Omawia CBT i III falę jedynie jako jeden z wielu nurtów w przeglądzie psychoterapii.",
        pps: "Nie pracuje w paradygmacie analizy zachowania ani ACT/FAP.",
        saz: "To drugi filar specjalności („kliniczna analiza zachowania”): kontekstualna nauka o zachowaniu, zachowania werbalne oraz warsztaty elastyczności psychologicznej.",
        edukacyjna: "Wykorzystuje jedynie wybrane, proste protokoły behawioralne do modyfikacji zachowania w szkole."
      }
    },
    {
      id: 10,
      block: "Obszar merytoryczny",
      axis: "edukacja",
      text: "Ciekawi mnie, jak ludzie się uczą, jak wspierać rozwój poznawczy i twórczość oraz jak pracować zarówno z uczniami ze specjalnymi potrzebami, jak i wybitnie zdolnymi.",
      help: "Edukacja rozumiana szeroko — nie tylko szkoła, ale też kreatywność, pamięć i rozwój w biegu życia.",
      weights: { kliniczna: -2, pps: -1, saz: 0, edukacyjna: 2 },
      reasons: {
        kliniczna: "Procesy uczenia się i pedagogika twórczości leżą poza zakresem specjalności klinicznej.",
        pps: "Dotyczy rozwoju osobistego i twórczego przywództwa, ale nie psychologii uczenia się ani uczniów zdolnych.",
        saz: "Uczy skutecznych technik nauczania nowych umiejętności, ale mniej akcentuje kreatywność i edukację dzieci zdolnych.",
        edukacyjna: "Kluczowe tematy na tej specjalności: nowatorskie metody w edukacji, rozwój twórczy, treningi poznawcze i specjalne potrzeby (w tym uczniowie zdolni)."
      }
    },
    {
      id: 11,
      block: "Obszar merytoryczny",
      axis: "systemy",
      text: "Interesują mnie zjawiska społeczne i polityczne: mechanizmy sprawowania i podlegania władzy, przywództwo, polaryzacja, nierówności oraz kryzysy masowe.",
      help: "Psychologia polityczna, psychospołeczne aspekty katastrof i kryzysów instytucjonalnych.",
      weights: { kliniczna: -2, pps: 2, saz: -2, edukacyjna: -1 },
      reasons: {
        kliniczna: "Skupia się na zdrowiu psychicznym jednostki, a nie na procesach politycznych czy władzy społecznej.",
        pps: "Znak rozpoznawczy PPS: triada przedmiotów „Władza w relacjach społecznych”, „Psychologia polityczna” i „Przywództwo” oraz dwa moduły o kryzysach społecznych.",
        saz: "Nie podejmuje tematyki psychologii politycznej ani kryzysów masowych.",
        edukacyjna: "Omawia kryzysy w skali szkoły i klasy, a nie zjawiska polityczne czy makrospołeczne."
      }
    },
    {
      id: 12,
      block: "Obszar merytoryczny",
      axis: "klinika",
      text: "Chcę zgłębiać tematykę uzależnień (substancjalnych i behawioralnych) oraz przygotować się do pracy w sytuacjach newralgicznych, takich jak kryzys samobójczy, agresja czy manipulacja.",
      help: "Trudne sytuacje kliniczne i prawne w gabinecie oraz placówkach pomocowych.",
      weights: { kliniczna: 2, pps: -1, saz: -1, edukacyjna: 0 },
      reasons: {
        kliniczna: "Osobny przedmiot „Uzależnienia” oraz moduł „Wybrane problemy psychiczne osób dorosłych” poświęcony m.in. kryzysowi samobójczemu, agresji, manipulacji i aspektom prawnym.",
        pps: "Porusza kryzysy społeczne i konflikty, ale nie uzależnienia ani suicydologię kliniczną.",
        saz: "Uczy pracy z zachowaniami trudnymi (np. agresją) metodą analizy funkcjonalnej, bez modułu o uzależnieniach klinicznych.",
        edukacyjna: "Zawiera podstawy interwencji kryzysowej w środowisku szkolnym, ale bez specjalistycznego modułu o uzależnieniach dorosłych."
      }
    },
    {
      id: 13,
      block: "Obszar merytoryczny",
      axis: "edukacja",
      text: "Ważne są dla mnie współczesne wyzwania młodych ludzi: przeciwdziałanie przemocy rówieśniczej, hejtowi, cyberbullyingowi, wykluczeniu oraz praca w wielokulturowej klasie.",
      help: "Środowisko cyfrowe dzieci i młodzieży, prawa dziecka oraz różnorodność kulturowa w oświacie.",
      weights: { kliniczna: -1, pps: 1, saz: 0, edukacyjna: 2 },
      reasons: {
        kliniczna: "Nie skupia się na środowisku szkolnym, cyberbullyingu ani prawach dziecka.",
        pps: "Podejmuje tematykę przeciwdziałania bullyingowi i adaptacji międzykulturowej w kontekście społecznym i organizacyjnym.",
        saz: "Daje narzędzia behawioralne dla edukacji, ale bez dedykowanego nacisku na cyberbullying i wielokulturowość.",
        edukacyjna: "Zajęcia prowadzą eksperci od przemocy i hejtu (współtwórcy projektów RESQL), wielokulturowości, świata cyfrowego młodzieży oraz praw dziecka."
      }
    },
    {
      id: 14,
      block: "Obszar merytoryczny",
      axis: "systemy",
      text: "Wolę koncentrować się na zasobach, wspomaganiu rozwoju i „jasnej stronie” psychologii niż głównie na zaburzeniach, objawach i psychopatologii.",
      help: "Praca z osobami zdrowymi, rozwijanie potencjału, dobrostanu i skutecznej współpracy.",
      weights: { kliniczna: -2, pps: 2, saz: 0, edukacyjna: 1 },
      reasons: {
        kliniczna: "Choć zawiera psychologię zdrowia (salutogenezę), większość z 12 przedmiotów dotyczy jednak psychopatologii i zaburzeń.",
        pps: "Wykładowcy PPS wprost przeciwstawiają tę specjalność „ciemnej stronie” człowieka — stawiają na zasoby, rozwój i wspomaganie potencjału.",
        saz: "Łączy budowanie nowych umiejętności (zasobów) z redukcją wyzwań behawioralnych.",
        edukacyjna: "Mocno akcentuje wyłapywanie zasobów ucznia, twórczość, tutoring i wspieranie rozwoju."
      }
    },

    // --- BLOK 3: Metodologia, diagnoza i styl myślenia ---
    {
      id: 15,
      block: "Metodologia i styl pracy",
      axis: "behawioryzm",
      text: "Lubię twardy pomiar, analizę danych, wykresy postępów i opieranie interwencji na obserwowalnym zachowaniu oraz precyzyjnej metodologii eksperymentalnej.",
      help: "Dwa semestry poświęcone pomiarowi zachowania, graficznej prezentacji danych i ocenie behawioralnej.",
      weights: { kliniczna: -1, pps: 0, saz: 2, edukacyjna: -1 },
      reasons: {
        kliniczna: "Opiera się na wiedzy empirycznej, ale w praktyce klinicznej kładzie nacisk na wywiad, relację i analizę przypadku, a nie wykresy pojedynczych zachowań.",
        pps: "Bardzo mocno stawia na badania (evidence-based) i metodologię, jednak w kontekście badań społecznych, nie pomiaru behawioralnego.",
        saz: "Znak firmowy tej specjalności: „Metody pomiaru i analiza danych I i II” oraz „Eksperymentalna analiza zachowania” uczą pracy na twardych danych i wykresach.",
        edukacyjna: "Uczy weryfikacji badań naukowych, ale na co dzień stawia bardziej na testy rozwojowe, obserwację i warsztat niż na metodologię eksperymentalną."
      }
    },
    {
      id: 16,
      block: "Metodologia i styl pracy",
      axis: "klinika",
      text: "Diagnozę psychologiczną rozumiem jako głębokie myślenie kliniczne: stawianie i weryfikowanie hipotez o źródłach cierpienia i objawów pacjenta.",
      help: "Złożona konceptualizacja przypadku, różnicowanie zaburzeń i planowanie strategii pomocy.",
      weights: { kliniczna: 2, pps: -1, saz: 0, edukacyjna: 0 },
      reasons: {
        kliniczna: "Wykładowcy definiują diagnozę dokładnie jako myślenie kliniczne (stawianie i weryfikacja hipotez), zwieńczone „Zaawansowaną diagnozą kliniczną”.",
        pps: "Diagnoza w PPS dotyczy konfliktów, kryzysów, zespołów i systemów, a nie objawów klinicznych jednostki.",
        saz: "Zamiast diagnozy źródeł wewnętrznych stawia na diagnozę funkcjonalną relacji zachowanie–środowisko.",
        edukacyjna: "Uczy diagnozy funkcjonalnej i edukacyjnej w kontekście trudności szkolnych, a nie różnicowania psychopatologii dorosłych."
      }
    },
    {
      id: 17,
      block: "Metodologia i styl pracy",
      axis: "edukacja",
      text: "Chcę nauczyć się przeprowadzać diagnozę przesiewową w szkole i przedszkolu, czytać i pisać opinie psychologiczne oraz przekładać je na konkretne zalecenia.",
      help: "Praktyczna znajomość dokumentacji, testów edukacyjnych i orzecznictwa/opiniowania.",
      weights: { kliniczna: -1, pps: -2, saz: 0, edukacyjna: 2 },
      reasons: {
        kliniczna: "Uczy diagnozy klinicznej i opiniowania dorosłych, nie zaś procedur przesiewowych w przedszkolach i szkołach.",
        pps: "Nie obejmuje diagnozy edukacyjnej ani pisania opinii szkolnych.",
        saz: "Omawia wybrane narzędzia oceny (np. oceny rozwoju werbalnego i autyzmu), ale nie system opinii szkolnych.",
        edukacyjna: "Dedykowane przedmioty: „Diagnoza psychologiczna w edukacji”, „Diagnoza przesiewowa w szkole i przedszkolu” oraz „Opinie psychologiczne w edukacji”."
      }
    },
    {
      id: 18,
      block: "Metodologia i styl pracy",
      axis: "systemy",
      text: "Świetnie czuję się w analizie konfliktów, negocjacjach i mediacjach — chcę poznawać oparte na dowodach protokoły rozwiązywania sporów.",
      help: "Praca nad odbudową relacji, deeskalacją konfliktów i etycznym wywieraniem wpływu.",
      weights: { kliniczna: -2, pps: 2, saz: -1, edukacyjna: 0 },
      reasons: {
        kliniczna: "Nie obejmuje warsztatów z negocjacji ani mediacji.",
        pps: "Moduł „Konflikty – uwarunkowania, dynamika, rozwiązywanie” obejmuje warsztaty z negocjacji, mediacji i protokołów evidence-based.",
        saz: "Koncentruje się na modyfikacji zachowania i analizie funkcjonalnej, nie na mediacjach.",
        edukacyjna: "Porusza rozwiązywanie konfliktów w relacji szkoła–rodzic/nauczyciel, lecz bez dedykowanego kursu mediacji i negocjacji."
      }
    },
    {
      id: 19,
      block: "Metodologia i styl pracy",
      axis: "behawioryzm",
      text: "Zamiast klasycznego etykietowania zaburzeń wolę analizę funkcjonalną: sprawdzanie, co w otoczeniu wywołuje i podtrzymuje dane zachowanie oraz czego brakuje w środowisku.",
      help: "Podejście skupione na funkcji zachowania i konkretnej zmianie warunków środowiskowych.",
      weights: { kliniczna: -1, pps: -1, saz: 2, edukacyjna: 1 },
      reasons: {
        kliniczna: "Łączy podejście dymensjonalne z klasyczną wiedzą o zaburzeniach (ICD/DSM), nie opiera się na analizie funkcjonalnej w rozumieniu SAZ.",
        pps: "Analizuje kontekst społeczny i systemowy, ale nie metodą behawioralnej analizy funkcjonalnej.",
        saz: "To absolutny fundament specjalności — analiza funkcjonalna zastępuje tu konieczność polegania wyłącznie na diagnozie nozologicznej.",
        edukacyjna: "Wprowadza elementy diagnozy funkcjonalnej i dopasowania interwencji do kontekstu środowiskowego ucznia."
      }
    },
    {
      id: 20,
      block: "Metodologia i styl pracy",
      axis: "klinika",
      text: "Zależy mi na przekrojowym poznaniu wielu nurtów psychoterapii (CBT, psychodynamiczny, systemowy, schematy, EFT), zamiast zamykania się w jednej szkole teoretycznej.",
      help: "Eklektyczny, wielonurtowy przegląd metod leczenia i budowania relacji terapeutycznej.",
      weights: { kliniczna: 2, pps: 1, saz: -2, edukacyjna: 0 },
      reasons: {
        kliniczna: "Zajęcia prowadzi kadra reprezentująca wiele szkół terapeutycznych (CBT, psychoanaliza, psychodynamiczny, systemowy, schematy, EFT, ericksonowski).",
        pps: "Łączy różne teorie (m.in. systemowe, Gottmana, mentalizację), co doceniają przyszli psychoterapeuci par.",
        saz: "Celowo stawia na maksymalną spójność jednego, konsekwentnego paradygmatu behawioralnego i kontekstualnego (SAZ + ACT/FAP).",
        edukacyjna: "Integruje wiedzę z kilku działów psychologii, ale nie daje przekrojowego kursu nurtów psychoterapii."
      }
    },

    // --- BLOK 4: Forma zajęć, warsztaty i klimat studiowania ---
    {
      id: 21,
      block: "Forma zajęć i praktyka",
      axis: "warsztat",
      text: "Najwięcej uczę się na intensywnych zajęciach aktywizujących: grach symulacyjnych, role-playing, debatach i analizowaniu bieżących wydarzeń ze świata.",
      help: "Dużo interakcji, odgrywania ról i partnerskiej dyskusji z wykładowcami oraz grupą.",
      weights: { kliniczna: -1, pps: 2, saz: 0, edukacyjna: 1 },
      reasons: {
        kliniczna: "Przeważają wykłady, seminaria i analiza studiów przypadku w modelu akademickim.",
        pps: "Wykładowcy wprost wskazują gry symulacyjne, role-playing i komentowanie bieżących wydarzeń jako rdzeń metodyki zajęć (co może być wyzwaniem dla osób unikających aktywizacji).",
        saz: "Dużo ćwiczeń praktycznych i projektów, ale mniej gier symulacyjnych i debat społecznych.",
        edukacyjna: "Zajęcia mają mocno warsztatowy, dyskusyjny charakter dzięki kameralnym grupom."
      }
    },
    {
      id: 22,
      block: "Forma zajęć i praktyka",
      axis: "warsztat",
      text: "Chcę zdobyć praktyczny warsztat prowadzenia grup — zarówno warsztatowych i profilaktycznych, jak i grup wsparcia czy terapeutycznych dla dzieci, rodziców lub dorosłych.",
      help: "Zarządzanie dynamiką grupy, projektowanie scenariuszy zajęć i programów wychowawczych.",
      weights: { kliniczna: -1, pps: 1, saz: 0, edukacyjna: 2 },
      reasons: {
        kliniczna: "Skupia się przede wszystkim na indywidualnej pracy klinicznej, a nie na prowadzeniu warsztatów i grup.",
        pps: "Uczy pracy z zespołami i prowadzenia interwencji rozwojowych dla grup dorosłych.",
        saz: "Obejmuje naukę umiejętności społecznych i pracę w klasie, lecz w mniejszym stopniu skupia się na facylitacji grup wsparcia.",
        edukacyjna: "Mocny nacisk na „Pracę z grupą”, tworzenie programów profilaktycznych oraz realne współprowadzenie grup (m.in. w liceum SWPS, Wspólnym Podwórku i IPiN)."
      }
    },
    {
      id: 23,
      block: "Forma zajęć i praktyka",
      axis: "behawioryzm",
      text: "Cenię konkretne procedury krok po kroku — podoba mi się projektowanie programów edukacyjno-terapeutycznych oraz przetestowanie metod zmiany na własnych nawykach.",
      help: "Na SAZ realizuje się m.in. autorski projekt redukcji i rozwijania własnych zachowań.",
      weights: { kliniczna: -1, pps: -1, saz: 2, edukacyjna: 1 },
      reasons: {
        kliniczna: "Unika sztywnych procedur „krok po kroku” na rzecz indywidualnej konceptualizacji klinicznej.",
        pps: "Stawia na elastyczność i myślenie systemowe zamiast protokołów treningu behawioralnego.",
        saz: "W programie są wprost przedmioty: „Konstruowanie programów edukacyjno-terapeutycznych”, „Wdrażanie teorii w praktykę” oraz „Redukcja i rozwijanie zachowań własnych”.",
        edukacyjna: "Zawiera praktyczny przedmiot „Wstęp do programów modyfikacji zachowania” z prostymi protokołami do szkoły."
      }
    },
    {
      id: 24,
      block: "Forma zajęć i praktyka",
      axis: "warsztat",
      text: "Zależy mi na kameralnych grupach, bliskich relacjach z kadrą praktyków oraz dostępie do bezpłatnych konsultacji i superwizji nawet po zakończeniu studiów.",
      help: "Mniejsza specjalność oznacza indywidualny kontakt z wykładowcami i łatwiejszy dostęp do praktyk.",
      weights: { kliniczna: -2, pps: 0, saz: 1, edukacyjna: 2 },
      reasons: {
        kliniczna: "Największa i najbardziej oblegana specjalność (wiele grup, wysokie obłożenie) — trudniej o tak kameralny format.",
        pps: "Partnerska atmosfera i aktywna kadra, choć większa skala niż na edukacyjnej.",
        saz: "Również kameralna (1–2 grupy na IOS), z bliskim kontaktem ze środowiskiem analityków zachowania.",
        edukacyjna: "Znak rozpoznawczy Edukacyjnej: bardzo kameralne grupy, ścisła współpraca z zespołem praktyków oraz uruchomione bezpłatne superwizje dla absolwentów."
      }
    },
    {
      id: 25,
      block: "Forma zajęć i praktyka",
      axis: "klinika",
      text: "Dobrze czuję się w ogólnoakademickim profilu studiów — szukam szerokiej, solidnej bazy teoretyczno-diagnostycznej, traktując ją jako fundament pod dalsze szkolenia podyplomowe.",
      help: "Świadomość, że studia magisterskie to pierwszy etap drogi zawodowej wymagającej dalszego kształcenia.",
      weights: { kliniczna: 2, pps: 1, saz: -1, edukacyjna: -1 },
      reasons: {
        kliniczna: "Wykładowcy bardzo wyraźnie akcentują ogólnoakademicki profil i rolę „pierwszego kroku” wymagającego dalszej edukacji (szkoła psychoterapii / specjalizacja).",
        pps: "Mocno dba o tożsamość akademicką i zaplecze teoretyczno-badawcze połączone z praktyką.",
        saz: "Mocniej nastawiona na natychmiastowe, konkretne techniki i przygotowanie pod certyfikację zawodową PLTB/IBA.",
        edukacyjna: "Studenci wybierają ją właśnie za wyjątkowo wysoki poziom praktyczności i gotowe narzędzia „do wzięcia od razu”."
      }
    },
    {
      id: 26,
      block: "Forma zajęć i praktyka",
      axis: "behawioryzm",
      text: "Interesuje mnie praktyczne wdrażanie strategii behawioralnych w ośrodkach terapeutycznych lub placówkach integracyjnych — nauka mowy funkcjonalnej, samodzielności i umiejętności społecznych.",
      help: "Bezpośrednia praca treningowo-terapeutyczna z programem i superwizją.",
      weights: { kliniczna: -1, pps: -2, saz: 2, edukacyjna: 1 },
      reasons: {
        kliniczna: "Nie obejmuje praktycznego treningu behawioralnego w ośrodkach dla dzieci ze specjalnymi potrzebami.",
        pps: "Nie jest związana z terapią behawioralną ani placówkami integracyjnymi.",
        saz: "Bezpośrednio odzwierciedla praktyki i program SAZ (m.in. Fundacja Krok po Kroku, Skolar, przedmiot „Stosowana analiza zachowania w edukacji” i „Budowanie repertuaru nowych umiejętności”).",
        edukacyjna: "Współpracuje ze stowarzyszeniem Wspólne Podwórko i szkołami, łącząc elementy behawioralne z podejściem rozwojowym."
      }
    },

    // --- BLOK 5: Ścieżki kariery, certyfikaty i realia ---
    {
      id: 27,
      block: "Ścieżka kariery i realia",
      axis: "kariera",
      text: "Rozważam w przyszłości podyplomową specjalizację z psychologii klinicznej, pracę w szpitalu psychiatrycznym, poradni zdrowia psychicznego albo opiniowanie dla sądów.",
      help: "Klasyczna ścieżka kliniczno-medyczna lub sądowa.",
      weights: { kliniczna: 2, pps: -2, saz: -1, edukacyjna: -1 },
      reasons: {
        kliniczna: "Najbardziej naturalne przygotowanie merytoryczne do szpitali, poradni zdrowia psychicznego, specjalizacji klinicznej i opiniowania sądowego.",
        pps: "Kieruje raczej ku organizacjom, mediacjom, NGO, mediom i pracy z relacjami.",
        saz: "Prowadzi częściej do ośrodków terapii behawioralnej i certyfikacji PLTB/IBA niż do szpitali psychiatrycznych dorosłych.",
        edukacyjna: "Przygotowuje głównie do poradni psychologiczno-pedagogicznych, szkół i pracy z młodymi pacjentami (w tym IPiN), nie do psychiatrii dorosłych czy sądów."
      }
    },
    {
      id: 28,
      block: "Ścieżka kariery i realia",
      axis: "kariera",
      text: "Atrakcyjna jest dla mnie możliwość zaliczenia już w trakcie studiów części akademickiej do certyfikatów zawodowych analityka lub terapeuty behawioralnego (PLTB / międzynarodowy IBA).",
      help: "SWPS jest Approved Content Providerem dla IBAO — studia pokrywają wymogi teoretyczne do certyfikatu IBA oraz PLTB.",
      weights: { kliniczna: -2, pps: -2, saz: 2, edukacyjna: -1 },
      reasons: {
        kliniczna: "Nie realizuje programu certyfikacji PLTB ani IBA.",
        pps: "Nie realizuje programu certyfikacji PLTB ani IBA.",
        saz: "Jedyna specjalność na SWPS, która pokrywa wymogi akademickie/teoretyczne do Polskiej Licencji Terapeuty Behawioralnego (PLTB) oraz międzynarodowego certyfikatu IBA (IBAO).",
        edukacyjna: "Zawiera tylko wstęp do modyfikacji zachowania — nie daje ścieżki do PLTB ani IBA."
      }
    },
    {
      id: 29,
      block: "Ścieżka kariery i realia",
      axis: "kariera",
      text: "Widzę swoją przyszłość zawodową w biznesie, HR, doradztwie organizacyjnym, NGO, sektorze publicznym albo w zarządzaniu kryzysowym.",
      help: "Zastosowanie psychologii poza gabinetem medycznym i poza szkołą.",
      weights: { kliniczna: -2, pps: 2, saz: 0, edukacyjna: -1 },
      reasons: {
        kliniczna: "Program koncentruje się na ochronie zdrowia i pomocy klinicznej, nie na biznesie czy HR.",
        pps: "Główne ścieżki absolwentów PPS: biznes, HR, zarządzanie zespołami, szkolenia, NGO, organizacje humanitarne i sektor publiczny.",
        saz: "Wspomina o zastosowaniach biznesowych (OBM, BHP), ale stanowią one mniejszą część programu niż terapia dzieci i ACT.",
        edukacyjna: "Uczy też tworzenia programów „do sprzedania na zewnątrz”, lecz jej trzon to środowisko edukacyjne i rozwojowe."
      }
    },
    {
      id: 30,
      block: "Ścieżka kariery i realia",
      axis: "kariera",
      text: "Zastanawiam się nad pracą jako psycholog w szkole lub poradni psychologiczno-pedagogicznej, albo nad rolą tutora, mentora czy coacha edukacyjnego.",
      help: "Warto wiedzieć: w szkołach wymagane jest osobne przygotowanie pedagogiczne, ale zapotrzebowanie na psychologów jest ogromne.",
      weights: { kliniczna: -2, pps: -1, saz: 0, edukacyjna: 2 },
      reasons: {
        kliniczna: "Nie uczy specyfiki systemu edukacji, pracy w poradni pedagogicznej ani tutoringu.",
        pps: "Wspiera rozwój i coaching, ale bez kontekstu szkolnego i poradni psychologiczno-pedagogicznych.",
        saz: "Przygotowuje do stosowania strategii behawioralnych w edukacji (również wymaga osobnych uprawnień pedagogicznych do pracy w szkole).",
        edukacyjna: "Wprost przygotowuje do roli psychologa w szkole/poradni (którą wykładowcy polecają jako świetny poligon na start) oraz zawiera przedmiot „Edukacja spersonalizowana: Tutoring, Coaching i Mentoring”."
      }
    },
    {
      id: 31,
      block: "Ścieżka kariery i realia",
      axis: "systemy",
      text: "Bliska jest mi rola eksperta zabierającego głos w sferze publicznej — np. w zdrowiu publicznym, mediach, debatach lub projektowaniu kampanii społecznych opartych na nauce.",
      help: "Argumentacja oparta na dowodach, wystąpienia eksperckie i psychologia w interesie publicznym.",
      weights: { kliniczna: 0, pps: 2, saz: -1, edukacyjna: 0 },
      reasons: {
        kliniczna: "Daje wiedzę ekspercką o zdrowiu psychicznym, ale nie uczy komunikacji publicznej ani politycznej.",
        pps: "Obejmuje wprost przedmiot „Psychologia społeczna w interesie publicznym”, wystąpienia eksperckie, tworzenie etycznych narracji oraz pracę w mediach i debatach.",
        saz: "Skupia się na pracy bezpośredniej i analizie danych, nie na komunikacji medialnej czy politycznej.",
        edukacyjna: "Koncentruje się na bezpośrednich interwencjach w placówkach i społecznościach szkolnych."
      }
    },
    {
      id: 32,
      block: "Ścieżka kariery i realia",
      axis: "kariera",
      text: "Interesuje mnie wykorzystanie konkretnych praw uczenia się i mierzalnych celów w pracy z dorosłymi — w coachingu, zmianie nawyków lub motywowaniu pracowników (np. w obszarze BHP).",
      help: "Pozakliniczne zastosowania analizy zachowania (OBM — Organizational Behavior Management) i praca nad nawykami.",
      weights: { kliniczna: -2, pps: 1, saz: 2, edukacyjna: -1 },
      reasons: {
        kliniczna: "Porusza zmianę nawyków w kontekście zdrowia somatycznego, ale nie coaching biznesowy ani motywowanie pracowników.",
        pps: "Omawia motywowanie zespołów i przywództwo, jednak z perspektywy psychologii społecznej, a nie praw uczenia się i OBM.",
        saz: "W transkrypcji wyraźnie wskazane jako pozakliniczna ścieżka SAZ: coaching, zmiana nawyków oraz OBM (zarządzanie zachowaniami w organizacji, m.in. BHP).",
        edukacyjna: "Skupia się na coachingu edukacyjnym i rozwoju uczniów/nauczycieli, a nie na OBM w firmach."
      }
    }
  ]
};
