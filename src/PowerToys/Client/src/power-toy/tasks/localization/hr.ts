import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Croatian strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const rules = new Intl.PluralRules("hr");
const pluralize = (count: number, forms: { one: string; few: string; other: string }) =>
  forms[rules.select(count) as "one" | "few" | "other"] ?? forms.other;

const hr: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "Zadaci",
    assignedToYou: "Dodijeljeno vama",
    assignedCount: (count: number) =>
      pluralize(count, {
        one: `${count} otvoren zadatak dodijeljen vama`,
        few: `${count} otvorena zadatka dodijeljena vama`,
        other: `${count} otvorenih zadataka dodijeljenih vama`,
      }),
    assignedHeadline: (name: string) => `Dobili ste zadatak od: ${name}`,
    noneAssigned: "Ništa vam nije dodijeljeno.",
    moreAssigned: (count: number) => `I još ${count}`,
    markDone: "Označi kao gotovo",
    thisPage: "Ova stranica",
    global: "Globalno",
    none: "Još nema zadataka.",
    add: "Dodaj zadatak",
    addButton: "Dodaj",
    edit: "Uredi zadatak",
    title: "Zadatak",
    assignee: "Dodijeljeno",
    nobody: "Nitko",
    due: "Rok",
    save: "Spremi",
    cancel: "Odustani",
    delete: "Obriši",
    moveUp: "Pomakni gore",
    moveDown: "Pomakni dolje",
    failed: "Zadatak nije moguće spremiti. Možda nemate dozvolu za njegovu izmjenu.",
    permissionManageGlobal: "Upravljanje globalnim zadacima",
    permissionManageGlobalDescription: "Dodavanje, izmjena, promjena redoslijeda i brisanje globalnih zadataka, onih koji nisu na stranici",
    permissionViewAll: "Pregled zadataka svih korisnika",
    permissionViewAllDescription: "Pregled svih otvorenih zadataka i stranica za pregled, ne samo vlastitih",
    permissionManageReviews: "Upravljanje pravilima pregleda",
    permissionManageReviewsDescription: "Postavljanje pravila koja sadržaju određuju datume pregleda",
    settingsReviews: "Pregledi sadržaja",
    settingsReviewsEnabled: "Koristi preglede sadržaja",
    settingsReviewsDescription: "Dodijelite stranicama datum do kojeg ih treba pregledati i podsjetite posljednjeg urednika stranice kada rok dospije.",
    settingsReminderGroup: "Podsjeti ovu grupu",
    settingsReminderGroupDescription: "Koga podsjetiti kada se posljednji urednik stranice ne može pronaći. Administratori ako je prazno.",
    settingsReminderHours: "Provjeri svakih (sati)",
    settingsReminderHoursDescription: "Koliko često tražiti stranice kojima je rok dospio.",
    dueForReview: "Za pregled",
    noReviewsDue: "Ništa vaše nije za pregled.",
    overdue: "Kasni",
    reviewDueSince: (date: string) => `Za pregled od ${date}`,
    reviewDueHeadline: "Za pregled",
    review: "Pregled",
    reviewBy: (date: string) => `Pregledati do ${date}`,
    reviewOverdue: (date: string) => `Pregled kasni od ${date}`,
    reviewNone: "Nema datuma pregleda",
    reviewSetManually: "Postavljeno ručno. Zamjenjuje pravilo vrste sadržaja do sljedećeg pregleda.",
    reviewRuleFromReview: (months: number) =>
      months === 1
        ? "Svaki mjesec od zadnjeg pregleda"
        : pluralize(months, {
            one: `Svakih ${months} mjesec od zadnjeg pregleda`,
            few: `Svakih ${months} mjeseca od zadnjeg pregleda`,
            other: `Svakih ${months} mjeseci od zadnjeg pregleda`,
          }),
    reviewRuleFromPublish: (months: number) =>
      months === 1
        ? "Svaki mjesec od zadnje objave"
        : pluralize(months, {
            one: `Svakih ${months} mjesec od zadnje objave`,
            few: `Svakih ${months} mjeseca od zadnje objave`,
            other: `Svakih ${months} mjeseci od zadnje objave`,
          }),
    reviewDate: "Datum pregleda",
    reviewSetDate: "Postavi datum",
    reviewUseRule: "Koristi pravilo",
    reviewNote: "Napomena (neobavezno)",
    markReviewed: "Označi kao pregledano",
    reviewHistory: "Prethodni pregledi",
    reviewFailed: "Pregled nije moguće spremiti. Možda nemate dozvolu za izmjenu ove stranice.",
    reviewUnavailable: "Spremite ovu stranicu kako biste joj dodijelili datum pregleda.",
    reviewRules: "Pravila pregleda",
    noRules: "Još nema pravila. Dodajte jedno kako biste svakoj stranici određene vrste sadržaja dodijelili datum pregleda.",
    addRule: "Dodaj pravilo",
    editRule: "Uredi",
    ruleContentType: "Vrsta sadržaja",
    ruleInterval: "Pregledati svakih (mjeseci)",
    ruleEvery: "Pregled",
    ruleCountFrom: "Računaj od",
    ruleFromReview: "Zadnjeg pregleda",
    ruleFromPublish: "Zadnje objave",
    ruleHint: "Postojeće stranice ove vrste dobivaju puni interval od danas, pa ništa ne kasni odmah. Ručno postavljeni datumi se zadržavaju.",
    ruleSaved: "Pravilo spremljeno",
    ruleFailed: "Pravilo nije moguće spremiti. Provjerite vrstu sadržaja i broj mjeseci (od 1 do 120).",
    ruleExists: "Ova vrsta sadržaja već ima pravilo. Umjesto toga uredite postojeće.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "Dozvole za zadatke",
  },
};

export default hr;
