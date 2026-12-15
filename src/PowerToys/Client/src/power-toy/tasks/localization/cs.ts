import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Czech strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const cs: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "Úkoly",
    assignedToYou: "Přiřazeno vám",
    assignedCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} otevřený úkol přiřazený vám`,
        few: `${count} otevřené úkoly přiřazené vám`,
        many: `${count} otevřeného úkolu přiřazeného vám`,
        other: `${count} otevřených úkolů přiřazených vám`,
      };
      return forms[new Intl.PluralRules("cs").select(count)] ?? forms.other;
    },
    assignedHeadline: (name: string) => `${name} vám přiřadil(a) úkol`,
    noneAssigned: "Nic vám není přiřazeno.",
    moreAssigned: (count: number) => `A ještě ${count}`,
    markDone: "Označit jako hotové",
    thisPage: "Tato stránka",
    global: "Globální",
    none: "Zatím žádné úkoly.",
    add: "Přidat úkol",
    addButton: "Přidat",
    edit: "Upravit úkol",
    title: "Úkol",
    assignee: "Přiřazeno",
    nobody: "Nikdo",
    due: "Termín",
    save: "Uložit",
    cancel: "Zrušit",
    delete: "Odstranit",
    moveUp: "Posunout nahoru",
    moveDown: "Posunout dolů",
    failed: "Úkol se nepodařilo uložit. Možná nemáte oprávnění ho měnit.",
    permissionManageGlobal: "Spravovat globální úkoly",
    permissionManageGlobalDescription: "Přidávat, měnit, přeřazovat a odstraňovat globální úkoly, tedy ty, které nejsou na stránce",
    permissionViewAll: "Zobrazit úkoly všech",
    permissionViewAllDescription: "Zobrazit všechny otevřené úkoly a stránky ke kontrole, nejen ty vaše",
    permissionManageReviews: "Spravovat pravidla kontroly",
    permissionManageReviewsDescription: "Nastavit pravidla, která obsahu určují data kontroly",
    settingsReviews: "Kontroly obsahu",
    settingsReviewsEnabled: "Používat kontroly obsahu",
    settingsReviewsDescription: "Určete stránkám datum, do kdy mají být zkontrolovány, a po jeho uplynutí připomeňte jejich poslednímu editorovi.",
    settingsReminderGroup: "Připomínat této skupině",
    settingsReminderGroupDescription: "Komu připomenout, když nelze najít posledního editora stránky. Pokud je prázdné, administrátorům.",
    settingsReminderHours: "Kontrolovat každých (hodin)",
    settingsReminderHoursDescription: "Jak často hledat stránky, kterým vypršel termín.",
    dueForReview: "Ke kontrole",
    noReviewsDue: "Nic vašeho není ke kontrole.",
    overdue: "Po termínu",
    reviewDueSince: (date: string) => `Ke kontrole od ${date}`,
    reviewDueHeadline: "Ke kontrole",
    review: "Kontrola",
    reviewBy: (date: string) => `Zkontrolovat do ${date}`,
    reviewOverdue: (date: string) => `Kontrola po termínu od ${date}`,
    reviewNone: "Bez data kontroly",
    reviewSetManually: "Nastaveno ručně. Nahrazuje pravidlo typu obsahu do další kontroly.",
    reviewRuleFromReview: (months: number) => {
      const forms: Record<string, string> = {
        one: "Každý měsíc od poslední kontroly",
        few: `Každé ${months} měsíce od poslední kontroly`,
        many: `Každého ${months} měsíce od poslední kontroly`,
        other: `Každých ${months} měsíců od poslední kontroly`,
      };
      return forms[new Intl.PluralRules("cs").select(months)] ?? forms.other;
    },
    reviewRuleFromPublish: (months: number) => {
      const forms: Record<string, string> = {
        one: "Každý měsíc od posledního publikování",
        few: `Každé ${months} měsíce od posledního publikování`,
        many: `Každého ${months} měsíce od posledního publikování`,
        other: `Každých ${months} měsíců od posledního publikování`,
      };
      return forms[new Intl.PluralRules("cs").select(months)] ?? forms.other;
    },
    reviewDate: "Datum kontroly",
    reviewSetDate: "Nastavit datum",
    reviewUseRule: "Použít pravidlo",
    reviewNote: "Poznámka (nepovinné)",
    markReviewed: "Označit jako zkontrolované",
    reviewHistory: "Předchozí kontroly",
    reviewFailed: "Kontrolu se nepodařilo uložit. Možná nemáte oprávnění měnit tuto stránku.",
    reviewUnavailable: "Uložte tuto stránku, abyste jí mohli určit datum kontroly.",
    reviewRules: "Pravidla kontroly",
    noRules: "Zatím žádná pravidla. Přidejte jedno, aby každá stránka daného typu obsahu měla datum kontroly.",
    addRule: "Přidat pravidlo",
    editRule: "Upravit",
    ruleContentType: "Typ obsahu",
    ruleInterval: "Kontrolovat každých (měsíců)",
    ruleEvery: "Kontrola",
    ruleCountFrom: "Počítat od",
    ruleFromReview: "Poslední kontroly",
    ruleFromPublish: "Posledního publikování",
    ruleHint: "Stávající stránky tohoto typu dostanou celý interval od dneška, takže nic není hned po termínu. Ručně nastavená data zůstanou zachována.",
    ruleSaved: "Pravidlo uloženo",
    ruleFailed: "Pravidlo se nepodařilo uložit. Zkontrolujte typ obsahu a počet měsíců (1 až 120).",
    ruleExists: "Tento typ obsahu už pravidlo má. Upravte raději to.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "Oprávnění úkolů",
  },
};

export default cs;
