import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Russian strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const ru: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "Задачи",
    assignedToYou: "Назначены вам",
    assignedCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} открытая задача назначена вам`,
        few: `${count} открытые задачи назначены вам`,
        many: `${count} открытых задач назначено вам`,
        other: `${count} открытой задачи назначено вам`,
      };
      return forms[new Intl.PluralRules("ru").select(count)];
    },
    assignedHeadline: (name: string) => `${name} назначил(а) вам задачу`,
    noneAssigned: "Вам ничего не назначено.",
    moreAssigned: (count: number) => `И ещё ${count}`,
    markDone: "Отметить выполненной",
    thisPage: "Эта страница",
    global: "Общие",
    none: "Задач пока нет.",
    add: "Добавить задачу",
    addButton: "Добавить",
    edit: "Изменить задачу",
    title: "Задача",
    assignee: "Исполнитель",
    nobody: "Никто",
    due: "Срок",
    save: "Сохранить",
    cancel: "Отмена",
    delete: "Удалить",
    moveUp: "Переместить вверх",
    moveDown: "Переместить вниз",
    failed: "Не удалось сохранить задачу. Возможно, у вас нет прав на её изменение.",
    permissionManageGlobal: "Управление общими задачами",
    permissionManageGlobalDescription: "Добавление, изменение, упорядочивание и удаление общих задач, не привязанных к странице",
    permissionViewAll: "Просмотр задач всех пользователей",
    permissionViewAllDescription: "Просмотр всех открытых задач и страниц, требующих проверки, а не только своих",
    permissionManageReviews: "Управление правилами проверки",
    permissionManageReviewsDescription: "Настройка правил, задающих содержимому даты проверки",
    settingsReviews: "Проверка содержимого",
    settingsReviewsEnabled: "Использовать проверку содержимого",
    settingsReviewsDescription: "Назначать страницам дату проверки и напоминать последнему редактору, когда срок наступит.",
    settingsReminderGroup: "Напоминать этой группе",
    settingsReminderGroupDescription: "Кому напоминать, если последнего редактора страницы найти не удалось. Если пусто, то администраторам.",
    settingsReminderHours: "Проверять каждые (часы)",
    settingsReminderHoursDescription: "Как часто искать страницы, у которых наступил срок проверки.",
    dueForReview: "Требуют проверки",
    noReviewsDue: "Ваших материалов, требующих проверки, нет.",
    overdue: "Просрочено",
    reviewDueSince: (date: string) => `Требует проверки с ${date}`,
    reviewDueHeadline: "Требуется проверка",
    review: "Проверка",
    reviewBy: (date: string) => `Проверить до ${date}`,
    reviewOverdue: (date: string) => `Проверка просрочена с ${date}`,
    reviewNone: "Даты проверки нет",
    reviewSetManually: "Задана вручную. Заменяет правило типа документа до следующей проверки.",
    reviewRuleFromReview: (months: number) => {
      const unit: Record<string, string> = { one: "месяц", few: "месяца", many: "месяцев", other: "месяца" };
      return `Раз в ${months} ${unit[new Intl.PluralRules("ru").select(months)]} с последней проверки`;
    },
    reviewRuleFromPublish: (months: number) => {
      const unit: Record<string, string> = { one: "месяц", few: "месяца", many: "месяцев", other: "месяца" };
      return `Раз в ${months} ${unit[new Intl.PluralRules("ru").select(months)]} с последней публикации`;
    },
    reviewDate: "Дата проверки",
    reviewSetDate: "Задать дату",
    reviewUseRule: "Использовать правило",
    reviewNote: "Примечание (необязательно)",
    markReviewed: "Отметить как проверенное",
    reviewHistory: "Прошлые проверки",
    reviewFailed: "Не удалось сохранить проверку. Возможно, у вас нет прав на изменение этой страницы.",
    reviewUnavailable: "Сохраните страницу, чтобы назначить ей дату проверки.",
    reviewRules: "Правила проверки",
    noRules: "Правил пока нет. Добавьте правило, чтобы задать дату проверки всем страницам определённого типа документа.",
    addRule: "Добавить правило",
    editRule: "Изменить",
    ruleContentType: "Тип документа",
    ruleInterval: "Проверять каждые (месяцы)",
    ruleEvery: "Проверка",
    ruleCountFrom: "Отсчитывать от",
    ruleFromReview: "Последней проверки",
    ruleFromPublish: "Последней публикации",
    ruleHint: "Существующие страницы этого типа получают полный интервал с сегодняшнего дня, поэтому ничего не просрочено сразу. Даты, заданные вручную, сохраняются.",
    ruleSaved: "Правило сохранено",
    ruleFailed: "Не удалось сохранить правило. Проверьте тип документа и число месяцев (от 1 до 120).",
    ruleExists: "Для этого типа документа правило уже есть. Измените его.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "Разрешения для задач",
  },
};

export default ru;
