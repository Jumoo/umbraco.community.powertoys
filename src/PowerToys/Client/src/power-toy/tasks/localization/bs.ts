import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Bosnian strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const bs: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "Zadaci",
    assignedToYou: "Dodijeljeno vama",
    assignedCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} otvoren zadatak dodijeljen vama`,
        few: `${count} otvorena zadatka dodijeljena vama`,
        other: `${count} otvorenih zadataka dodijeljenih vama`,
      };
      return forms[new Intl.PluralRules("bs").select(count)] ?? forms.other;
    },
    assignedHeadline: (name: string) => `${name} vam je dodijelio/la zadatak`,
    noneAssigned: "Ništa nije dodijeljeno vama.",
    moreAssigned: (count: number) => `I još ${count}`,
    markDone: "Označi kao završeno",
    thisPage: "Ova stranica",
    global: "Globalno",
    none: "Još nema zadataka.",
    add: "Dodaj zadatak",
    addButton: "Dodaj",
    edit: "Uredi zadatak",
    title: "Zadatak",
    assignee: "Dodijeljeno",
    nobody: "Niko",
    due: "Rok",
    save: "Spremi",
    cancel: "Otkaži",
    delete: "Obriši",
    moveUp: "Pomakni gore",
    moveDown: "Pomakni dolje",
    failed: "Zadatak nije mogao biti spremljen. Možda nemate dozvolu da ga mijenjate.",
    permissionManageGlobal: "Upravljanje globalnim zadacima",
    permissionManageGlobalDescription: "Dodavanje, mijenjanje, preuređivanje i brisanje globalnih zadataka, onih koji nisu na stranici",
    permissionViewAll: "Pregled zadataka svih",
    permissionViewAllDescription: "Pregled svakog otvorenog zadatka i stranice koju treba pregledati, ne samo vaših",
    permissionManageReviews: "Upravljanje pravilima pregleda",
    permissionManageReviewsDescription: "Postavljanje pravila koja sadržaju daju datume pregleda",
    settingsReviews: "Pregledi sadržaja",
    settingsReviewsEnabled: "Koristi preglede sadržaja",
    settingsReviewsDescription: "Dajte stranicama datum do kojeg se pregledaju i podsjetite njihovog posljednjeg urednika kada rok istekne.",
    settingsReminderGroup: "Podsjeti ovu grupu",
    settingsReminderGroupDescription: "Koga podsjetiti kada se posljednji urednik stranice ne može pronaći. Administratori ako je prazno.",
    settingsReminderHours: "Provjeri svakih (sati)",
    settingsReminderHoursDescription: "Koliko često tražiti stranice kojima je istekao rok.",
    dueForReview: "Treba pregledati",
    noReviewsDue: "Ništa vaše ne treba pregledati.",
    overdue: "Kasni",
    reviewDueSince: (date: string) => `Rok istekao ${date}`,
    reviewDueHeadline: "Treba pregledati",
    review: "Pregled",
    reviewBy: (date: string) => `Pregledati do ${date}`,
    reviewOverdue: (date: string) => `Pregled kasni od ${date}`,
    reviewNone: "Nema datuma pregleda",
    reviewSetManually: "Postavljeno ručno. Zamjenjuje pravilo tipa sadržaja do sljedećeg pregleda.",
    reviewRuleFromReview: (months: number) => {
      const forms: Record<string, string> = {
        one: months === 1 ? "Svaki mjesec od posljednjeg pregleda" : `Svakih ${months} mjesec od posljednjeg pregleda`,
        few: `Svakih ${months} mjeseca od posljednjeg pregleda`,
        other: `Svakih ${months} mjeseci od posljednjeg pregleda`,
      };
      return forms[new Intl.PluralRules("bs").select(months)] ?? forms.other;
    },
    reviewRuleFromPublish: (months: number) => {
      const forms: Record<string, string> = {
        one: months === 1 ? "Svaki mjesec od posljednje objave" : `Svakih ${months} mjesec od posljednje objave`,
        few: `Svakih ${months} mjeseca od posljednje objave`,
        other: `Svakih ${months} mjeseci od posljednje objave`,
      };
      return forms[new Intl.PluralRules("bs").select(months)] ?? forms.other;
    },
    reviewDate: "Datum pregleda",
    reviewSetDate: "Postavi datum",
    reviewUseRule: "Koristi pravilo",
    reviewNote: "Napomena (opcionalno)",
    markReviewed: "Označi kao pregledano",
    reviewHistory: "Prošli pregledi",
    reviewFailed: "Pregled nije mogao biti spremljen. Možda nemate dozvolu da mijenjate ovu stranicu.",
    reviewUnavailable: "Spremite ovu stranicu da joj date datum pregleda.",
    reviewRules: "Pravila pregleda",
    noRules: "Još nema pravila. Dodajte jedno da svaka stranica nekog tipa sadržaja dobije datum pregleda.",
    addRule: "Dodaj pravilo",
    editRule: "Uredi",
    ruleContentType: "Tip sadržaja",
    ruleInterval: "Pregledaj svakih (mjeseci)",
    ruleEvery: "Pregled",
    ruleCountFrom: "Računaj od",
    ruleFromReview: "Posljednjeg pregleda",
    ruleFromPublish: "Posljednje objave",
    ruleHint: "Postojeće stranice ovog tipa dobijaju cijeli interval od danas, pa ništa ne kasni odmah. Datumi postavljeni ručno ostaju.",
    ruleSaved: "Pravilo spremljeno",
    ruleFailed: "Pravilo nije moglo biti spremljeno. Provjerite tip sadržaja i broj mjeseci (od 1 do 120).",
    ruleExists: "Ovaj tip sadržaja već ima pravilo. Umjesto toga uredite to pravilo.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "Dozvole za zadatke",
  },
};

export default bs;
