import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Ukrainian strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const plural = new Intl.PluralRules("uk");

const monthForms: Record<string, string> = {
  one: "місяць",
  few: "місяці",
  many: "місяців",
  other: "місяця",
};

const uk: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "Завдання",
    assignedToYou: "Призначені вам",
    assignedCount: (count: number) => {
      const forms: Record<string, string> = {
        one: "відкрите завдання, призначене вам",
        few: "відкриті завдання, призначені вам",
        many: "відкритих завдань, призначених вам",
        other: "відкритого завдання, призначеного вам",
      };
      return `${count} ${forms[plural.select(count)]}`;
    },
    assignedHeadline: (name: string) => `${name} призначає вам завдання`,
    noneAssigned: "Вам нічого не призначено.",
    moreAssigned: (count: number) => `І ще ${count}`,
    markDone: "Позначити виконаним",
    thisPage: "Ця сторінка",
    global: "Загальні",
    none: "Завдань поки немає.",
    add: "Додати завдання",
    addButton: "Додати",
    edit: "Змінити завдання",
    title: "Завдання",
    assignee: "Призначено",
    nobody: "Ніхто",
    due: "Термін",
    save: "Зберегти",
    cancel: "Відміна",
    delete: "Видалити",
    moveUp: "Перемістити вгору",
    moveDown: "Перемістити вниз",
    failed: "Не вдалося зберегти завдання. Можливо, у вас немає дозволу змінювати його.",
    permissionManageGlobal: "Керувати загальними завданнями",
    permissionManageGlobalDescription: "Додавати, змінювати, впорядковувати й видаляти загальні завдання, які не пов'язані зі сторінкою",
    permissionViewAll: "Бачити завдання всіх",
    permissionViewAllDescription: "Бачити всі відкриті завдання та сторінки, які потрібно переглянути, а не лише свої",
    permissionManageReviews: "Керувати правилами перегляду",
    permissionManageReviewsDescription: "Задавати правила, що визначають дати перегляду вмісту",
    settingsReviews: "Перегляд вмісту",
    settingsReviewsEnabled: "Використовувати перегляд вмісту",
    settingsReviewsDescription: "Призначати сторінкам дату перегляду та нагадувати їхньому останньому редактору, коли настає термін.",
    settingsReminderGroup: "Нагадувати цій групі",
    settingsReminderGroupDescription: "Кому нагадувати, якщо не вдається знайти останнього редактора сторінки. Якщо порожньо — адміністраторам.",
    settingsReminderHours: "Перевіряти кожні (годин)",
    settingsReminderHoursDescription: "Як часто шукати сторінки, термін перегляду яких настав.",
    dueForReview: "Потребує перегляду",
    noReviewsDue: "Нічого з вашого не потребує перегляду.",
    overdue: "Прострочено",
    reviewDueSince: (date: string) => `Термін настав ${date}`,
    reviewDueHeadline: "Потребує перегляду",
    review: "Перегляд",
    reviewBy: (date: string) => `Переглянути до ${date}`,
    reviewOverdue: (date: string) => `Перегляд прострочено з ${date}`,
    reviewNone: "Дати перегляду немає",
    reviewSetManually: "Задано вручну. Замінює правило типу вмісту до наступного перегляду.",
    reviewRuleFromReview: (months: number) => `Раз на ${months} ${monthForms[plural.select(months)]} після останнього перегляду`,
    reviewRuleFromPublish: (months: number) => `Раз на ${months} ${monthForms[plural.select(months)]} після останньої публікації`,
    reviewDate: "Дата перегляду",
    reviewSetDate: "Задати дату",
    reviewUseRule: "Використати правило",
    reviewNote: "Примітка (необов'язково)",
    markReviewed: "Позначити переглянутим",
    reviewHistory: "Попередні перегляди",
    reviewFailed: "Не вдалося зберегти перегляд. Можливо, у вас немає дозволу змінювати цю сторінку.",
    reviewUnavailable: "Збережіть цю сторінку, щоб призначити їй дату перегляду.",
    reviewRules: "Правила перегляду",
    noRules: "Правил поки немає. Додайте правило, щоб призначити дату перегляду кожній сторінці певного типу вмісту.",
    addRule: "Додати правило",
    editRule: "Змінити",
    ruleContentType: "Тип вмісту",
    ruleInterval: "Переглядати кожні (місяців)",
    ruleEvery: "Перегляд",
    ruleCountFrom: "Рахувати від",
    ruleFromReview: "Останнього перегляду",
    ruleFromPublish: "Останньої публікації",
    ruleHint: "Наявні сторінки цього типу отримують повний інтервал від сьогодні, тому нічого не буде простроченим одразу. Дати, задані вручну, зберігаються.",
    ruleSaved: "Правило збережено",
    ruleFailed: "Не вдалося зберегти правило. Перевірте тип вмісту та кількість місяців (від 1 до 120).",
    ruleExists: "Для цього типу вмісту вже є правило. Змініть його.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "Дозволи завдань",
  },
};

export default uk;
