import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Polish strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const pl: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "Zadania",
    assignedToYou: "Przypisane do Ciebie",
    assignedCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} otwarte zadanie przypisane do Ciebie`,
        few: `${count} otwarte zadania przypisane do Ciebie`,
        many: `${count} otwartych zadań przypisanych do Ciebie`,
        other: `${count} otwartego zadania przypisanego do Ciebie`,
      };
      return forms[new Intl.PluralRules("pl").select(count)];
    },
    assignedHeadline: (name: string) => `${name} przypisał(a) Ci zadanie`,
    noneAssigned: "Nic nie jest do Ciebie przypisane.",
    moreAssigned: (count: number) => `I jeszcze ${count}`,
    markDone: "Oznacz jako wykonane",
    thisPage: "Ta strona",
    global: "Globalne",
    none: "Brak zadań.",
    add: "Dodaj zadanie",
    addButton: "Dodaj",
    edit: "Edytuj zadanie",
    title: "Zadanie",
    assignee: "Przypisano do",
    nobody: "Nikt",
    due: "Termin",
    save: "Zapisz",
    cancel: "Anuluj",
    delete: "Usuń",
    moveUp: "Przenieś w górę",
    moveDown: "Przenieś w dół",
    failed: "Nie udało się zapisać zadania. Możesz nie mieć uprawnień do jego zmiany.",
    permissionManageGlobal: "Zarządzanie zadaniami globalnymi",
    permissionManageGlobalDescription: "Dodawanie, zmienianie, zmiana kolejności i usuwanie zadań globalnych, czyli tych niepowiązanych ze stroną",
    permissionViewAll: "Wyświetlanie zadań wszystkich",
    permissionViewAllDescription: "Wyświetlanie wszystkich otwartych zadań i stron wymagających przeglądu, nie tylko własnych",
    permissionManageReviews: "Zarządzanie regułami przeglądu",
    permissionManageReviewsDescription: "Ustawianie reguł, które nadają treści daty przeglądu",
    settingsReviews: "Przeglądy treści",
    settingsReviewsEnabled: "Używaj przeglądów treści",
    settingsReviewsDescription: "Nadawaj stronom datę przeglądu i przypominaj ich ostatniemu edytorowi, gdy termin nadejdzie.",
    settingsReminderGroup: "Przypominaj tej grupie",
    settingsReminderGroupDescription: "Komu przypominać, gdy nie można ustalić ostatniego edytora strony. Gdy puste: administratorom.",
    settingsReminderHours: "Sprawdzaj co (godziny)",
    settingsReminderHoursDescription: "Jak często szukać stron, dla których nadszedł termin przeglądu.",
    dueForReview: "Wymaga przeglądu",
    noReviewsDue: "Nic Twojego nie wymaga przeglądu.",
    overdue: "Zaległe",
    reviewDueSince: (date: string) => `Wymaga przeglądu od ${date}`,
    reviewDueHeadline: "Wymaga przeglądu",
    review: "Przegląd",
    reviewBy: (date: string) => `Przegląd do ${date}`,
    reviewOverdue: (date: string) => `Przegląd zaległy od ${date}`,
    reviewNone: "Brak daty przeglądu",
    reviewSetManually: "Ustawiono ręcznie. Zastępuje regułę typu dokumentu do następnego przeglądu.",
    reviewRuleFromReview: (months: number) => {
      const unit: Record<string, string> = { one: "miesiąc", few: "miesiące", many: "miesięcy", other: "miesiąca" };
      return `Co ${months} ${unit[new Intl.PluralRules("pl").select(months)]} od ostatniego przeglądu`;
    },
    reviewRuleFromPublish: (months: number) => {
      const unit: Record<string, string> = { one: "miesiąc", few: "miesiące", many: "miesięcy", other: "miesiąca" };
      return `Co ${months} ${unit[new Intl.PluralRules("pl").select(months)]} od ostatniej publikacji`;
    },
    reviewDate: "Data przeglądu",
    reviewSetDate: "Ustaw datę",
    reviewUseRule: "Użyj reguły",
    reviewNote: "Notatka (opcjonalnie)",
    markReviewed: "Oznacz jako przejrzane",
    reviewHistory: "Poprzednie przeglądy",
    reviewFailed: "Nie udało się zapisać przeglądu. Możesz nie mieć uprawnień do zmiany tej strony.",
    reviewUnavailable: "Zapisz tę stronę, aby nadać jej datę przeglądu.",
    reviewRules: "Reguły przeglądu",
    noRules: "Brak reguł. Dodaj jedną, aby nadać każdej stronie danego typu dokumentu datę przeglądu.",
    addRule: "Dodaj regułę",
    editRule: "Edytuj",
    ruleContentType: "Typ dokumentu",
    ruleInterval: "Przeglądaj co (miesiące)",
    ruleEvery: "Przegląd",
    ruleCountFrom: "Licz od",
    ruleFromReview: "Ostatniego przeglądu",
    ruleFromPublish: "Ostatniej publikacji",
    ruleHint: "Istniejące strony tego typu otrzymują pełny interwał od dziś, więc nic nie jest od razu zaległe. Daty ustawione ręcznie są zachowywane.",
    ruleSaved: "Zapisano regułę",
    ruleFailed: "Nie udało się zapisać reguły. Sprawdź typ dokumentu i liczbę miesięcy (od 1 do 120).",
    ruleExists: "Ten typ dokumentu ma już regułę. Zamiast tego edytuj istniejącą.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "Uprawnienia zadań",
  },
};

export default pl;
