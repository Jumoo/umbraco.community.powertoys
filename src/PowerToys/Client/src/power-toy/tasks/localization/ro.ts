import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Romanian strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const ro: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "Sarcini",
    assignedToYou: "Atribuite dvs.",
    assignedCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} sarcină deschisă atribuită dvs.`,
        few: `${count} sarcini deschise atribuite dvs.`,
        other: `${count} de sarcini deschise atribuite dvs.`,
      };
      return forms[new Intl.PluralRules("ro").select(count)];
    },
    assignedHeadline: (name: string) => `${name} v-a atribuit o sarcină`,
    noneAssigned: "Nimic nu v-a fost atribuit.",
    moreAssigned: (count: number) => `Și încă ${count}`,
    markDone: "Marchează ca finalizată",
    thisPage: "Această pagină",
    global: "Globale",
    none: "Încă nu există sarcini.",
    add: "Adaugă o sarcină",
    addButton: "Adaugă",
    edit: "Editează sarcina",
    title: "Sarcină",
    assignee: "Atribuită către",
    nobody: "Nimeni",
    due: "Termen",
    save: "Salvează",
    cancel: "Anulează",
    delete: "Șterge",
    moveUp: "Mută în sus",
    moveDown: "Mută în jos",
    failed: "Sarcina nu a putut fi salvată. Este posibil să nu aveți permisiunea de a o modifica.",
    permissionManageGlobal: "Gestionarea sarcinilor globale",
    permissionManageGlobalDescription: "Adăugați, modificați, reordonați și ștergeți sarcinile globale, cele care nu sunt pe o pagină",
    permissionViewAll: "Vizualizarea sarcinilor tuturor",
    permissionViewAllDescription: "Vedeți toate sarcinile deschise și paginile cu revizuire scadentă, nu doar pe ale dvs.",
    permissionManageReviews: "Gestionarea regulilor de revizuire",
    permissionManageReviewsDescription: "Stabiliți regulile care dau conținutului date de revizuire",
    settingsReviews: "Revizuirea conținutului",
    settingsReviewsEnabled: "Folosește revizuirea conținutului",
    settingsReviewsDescription: "Dați paginilor o dată până la care să fie revizuite și reamintiți ultimului editor când data sosește.",
    settingsReminderGroup: "Reamintește acestui grup",
    settingsReminderGroupDescription: "Cui să i se reamintească atunci când ultimul editor al unei pagini nu poate fi găsit. Administratorilor, dacă este gol.",
    settingsReminderHours: "Verifică la fiecare (ore)",
    settingsReminderHoursDescription: "Cât de des se caută paginile a căror revizuire este scadentă.",
    dueForReview: "De revizuit",
    noReviewsDue: "Nimic de-al dvs. nu trebuie revizuit.",
    overdue: "Întârziat",
    reviewDueSince: (date: string) => `Scadent din ${date}`,
    reviewDueHeadline: "De revizuit",
    review: "Revizuire",
    reviewBy: (date: string) => `Revizuiți până la ${date}`,
    reviewOverdue: (date: string) => `Revizuire întârziată din ${date}`,
    reviewNone: "Fără dată de revizuire",
    reviewSetManually: "Stabilită manual. Înlocuiește regula tipului de conținut până la următoarea revizuire.",
    reviewRuleFromReview: (months: number) => {
      const unit: Record<string, string> = { one: "lună", few: "luni", other: "de luni" };
      return `La fiecare ${months} ${unit[new Intl.PluralRules("ro").select(months)]} de la ultima revizuire`;
    },
    reviewRuleFromPublish: (months: number) => {
      const unit: Record<string, string> = { one: "lună", few: "luni", other: "de luni" };
      return `La fiecare ${months} ${unit[new Intl.PluralRules("ro").select(months)]} de la ultima publicare`;
    },
    reviewDate: "Data revizuirii",
    reviewSetDate: "Stabilește data",
    reviewUseRule: "Folosește regula",
    reviewNote: "Notă (opțional)",
    markReviewed: "Marchează ca revizuit",
    reviewHistory: "Revizuiri anterioare",
    reviewFailed: "Revizuirea nu a putut fi salvată. Este posibil să nu aveți permisiunea de a modifica această pagină.",
    reviewUnavailable: "Salvați această pagină pentru a-i da o dată de revizuire.",
    reviewRules: "Reguli de revizuire",
    noRules: "Încă nu există reguli. Adăugați una pentru a da fiecărei pagini a unui tip de conținut o dată de revizuire.",
    addRule: "Adaugă regulă",
    editRule: "Editează",
    ruleContentType: "Tip de conținut",
    ruleInterval: "Revizuiește la fiecare (luni)",
    ruleEvery: "Revizuire",
    ruleCountFrom: "Numără de la",
    ruleFromReview: "Ultima revizuire",
    ruleFromPublish: "Ultima publicare",
    ruleHint: "Paginile existente de acest tip primesc intervalul întreg începând de azi, deci nimic nu este întârziat imediat. Datele stabilite manual se păstrează.",
    ruleSaved: "Regulă salvată",
    ruleFailed: "Regula nu a putut fi salvată. Verificați tipul de conținut și numărul de luni (1 până la 120).",
    ruleExists: "Acest tip de conținut are deja o regulă. Editați-o pe aceea.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "Permisiuni pentru sarcini",
  },
};

export default ro;
