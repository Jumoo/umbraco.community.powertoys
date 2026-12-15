import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Arabic strings for the Tasks power toy. Read with this.localize.term("powerToysTasks_<key>")
// in code, or "#powerToysTasks_<key>" in manifest labels.
const ar: UmbLocalizationDictionary = {
  powerToysTasks: {
    tasks: "المهام",
    assignedToYou: "المسندة إليك",
    assignedCount: (count: number) => {
      const forms: Record<string, string> = {
        zero: "لا مهام مفتوحة مسندة إليك",
        one: "مهمة مفتوحة واحدة مسندة إليك",
        two: "مهمتان مفتوحتان مسندتان إليك",
        few: `${count} مهام مفتوحة مسندة إليك`,
        many: `${count} مهمة مفتوحة مسندة إليك`,
        other: `${count} مهمة مفتوحة مسندة إليك`,
      };
      return forms[new Intl.PluralRules("ar").select(count)] ?? forms.other;
    },
    assignedHeadline: (name: string) => `أسند إليك ${name} مهمة`,
    noneAssigned: "لا شيء مسند إليك.",
    moreAssigned: (count: number) => `و${count} أخرى`,
    markDone: "وضع علامة تم",
    thisPage: "هذه الصفحة",
    global: "عام",
    none: "لا توجد مهام بعد.",
    add: "إضافة مهمة",
    addButton: "إضافة",
    edit: "تحرير المهمة",
    title: "المهمة",
    assignee: "مسندة إلى",
    nobody: "لا أحد",
    due: "الاستحقاق",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    moveUp: "نقل لأعلى",
    moveDown: "نقل لأسفل",
    failed: "تعذّر حفظ المهمة. قد لا تملك إذنًا بتغييرها.",
    permissionManageGlobal: "إدارة المهام العامة",
    permissionManageGlobalDescription: "إضافة المهام العامة، وهي التي ليست على صفحة، وتغييرها وإعادة ترتيبها وحذفها",
    permissionViewAll: "عرض مهام الجميع",
    permissionViewAllDescription: "عرض كل مهمة مفتوحة وكل صفحة حان موعد مراجعتها، وليس مهامك فقط",
    permissionManageReviews: "إدارة قواعد المراجعة",
    permissionManageReviewsDescription: "تعيين القواعد التي تمنح المحتوى تواريخ مراجعته",
    settingsReviews: "مراجعات المحتوى",
    settingsReviewsEnabled: "استخدام مراجعات المحتوى",
    settingsReviewsDescription: "امنح الصفحات تاريخًا لمراجعتها، وذكّر آخر محرر لها عند حلول الموعد.",
    settingsReminderGroup: "تذكير هذه المجموعة",
    settingsReminderGroupDescription: "من يتم تذكيره عند تعذّر العثور على آخر محرر للصفحة. المديرون عند تركه فارغًا.",
    settingsReminderHours: "الفحص كل (ساعات)",
    settingsReminderHoursDescription: "عدد مرات البحث عن الصفحات التي حان موعدها.",
    dueForReview: "حان موعد المراجعة",
    noReviewsDue: "لا شيء من محتواك يحتاج إلى مراجعة.",
    overdue: "متأخر",
    reviewDueSince: (date: string) => `مستحق منذ ${date}`,
    reviewDueHeadline: "حان موعد المراجعة",
    review: "مراجعة",
    reviewBy: (date: string) => `المراجعة بحلول ${date}`,
    reviewOverdue: (date: string) => `متأخر عن المراجعة منذ ${date}`,
    reviewNone: "لا يوجد تاريخ مراجعة",
    reviewSetManually: "تم تعيينه يدويًا. يحل محل قاعدة نوع المحتوى حتى المراجعة التالية.",
    reviewRuleFromReview: (months: number) => {
      const forms: Record<string, string> = {
        one: "كل شهر من آخر مراجعة",
        two: "كل شهرين من آخر مراجعة",
        few: `كل ${months} أشهر من آخر مراجعة`,
        many: `كل ${months} شهرًا من آخر مراجعة`,
        other: `كل ${months} شهر من آخر مراجعة`,
      };
      return forms[new Intl.PluralRules("ar").select(months)] ?? forms.other;
    },
    reviewRuleFromPublish: (months: number) => {
      const forms: Record<string, string> = {
        one: "كل شهر من آخر نشر",
        two: "كل شهرين من آخر نشر",
        few: `كل ${months} أشهر من آخر نشر`,
        many: `كل ${months} شهرًا من آخر نشر`,
        other: `كل ${months} شهر من آخر نشر`,
      };
      return forms[new Intl.PluralRules("ar").select(months)] ?? forms.other;
    },
    reviewDate: "تاريخ المراجعة",
    reviewSetDate: "تعيين التاريخ",
    reviewUseRule: "استخدام القاعدة",
    reviewNote: "ملاحظة (اختياري)",
    markReviewed: "وضع علامة تمت المراجعة",
    reviewHistory: "المراجعات السابقة",
    reviewFailed: "تعذّر حفظ المراجعة. قد لا تملك إذنًا بتغيير هذه الصفحة.",
    reviewUnavailable: "احفظ هذه الصفحة لمنحها تاريخ مراجعة.",
    reviewRules: "قواعد المراجعة",
    noRules: "لا توجد قواعد بعد. أضف قاعدة لمنح كل صفحة من نوع محتوى تاريخ مراجعة.",
    addRule: "إضافة قاعدة",
    editRule: "تحرير",
    ruleContentType: "نوع المحتوى",
    ruleInterval: "المراجعة كل (أشهر)",
    ruleEvery: "المراجعة",
    ruleCountFrom: "العد من",
    ruleFromReview: "آخر مراجعة",
    ruleFromPublish: "آخر نشر",
    ruleHint: "تحصل الصفحات الحالية من هذا النوع على الفترة كاملة اعتبارًا من اليوم، لذا لا شيء متأخر فورًا. وتُحفظ التواريخ المعيّنة يدويًا.",
    ruleSaved: "تم حفظ القاعدة",
    ruleFailed: "تعذّر حفظ القاعدة. تحقق من نوع المحتوى وعدد الأشهر (من 1 إلى 120).",
    ruleExists: "يملك نوع المحتوى هذا قاعدة بالفعل. حرّر تلك القاعدة بدلًا من ذلك.",
  },
  // Heading for the Tasks power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysTasks: "أذونات المهام",
  },
};

export default ar;
