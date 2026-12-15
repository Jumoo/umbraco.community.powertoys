import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Hebrew strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const rules = new Intl.PluralRules("he");
const pluralize = (count: number, forms: { one: string; two: string; other: string }) =>
  forms[rules.select(count) as "one" | "two" | "other"] ?? forms.other;

const he: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "צ'אט",
    powerToyDescription: "שוחחו עם עורכים אחרים, עם כולם בבת אחת או על העמוד שבו אתם נמצאים, מכותרת ה-backoffice.",
    thisPage: "עמוד זה",
    thisPageHint: "שוחחו על המסמך הפתוח",
    waitingForYou: "ממתין לאישור שלך",
    settingsActivity: "פעילות בתוכן",
    settingsActivityDescription: "הוספת שורה בצ'אט של מסמך כשמתרחש בו משהו.",
    settingsActivityEnabled: "הוספת שורות פעילות",
    settingsActivityEvents: "אירועים",
    settingsCollapseMinutes: "איחוד שמירות חוזרות (דקות)",
    settingsCollapseMinutesDescription: "שמירות של אותו אדם בתוך מספר הדקות הזה הופכות לשורה אחת.",
    eventSaved: "נשמר",
    eventPublished: "פורסם",
    eventUnpublished: "הפרסום בוטל",
    eventMoved: "הועבר",
    eventCopied: "הועתק",
    eventRolledBack: "הוחזר לגרסה קודמת",
    eventTrashed: "הועבר לסל המיחזור",
    eventRestored: "שוחזר מסל המיחזור",
    message: "הודעה",
    messagePlaceholder: "ההודעה שלך",
    connecting: "מתחבר לצ'אט…",
    send: "שלח",
    sendHint: "Enter לשליחה, Shift+Enter לשורה חדשה, @ להזכרה",
    close: "סגור",
    empty: "אין הודעות עדיין. התחילו את השיחה.",
    sendFailedHeadline: "ההודעה לא נשלחה",
    unreadCount: (count: number) =>
      pluralize(count, {
        one: "הודעה אחת שלא נקראה",
        two: "שתי הודעות שלא נקראו",
        other: `${count} הודעות שלא נקראו`,
      }),
    mentionedYou: (name: string) => `הוזכרת על ידי ${name}`,
    mentionUnreachableHeadline: "לא כולם קיבלו התראה",
    mentionUnreachable: (names: string) => `${names} לא יכולים לראות את המסמך הזה ולכן לא קיבלו התראה.`,
    mentionGroup: "קבוצה",
    mentionSuggestions: "אנשים וקבוצות להזכרה",
    globalChannel: "כולם",
    unknownUser: "משתמש לא ידוע",
    noMessages: "אין הודעות עדיין",
    newConversation: "שיחה חדשה",
    new: "חדש",
    back: "חזרה",
    people: "אנשים",
    userGroups: "קבוצות משתמשים",
    findPeople: "חיפוש אנשים וקבוצות",
    messageGroup: (name: string) => `הודעה אל ${name}`,
    startConversation: "התחל שיחה",
    startFailed: "לא ניתן היה להתחיל את השיחה. נסו שוב בעוד רגע.",
    maxPeople: (count: number) => `שיחה יכולה לכלול עד ${count} אנשים נוספים.`,
    important: "חשוב",
    importantHeadline: (name: string) => `הודעה חשובה מאת ${name}`,
    confirmRead: "קראתי את זה",
    nothingToConfirm: "אין מה לאשר",
    seeConfirmations: "מי קרא את זה",
    confirmations: "אישורי קריאה",
    confirmedCount: (confirmed: number, total: number) => `${confirmed} מתוך ${total} אישרו`,
    waitingFor: "ממתינים",
    confirmedBy: "אישרו",
    remind: "שלח תזכורת לשאר",
    reminded: (count: number) =>
      pluralize(count, {
        one: "נשלחה תזכורת לאדם אחד",
        two: "נשלחה תזכורת לשני אנשים",
        other: `נשלחה תזכורת ל-${count} אנשים`,
      }),
    confirmationRequested: (name: string) => `התבקשת על ידי ${name} לאשר הודעה`,
    sendOptions: "אפשרויות שליחה נוספות",
    sendAskConfirm: "שלח ובקש מכולם לאשר",
    sendImportant: "שלח כחשוב (מוצג עד לאישור)",
    activitySaved: (name: string, count: number) =>
      count > 1 ? `העמוד נשמר ${count} פעמים על ידי ${name}` : `העמוד נשמר על ידי ${name}`,
    activityPublished: (name: string) => `העמוד פורסם על ידי ${name}`,
    activityUnpublished: (name: string) => `פרסום העמוד בוטל על ידי ${name}`,
    activityMoved: (name: string) => `העמוד הועבר על ידי ${name}`,
    activityCopied: (name: string) => `העמוד הועתק על ידי ${name}`,
    activityRolledBack: (name: string) => `העמוד הוחזר לגרסה קודמת על ידי ${name}`,
    activityTrashed: (name: string) => `העמוד הועבר לסל המיחזור על ידי ${name}`,
    activityRestored: (name: string) => `העמוד שוחזר מסל המיחזור על ידי ${name}`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `'${title}' הוקצתה ל-${target} על ידי ${name}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `'${title}' הושלמה על ידי ${name}`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `העמוד סומן כנסקר על ידי ${name}: ${note}` : `העמוד סומן כנסקר על ידי ${name}`,
    activityReviewDue: () => "הגיע הזמן לסקור את העמוד",
    directConversation: "שיחה ישירה",
    permissionAnnounce: "שליחת הודעות חשובות",
    permissionAnnounceDescription: "שליחת הודעות שמבקשות אישור, או שחוסמות את המסך עד שיאושרו",
    permissionMessageGroups: "שליחת הודעות לקבוצות משתמשים",
    permissionMessageGroupsDescription: "התחלת שיחה עם כל חברי קבוצת משתמשים",
    permissionMentionGroups: "הזכרת קבוצות משתמשים",
    permissionMentionGroupsDescription: "הזכרת קבוצת משתמשים שלמה בהודעה, עם שליחת התראה לכל חבריה",
    sendFailedMessage: "שרת הצ'אט לא קיבל את ההודעה. הטקסט שלך עדיין בתיבה, אז נסו שוב בעוד רגע.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "הרשאות צ'אט",
  },
};

export default he;
