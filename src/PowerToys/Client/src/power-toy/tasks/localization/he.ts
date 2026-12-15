import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Hebrew strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const rules = new Intl.PluralRules("he");
const pluralize = (count: number, forms: { one: string; two: string; other: string }) =>
  forms[rules.select(count) as "one" | "two" | "other"] ?? forms.other;

const he: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "משימות",
    assignedToYou: "משימות שהוקצו לך",
    assignedCount: (count: number) =>
      pluralize(count, {
        one: "משימה פתוחה אחת שהוקצתה לך",
        two: "שתי משימות פתוחות שהוקצו לך",
        other: `${count} משימות פתוחות שהוקצו לך`,
      }),
    assignedHeadline: (name: string) => `הוקצתה לך משימה על ידי ${name}`,
    noneAssigned: "לא הוקצה לך דבר.",
    moreAssigned: (count: number) => `ועוד ${count}`,
    markDone: "סמן כבוצע",
    thisPage: "עמוד זה",
    global: "גלובליות",
    none: "אין משימות עדיין.",
    add: "הוסף משימה",
    addButton: "הוסף",
    edit: "ערוך משימה",
    title: "משימה",
    assignee: "מוקצה ל",
    nobody: "אף אחד",
    due: "תאריך יעד",
    save: "שמור",
    cancel: "בטל",
    delete: "מחק",
    moveUp: "הזז למעלה",
    moveDown: "הזז למטה",
    failed: "לא ניתן היה לשמור את המשימה. ייתכן שאין לך הרשאה לשנות אותה.",
    permissionManageGlobal: "ניהול משימות גלובליות",
    permissionManageGlobalDescription: "הוספה, שינוי, סידור מחדש ומחיקה של המשימות הגלובליות, אלו שאינן בעמוד",
    permissionViewAll: "צפייה במשימות של כולם",
    permissionViewAllDescription: "צפייה בכל המשימות הפתוחות ובעמודים שהגיע זמנם להיסקר, לא רק שלך",
    permissionManageReviews: "ניהול כללי סקירה",
    permissionManageReviewsDescription: "הגדרת הכללים שקובעים לתוכן את מועדי הסקירה",
    settingsReviews: "סקירות תוכן",
    settingsReviewsEnabled: "שימוש בסקירות תוכן",
    settingsReviewsDescription: "קביעת תאריך סקירה לעמודים, ושליחת תזכורת לעורך האחרון שלהם כשהמועד מגיע.",
    settingsReminderGroup: "שלח תזכורת לקבוצה זו",
    settingsReminderGroupDescription: "את מי להזכיר כשלא ניתן למצוא את העורך האחרון של עמוד. מנהלי מערכת אם ריק.",
    settingsReminderHours: "בדיקה כל (שעות)",
    settingsReminderHoursDescription: "באיזו תדירות לחפש עמודים שהגיע מועדם.",
    dueForReview: "ממתינים לסקירה",
    noReviewsDue: "אין אצלך דבר שממתין לסקירה.",
    overdue: "באיחור",
    reviewDueSince: (date: string) => `ממתין לסקירה מאז ${date}`,
    reviewDueHeadline: "ממתין לסקירה",
    review: "סקירה",
    reviewBy: (date: string) => `לסקירה עד ${date}`,
    reviewOverdue: (date: string) => `סקירה באיחור מאז ${date}`,
    reviewNone: "אין תאריך סקירה",
    reviewSetManually: "נקבע ידנית. מחליף את כלל סוג המסמך עד הסקירה הבאה.",
    reviewRuleFromReview: (months: number) =>
      pluralize(months, {
        one: "כל חודש מהסקירה האחרונה",
        two: "כל חודשיים מהסקירה האחרונה",
        other: `כל ${months} חודשים מהסקירה האחרונה`,
      }),
    reviewRuleFromPublish: (months: number) =>
      pluralize(months, {
        one: "כל חודש מהפרסום האחרון",
        two: "כל חודשיים מהפרסום האחרון",
        other: `כל ${months} חודשים מהפרסום האחרון`,
      }),
    reviewDate: "תאריך סקירה",
    reviewSetDate: "קבע תאריך",
    reviewUseRule: "השתמש בכלל",
    reviewNote: "הערה (אופציונלי)",
    markReviewed: "סמן כנסקר",
    reviewHistory: "סקירות קודמות",
    reviewFailed: "לא ניתן היה לשמור את הסקירה. ייתכן שאין לך הרשאה לשנות עמוד זה.",
    reviewUnavailable: "שמרו את העמוד כדי לקבוע לו תאריך סקירה.",
    reviewRules: "כללי סקירה",
    noRules: "אין כללים עדיין. הוסיפו כלל כדי לתת תאריך סקירה לכל עמוד מסוג מסמך מסוים.",
    addRule: "הוסף כלל",
    editRule: "עריכה",
    ruleContentType: "סוג מסמך",
    ruleInterval: "סקירה כל (חודשים)",
    ruleEvery: "סקירה",
    ruleCountFrom: "ספירה החל מ",
    ruleFromReview: "הסקירה האחרונה",
    ruleFromPublish: "הפרסום האחרון",
    ruleHint: "עמודים קיימים מסוג זה מקבלים את המרווח המלא מהיום, כך שדבר לא מתאחר מיד. תאריכים שנקבעו ידנית נשמרים.",
    ruleSaved: "הכלל נשמר",
    ruleFailed: "לא ניתן היה לשמור את הכלל. בדקו את סוג המסמך ואת מספר החודשים (1 עד 120).",
    ruleExists: "לסוג מסמך זה כבר יש כלל. ערכו אותו במקום.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "הרשאות משימות",
  },
};

export default he;
