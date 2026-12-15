import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Russian strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const ru: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "Чат",
    powerToyDescription: "Общайтесь с другими редакторами: со всеми сразу или о странице, на которой вы находитесь, прямо из заголовка backoffice.",
    thisPage: "Эта страница",
    thisPageHint: "Чат об открытом документе",
    waitingForYou: "Ожидает вашего подтверждения",
    settingsActivity: "Действия с содержимым",
    settingsActivityDescription: "Добавлять запись в чат документа, когда с ним что-то происходит.",
    settingsActivityEnabled: "Добавлять записи о действиях",
    settingsActivityEvents: "События",
    settingsCollapseMinutes: "Объединять повторные сохранения (минуты)",
    settingsCollapseMinutesDescription: "Сохранения одним и тем же пользователем в пределах этого числа минут объединяются в одну запись.",
    eventSaved: "Сохранено",
    eventPublished: "Опубликовано",
    eventUnpublished: "Распубликовано",
    eventMoved: "Перемещено",
    eventCopied: "Скопировано",
    eventRolledBack: "Выполнен откат",
    eventTrashed: "Перемещено в корзину",
    eventRestored: "Восстановлено из корзины",
    message: "Сообщение",
    messagePlaceholder: "Ваше сообщение",
    connecting: "Подключение к чату…",
    send: "Отправить",
    sendHint: "Enter — отправить, Shift+Enter — новая строка, @ — упомянуть",
    close: "Закрыть",
    empty: "Сообщений пока нет. Начните разговор.",
    sendFailedHeadline: "Сообщение не отправлено",
    unreadCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} непрочитанное сообщение`,
        few: `${count} непрочитанных сообщения`,
        many: `${count} непрочитанных сообщений`,
        other: `${count} непрочитанного сообщения`,
      };
      return forms[new Intl.PluralRules("ru").select(count)];
    },
    mentionedYou: (name: string) => `${name} упомянул(а) вас`,
    mentionUnreachableHeadline: "Уведомлены не все",
    mentionUnreachable: (names: string) => `${names} не видят этот документ, поэтому не были уведомлены.`,
    mentionGroup: "Группа",
    mentionSuggestions: "Пользователи и группы для упоминания",
    globalChannel: "Все",
    unknownUser: "Неизвестный пользователь",
    noMessages: "Сообщений пока нет",
    newConversation: "Новый разговор",
    new: "Новый",
    back: "Назад",
    people: "Пользователи",
    userGroups: "Группы пользователей",
    findPeople: "Найти пользователей и группы",
    messageGroup: (name: string) => `Сообщение для ${name}`,
    startConversation: "Начать разговор",
    startFailed: "Не удалось начать разговор. Повторите попытку чуть позже.",
    maxPeople: (count: number) => `Максимальное число других участников разговора: ${count}.`,
    important: "Важное",
    importantHeadline: (name: string) => `Важное сообщение от ${name}`,
    confirmRead: "Подтверждаю прочтение",
    nothingToConfirm: "Вам нечего подтверждать",
    seeConfirmations: "Кто прочитал",
    confirmations: "Подтверждения прочтения",
    confirmedCount: (confirmed: number, total: number) => `Подтвердили: ${confirmed} из ${total}`,
    waitingFor: "Ожидается подтверждение от",
    confirmedBy: "Подтвердили",
    remind: "Напомнить остальным",
    reminded: (count: number) => (count === 1 ? "Напоминание отправлено 1 человеку" : `Напоминание отправлено: ${count}`),
    confirmationRequested: (name: string) => `${name} просит вас подтвердить сообщение`,
    sendOptions: "Другие способы отправки",
    sendAskConfirm: "Отправить и попросить всех подтвердить",
    sendImportant: "Отправить как важное (отображается до подтверждения)",
    activitySaved: (name: string, count: number) => {
      const times: Record<string, string> = { one: "раз", few: "раза", many: "раз", other: "раза" };
      return count > 1
        ? `${name} сохранил(а) это ${count} ${times[new Intl.PluralRules("ru").select(count)]}`
        : `${name} сохранил(а) это`;
    },
    activityPublished: (name: string) => `${name} опубликовал(а) это`,
    activityUnpublished: (name: string) => `${name} снял(а) это с публикации`,
    activityMoved: (name: string) => `${name} переместил(а) это`,
    activityCopied: (name: string) => `${name} скопировал(а) это`,
    activityRolledBack: (name: string) => `${name} откатил(а) это к предыдущей версии`,
    activityTrashed: (name: string) => `${name} переместил(а) это в корзину`,
    activityRestored: (name: string) => `${name} восстановил(а) это из корзины`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `${name} назначил(а) задачу «${title}»: ${target}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `${name} выполнил(а) задачу «${title}»`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `${name} отметил(а) это как проверенное: ${note}` : `${name} отметил(а) это как проверенное`,
    activityReviewDue: () => "Требуется проверка",
    directConversation: "Личный разговор",
    permissionAnnounce: "Отправка важных сообщений",
    permissionAnnounceDescription: "Отправка сообщений, которые требуют подтверждения или блокируют экран до подтверждения",
    permissionMessageGroups: "Сообщения группам пользователей",
    permissionMessageGroupsDescription: "Начало разговора со всеми участниками группы пользователей",
    permissionMentionGroups: "Упоминание групп пользователей",
    permissionMentionGroupsDescription: "Упоминание целой группы пользователей в сообщении с уведомлением всех её участников",
    sendFailedMessage: "Сервер чата не принял сообщение. Ваш текст остался в поле, поэтому повторите попытку чуть позже.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "Разрешения чата",
  },
};

export default ru;
