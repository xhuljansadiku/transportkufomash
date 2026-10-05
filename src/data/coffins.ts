import type { Locale } from "@/i18n/routing";

type Localized<T = string> = Record<Locale, T>;

export type WoodQuality = "basic" | "standard" | "premium" | "oak";

export type Coffin = {
  slug: string;
  name: string;
  article: string;
  /** SEK incl. 25 % VAT */
  price: number;
  finish: Localized;
  weightKg: number;
  /** Values exactly as given in the supplier catalogue, e.g. "57/64" */
  widthCm: string;
  heightCm: string;
  lengthCm: string;
  linedBottom: boolean;
  linedLid: boolean;
  mattress: boolean;
  handles: "none" | "wood" | "metal";
  handleCount?: number;
  wood: WoodQuality;
  hiddenScrews: boolean;
  hasImage: boolean;
};

export type CoffinFamily = {
  id: string;
  name: Localized;
  points: Localized<string[]>;
  coffins: Coffin[];
};

type Spec = Omit<Coffin, "slug" | "name" | "article" | "price" | "finish" | "hasImage">;

const base: Spec = {
  weightKg: 38,
  widthCm: "57/65",
  heightCm: "43/50",
  lengthCm: "197/200",
  linedBottom: true,
  linedLid: false,
  mattress: true,
  handles: "wood",
  wood: "standard",
  hiddenScrews: false,
};

const classic: Spec = {
  ...base,
  weightKg: 40,
  widthCm: "62/68",
  lengthCm: "201/208",
  linedLid: true,
  hiddenScrews: true,
};

const c = (
  slug: string,
  name: string,
  article: string,
  price: number,
  finish: Localized,
  spec: Spec,
  overrides: Partial<Coffin> = {},
): Coffin => ({ slug, name, article, price, finish, hasImage: true, ...spec, ...overrides });

const f = (sq: string, sv: string): Localized => ({ sq, sv });

export const coffinFamilies: CoffinFamily[] = [
  {
    id: "enkla",
    name: f("Arkivole të thjeshta", "Enkla kistor"),
    points: {
      sq: [
        "Arkivolet tona më të thjeshta dhe më të volitshme, në pishë masive të patrajtuar.",
        "Druri i cilësisë bazë, me nyje dhe mbushje me tapa druri.",
      ],
      sv: [
        "Våra enklaste och mest prisvärda kistor i obehandlad massiv furu.",
        "Träkvalitet bas som innehåller färgskiftningar och ifyllningar med träplugg.",
      ],
    },
    coffins: [
      c("modell-740", "Modell 740", "A1020", 3590, f("E patrajtuar", "Obehandlad"), {
        ...base,
        widthCm: "57/64",
        linedBottom: false,
        mattress: false,
        handles: "none",
        wood: "basic",
      }),
      c("modell-760", "Modell 760", "A1040", 3890, f("E patrajtuar", "Obehandlad"), {
        ...base,
        linedBottom: false,
        mattress: false,
        wood: "basic",
      }),
      c("angsro", "Ängsro", "A1140", 4060, f("E patrajtuar, me tekstil", "Obehandlad, med textilier"), {
        ...base,
        linedBottom: false,
        wood: "basic",
      }),
    ],
  },
  {
    id: "videdal",
    name: f("Videdal", "Videdal"),
    points: {
      sq: ["Arkivol i thjeshtë kafe me fund të veshur.", "Druri i cilësisë bazë, me mbushje me tapa druri."],
      sv: ["En enkel brun kista med klädd botten.", "Träkvalitet bas som innehåller ifyllningar med träplugg."],
    },
    coffins: [c("videdal-brun", "Videdal brun", "A2050", 4700, f("Kafe", "Brun bets"), { ...base, wood: "basic" })],
  },
  {
    id: "sandholm",
    name: f("Sandholm", "Sandholm"),
    points: {
      sq: [
        "Pishë masive me profilime, në tri ngjyra.",
        "Druri i cilësisë standarde me pak nyje; fundi i veshur me pëlhurë të kapitonuar.",
      ],
      sv: [
        "Profilerad kista i massiv furu i tre olika utföranden.",
        "Träkvalitet standard med ett fåtal kvistar, klädd i bottendelen med quiltat tyg.",
      ],
    },
    coffins: [
      c("sandholm-natur", "Sandholm natur", "A2150", 5050, f("Natyrale", "Obehandlad"), base),
      c("sandholm-antikbrun", "Sandholm antikbrun", "A2450", 5580, f("Kafe antike", "Antikbrun bets"), base),
      c("sandholm-vit-lasyr", "Sandholm vit lasyr", "A2550", 5730, f("Lazur e bardhë", "Vit lasyr"), base),
    ],
  },
  {
    id: "kullamark",
    name: f("Kullamark", "Kullamark"),
    points: {
      sq: [
        "Arkivol i bukur me përshëndetjen e gdhendur «Vila i frid» (Pusho në paqe) në anët e kapakut.",
        "Fundi i veshur me pëlhurë të kapitonuar; në pesë ngjyra të plota në stil rustik.",
      ],
      sv: [
        "En vacker kista med ingraverad avskedshälsning ”Vila i frid” på lockets långsidor.",
        "Klädd i botten med quiltat tyg och finns i fem solidfärger i allmogestil.",
      ],
    },
    coffins: [
      c("kullamark-allmogegra", "Kullamark allmogegrå", "A2651", 6690, f("Gri rustike", "Allmogegrå"), base),
      c("kullamark-kritvit", "Kullamark kritvit", "A3051", 6690, f("E bardhë kretë", "Kritvit"), base),
      c("kullamark-lindblomsgron", "Kullamark lindblomsgrön", "A2751", 7050, f("Jeshile e zbehtë", "Lindblomsgrön"), base),
      c("kullamark-duvbla", "Kullamark duvblå", "A2851", 7050, f("Blu e zbehtë", "Duvblå"), base),
      c("kullamark-puderrosa", "Kullamark puderrosa", "A2951", 7050, f("Rozë pudër", "Puderrosa"), base),
    ],
  },
  {
    id: "alvo",
    name: f("Alvö", "Alvö"),
    points: {
      sq: [
        "Pishë masive me profilime të bukura të frezuara; fundi dhe kapaku të veshur me pëlhurë të kapitonuar.",
        "Vida të fshehura – nuk duken kur kapaku është i montuar.",
      ],
      sv: [
        "Massiv furu med vackra frästa profileringar och med inredd botten och lock i quiltat tyg.",
        "Dold skruvning – skruvarna syns inte när locket är monterat.",
      ],
    },
    coffins: [
      c("alvo-ekbets", "Alvö ekbets", "B2230", 7690, f("Lis i çelët", "Ljus ekbets"), classic),
      c("alvo-hasselbrun", "Alvö hasselbrun", "B2630", 7690, f("Kafe e errët", "Mörk bets"), classic),
      c("alvo-solidvit", "Alvö solidvit", "B2530", 7990, f("E bardhë", "Solidvit"), classic),
    ],
  },
  {
    id: "hovdala",
    name: f("Hovdala", "Hovdala"),
    points: {
      sq: [
        "Arkivol i matur në formë klasike, i lyer; fundi dhe kapaku të veshur me pëlhurë të kapitonuar.",
        "Vida të fshehura – nuk duken kur kapaku është i montuar.",
      ],
      sv: [
        "Sober träkista i klassisk form, målad, med inredd botten och lock i quiltat tyg.",
        "Dold skruvning – skruvarna syns inte när locket är monterat.",
      ],
    },
    coffins: [
      c("hovdala-midnattsbla", "Hovdala midnattsblå", "B2730", 8830, f("Blu e mesnatës", "Målad, midnattsblå"), classic),
      c("hovdala-svart", "Hovdala svart", "B2830", 8830, f("E zezë", "Målad, svart"), classic),
    ],
  },
  {
    id: "hogtorn",
    name: f("Högtorn", "Högtorn"),
    points: {
      sq: [
        "Arkivol ekskluziv në dru masiv me profilime të frezuara dhe kapak të gdhendur.",
        "Doreza metalike dhe pëlhura jonë më e mirë e kapitonuar, e trashë. Vida të fshehura.",
      ],
      sv: [
        "En exklusiv kista i massivt trä med vackra frästa profileringar och ett snidat lock.",
        "Metallhandtag och vårt finaste trådquiltade tyg i tjock kvalitet. Dold skruvning.",
      ],
    },
    coffins: [
      c("hogtorn-ekbets", "Högtorn ekbets", "C3240", 8990, f("Lis i çelët", "Ljus ekbets"), {
        ...classic,
        widthCm: "62/67",
        heightCm: "44/53",
        lengthCm: "201/209",
        handles: "metal",
      }),
      c("hogtorn-valnot", "Högtorn valnöt", "C3243", 8990, f("Arrë", "Valnöt, mörk bets"), {
        ...classic,
        widthCm: "62/67",
        heightCm: "44/53",
        lengthCm: "201/209",
        handles: "metal",
      }),
      c("hogtorn-vitmalad", "Högtorn vitmålad", "C3241", 9190, f("E lyer e bardhë", "Vitmålad"), {
        ...classic,
        widthCm: "62/67",
        heightCm: "44/53",
        lengthCm: "201/209",
        handles: "metal",
      }),
      c("hogtorn-mahogny", "Högtorn mahogny", "C3242", 9730, f("Mahagon, dru pa nyje", "Mahognybets, kvistfritt trä"), {
        ...classic,
        widthCm: "62/67",
        heightCm: "44/53",
        lengthCm: "201/209",
        handles: "metal",
        wood: "premium",
      }),
    ],
  },
  {
    id: "ekenas",
    name: f("Ekenäs", "Ekenäs"),
    points: {
      sq: [
        "Arkivol në lis masiv me profilime të frezuara dhe kapak të gdhendur.",
        "E veshur me pëlhurë të kapitonuar në fund dhe kapak, me lule dekorative me shirit. Vida të fshehura.",
      ],
      sv: [
        "En kista i massiv ek med vackra frästa profileringar och ett snidat lock.",
        "Inredd med quiltat tyg i botten och lock och med en dekorativ blomma med band i locket. Dold skruvning.",
      ],
    },
    coffins: [
      c("ekenas-sidenmatt-lack", "Ekenäs sidenmatt lack", "D3300", 13160, f("Llak mat mëndafshi", "Sidenmatt lack"), {
        ...classic,
        weightKg: 55,
        widthCm: "62/69",
        heightCm: "44/53",
        lengthCm: "201/209",
        wood: "oak",
      }),
      c("ekenas-mork-bets", "Ekenäs mörk bets", "D3310", 13160, f("E errët", "Mörk bets"), {
        ...classic,
        weightKg: 55,
        widthCm: "62/69",
        heightCm: "44/53",
        lengthCm: "201/209",
        wood: "oak",
      }),
    ],
  },
  {
    id: "leonardo",
    name: f("Leonardo", "Leonardo"),
    points: {
      sq: [
        "Me pamjen e frezuar të Darkës së Fundit në anët e arkivolit; kapaku dhe fundi të veshur.",
        "I miratuar vetëm për varrim në tokë.",
      ],
      sv: ["Fräst bild av sista måltiden på kistsidorna; klädd i lock och botten.", "Endast godkänd för jordbegravning."],
    },
    coffins: [
      c("leonardo", "Leonardo", "H9138", 9330, f("E errët", "Mörkbetsad"), {
        ...classic,
        widthCm: "62/64",
        heightCm: "41/47",
        lengthCm: "197/204",
        handles: "metal",
        handleCount: 4,
        hiddenScrews: false,
      }),
    ],
  },
  {
    id: "xl",
    name: f("Modele ekstra të mëdha", "Extra stora modeller"),
    points: {
      sq: [
        "Modelet XBL janë 15 cm më të gjata dhe 10 cm më të gjera se standardi.",
        "Arkivoli XXBL bazohet në Sandholm natur: 215 cm i gjatë, 95 cm i gjerë, me 12 doreza.",
      ],
      sv: [
        "Våra XBL-modeller är 15 cm längre och 10 cm bredare än standard.",
        "XXBL-kistan baseras på Sandholm natur och är 215 cm lång, 95 cm bred och har 12 handtag.",
      ],
    },
    coffins: [
      c("angsro-xbl", "Ängsro XBL", "E1150", 5920, f("E patrajtuar, me tekstil", "Obehandlad, med textilier"), {
        ...base,
        weightKg: 45,
        widthCm: "67/74",
        lengthCm: "212/215",
        mattress: false,
        wood: "basic",
      }),
      c("sandholm-antikbrun-xbl", "Sandholm antikbrun XBL", "E2480", 7050, f("Kafe antike", "Antikbrun bets"), {
        ...base,
        weightKg: 45,
        widthCm: "67/74",
        lengthCm: "212/215",
      }),
      c("sandholm-vit-lasyr-xbl", "Sandholm vit lasyr XBL", "E2580", 7180, f("Lazur e bardhë", "Vit lasyr"), {
        ...base,
        weightKg: 45,
        widthCm: "67/74",
        lengthCm: "212/215",
      }),
      c("sandholm-natur-xxbl", "Sandholm natur XXBL", "Q3100", 14960, f("Natyrale", "Obehandlad"), {
        ...base,
        weightKg: 60,
        widthCm: "90/95",
        heightCm: "53/60",
        lengthCm: "212/215",
        handleCount: 12,
      }),
    ],
  },
  {
    id: "barn",
    name: f("Arkivole për fëmijë", "Barnkistor"),
    points: {
      sq: [
        "Ellinge është arkivoli ynë për fëmijë, në katër madhësi nga 45 cm deri në 160 cm.",
        "Me fund të veshur, e lyer në të bardhë të plotë.",
      ],
      sv: [
        "Ellinge är vår barnkista och finns i fyra storlekar från 45 cm till 160 cm.",
        "Kistan är klädd i botten och är målad i solidvit färg.",
      ],
    },
    coffins: [
      c("ellinge-45", "Ellinge 45 cm", "R6335", 3150, f("E bardhë", "Solidvit"), {
        ...base,
        weightKg: 4,
        widthCm: "27/23",
        heightCm: "25/20",
        lengthCm: "45/39",
        handles: "none",
      }),
      c("ellinge-68", "Ellinge 68 cm", "L5535", 3410, f("E bardhë", "Solidvit"), {
        ...base,
        weightKg: 10,
        widthCm: "34/29",
        heightCm: "29/22",
        lengthCm: "68/60",
        handles: "none",
      }),
      c("ellinge-95", "Ellinge 95 cm", "M5635", 3920, f("E bardhë", "Solidvit"), {
        ...base,
        weightKg: 14,
        widthCm: "43/38",
        heightCm: "33/26",
        lengthCm: "95/87",
        handleCount: 4,
      }),
      c("ellinge-160", "Ellinge 160 cm", "S6435", 5190, f("E bardhë", "Solidvit"), {
        ...base,
        weightKg: 30,
        widthCm: "57/54",
        heightCm: "35/28",
        lengthCm: "160/155",
        handleCount: 4,
      }),
    ],
  },
];

/** Hot-galvanised insert coffin required for air transport abroad. */
export const zincCoffin = {
  article: "J1300",
  price: 3495,
} as const;

export const coffinCount = coffinFamilies.reduce((n, fam) => n + fam.coffins.length, 0);
export const lowestCoffinPrice = Math.min(...coffinFamilies.flatMap((fam) => fam.coffins.map((x) => x.price)));
