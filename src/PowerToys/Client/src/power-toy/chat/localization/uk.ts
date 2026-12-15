import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Ukrainian strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const plural = new Intl.PluralRules("uk");

const uk: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "Чат",
    powerToyDescription: "Спілкуйтеся з іншими редакторами: з усіма одразу або щодо сторінки, на якій ви перебуваєте, прямо із заголовка адміністративної панелі.",
    thisPage: "Ця сторінка",
    thisPageHint: "Чат про відкритий документ",
    waitingForYou: "Очікує вашого підтвердження",
    settingsActivity: "Активність вмісту",
    settingsActivityDescription: "Додавати рядок у чат документа, коли з ним щось відбувається.",
    settingsActivityEnabled: "Додавати рядки активності",
    settingsActivityEvents: "Події",
    settingsCollapseMinutes: "Об'єднувати повторні збереження (хвилини)",
    settingsCollapseMinutesDescription: "Збереження однією людиною протягом цієї кількості хвилин стають одним рядком.",
    eventSaved: "Збережено",
    eventPublished: "Опубліковано",
    eventUnpublished: "Публікацію скасовано",
    eventMoved: "Переміщено",
    eventCopied: "Скопійовано",
    eventRolledBack: "Відкочено",
    eventTrashed: "Переміщено до корзини",
    eventRestored: "Відновлено з корзини",
    message: "Повідомлення",
    messagePlaceholder: "Ваше повідомлення",
    connecting: "Підключення до чату…",
    send: "Надіслати",
    sendHint: "Enter — надіслати, Shift+Enter — новий рядок, @ — згадати",
    close: "Закрити",
    empty: "Повідомлень поки немає. Розпочніть розмову.",
    sendFailedHeadline: "Повідомлення не надіслано",
    unreadCount: (count: number) => {
      const forms: Record<string, string> = {
        one: "непрочитане повідомлення",
        few: "непрочитані повідомлення",
        many: "непрочитаних повідомлень",
        other: "непрочитаного повідомлення",
      };
      return `${count} ${forms[plural.select(count)]}`;
    },
    mentionedYou: (name: string) => `${name} згадує вас`,
    mentionUnreachableHeadline: "Повідомлено не всіх",
    mentionUnreachable: (names: string) => `${names} не бачать цей документ, тому їх не було повідомлено.`,
    mentionGroup: "Група",
    mentionSuggestions: "Люди та групи для згадки",
    globalChannel: "Усі",
    unknownUser: "Невідомий користувач",
    noMessages: "Повідомлень поки немає",
    newConversation: "Нова розмова",
    new: "Нова",
    back: "Назад",
    people: "Люди",
    userGroups: "Групи користувачів",
    findPeople: "Знайти людей і групи",
    messageGroup: (name: string) => `Написати: ${name}`,
    startConversation: "Розпочати розмову",
    startFailed: "Не вдалося розпочати розмову. Спробуйте ще раз за мить.",
    maxPeople: (count: number) =>
      `Розмова може включати до ${count} ${plural.select(count) === "one" ? "іншої людини" : "інших людей"}.`,
    important: "Важливо",
    importantHeadline: (name: string) => `Важливе повідомлення від ${name}`,
    confirmRead: "Прочитано",
    nothingToConfirm: "Нічого підтверджувати",
    seeConfirmations: "Хто прочитав",
    confirmations: "Підтвердження прочитання",
    confirmedCount: (confirmed: number, total: number) => `${confirmed} з ${total} підтвердили`,
    waitingFor: "Очікуємо на",
    confirmedBy: "Підтвердили",
    remind: "Нагадати іншим",
    reminded: (count: number) => `Нагадано ${count} ${plural.select(count) === "one" ? "людині" : "людям"}`,
    confirmationRequested: (name: string) => `${name} просить вас підтвердити повідомлення`,
    sendOptions: "Інші способи надсилання",
    sendAskConfirm: "Надіслати й попросити всіх підтвердити",
    sendImportant: "Надіслати як важливе (показується до підтвердження)",
    activitySaved: (name: string, count: number) =>
      count > 1 ? `Збережено користувачем ${name} (${count} разів)` : `Збережено користувачем ${name}`,
    activityPublished: (name: string) => `Опубліковано користувачем ${name}`,
    activityUnpublished: (name: string) => `Публікацію скасовано користувачем ${name}`,
    activityMoved: (name: string) => `Переміщено користувачем ${name}`,
    activityCopied: (name: string) => `Скопійовано користувачем ${name}`,
    activityRolledBack: (name: string) => `Відкочено до попередньої версії користувачем ${name}`,
    activityTrashed: (name: string) => `Переміщено до корзини користувачем ${name}`,
    activityRestored: (name: string) => `Відновлено з корзини користувачем ${name}`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `${name}: завдання '${title}' призначено для ${target}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `${name}: завдання '${title}' виконано`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `Позначено як переглянуте користувачем ${name}: ${note}` : `Позначено як переглянуте користувачем ${name}`,
    activityReviewDue: () => "Потребує перегляду",
    directConversation: "Особиста розмова",
    permissionAnnounce: "Надсилати важливі повідомлення",
    permissionAnnounceDescription: "Надсилати повідомлення, які просять підтвердження або утримують екран, доки їх не підтвердять",
    permissionMessageGroups: "Писати групам користувачів",
    permissionMessageGroupsDescription: "Розпочати розмову з усіма в групі користувачів",
    permissionMentionGroups: "Згадувати групи користувачів",
    permissionMentionGroupsDescription: "Згадати цілу групу користувачів у повідомленні, повідомивши всіх її учасників",
    sendFailedMessage: "Сервер чату не прийняв повідомлення. Ваш текст залишився в полі, тож спробуйте ще раз за мить.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "Дозволи чату",
  },
};

export default uk;
