import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Arabic strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const ar: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "الدردشة",
    powerToyDescription: "تحدّث مع المحررين الآخرين، مع الجميع في وقت واحد أو حول الصفحة التي تعمل عليها، من رأس الواجهة الخلفية.",
    thisPage: "هذه الصفحة",
    thisPageHint: "تحدّث عن المستند المفتوح لديك",
    waitingForYou: "بانتظار تأكيدك",
    settingsActivity: "نشاط المحتوى",
    settingsActivityDescription: "انشر سطرًا في دردشة المستند عند حدوث شيء له.",
    settingsActivityEnabled: "نشر أسطر النشاط",
    settingsActivityEvents: "الأحداث",
    settingsCollapseMinutes: "دمج عمليات الحفظ المتكررة (بالدقائق)",
    settingsCollapseMinutesDescription: "تتحول عمليات الحفظ التي يجريها الشخص نفسه خلال هذا العدد من الدقائق إلى سطر واحد.",
    eventSaved: "تم الحفظ",
    eventPublished: "تم النشر",
    eventUnpublished: "تم إلغاء النشر",
    eventMoved: "تم النقل",
    eventCopied: "تم النسخ",
    eventRolledBack: "تم التراجع",
    eventTrashed: "نُقل إلى سلة المهملات",
    eventRestored: "استُعيد من سلة المهملات",
    message: "رسالة",
    messagePlaceholder: "رسالتك",
    connecting: "جارٍ الاتصال بالدردشة…",
    send: "إرسال",
    sendHint: "Enter للإرسال، Shift+Enter لسطر جديد، @ للإشارة",
    close: "إغلاق",
    empty: "لا توجد رسائل بعد. ابدأ المحادثة.",
    sendFailedHeadline: "لم يتم إرسال الرسالة",
    unreadCount: (count: number) => {
      const forms: Record<string, string> = {
        zero: "لا رسائل غير مقروءة",
        one: "رسالة واحدة غير مقروءة",
        two: "رسالتان غير مقروءتين",
        few: `${count} رسائل غير مقروءة`,
        many: `${count} رسالة غير مقروءة`,
        other: `${count} رسالة غير مقروءة`,
      };
      return forms[new Intl.PluralRules("ar").select(count)] ?? forms.other;
    },
    mentionedYou: (name: string) => `أشار إليك ${name}`,
    mentionUnreachableHeadline: "لم يتم إشعار الجميع",
    mentionUnreachable: (names: string) => `لا يستطيع ${names} رؤية هذا المستند، لذا لم يتم إشعارهم.`,
    mentionGroup: "مجموعة",
    mentionSuggestions: "الأشخاص والمجموعات للإشارة إليهم",
    globalChannel: "الجميع",
    unknownUser: "مستخدم غير معروف",
    noMessages: "لا توجد رسائل بعد",
    newConversation: "محادثة جديدة",
    new: "جديد",
    back: "رجوع",
    people: "الأشخاص",
    userGroups: "مجموعات المستخدمين",
    findPeople: "ابحث عن أشخاص ومجموعات",
    messageGroup: (name: string) => `مراسلة ${name}`,
    startConversation: "بدء المحادثة",
    startFailed: "تعذّر بدء المحادثة. حاول مرة أخرى بعد قليل.",
    maxPeople: (count: number) => `الحد الأقصى لعدد الأشخاص الآخرين في المحادثة: ${count}.`,
    important: "مهم",
    importantHeadline: (name: string) => `رسالة مهمة من ${name}`,
    confirmRead: "قرأتها",
    nothingToConfirm: "لا شيء لتأكيده",
    seeConfirmations: "من قرأ هذا",
    confirmations: "تأكيدات القراءة",
    confirmedCount: (confirmed: number, total: number) => `${confirmed} من ${total} أكّدوا`,
    waitingFor: "بانتظار",
    confirmedBy: "أكّدوا",
    remind: "تذكير الباقين",
    reminded: (count: number) => {
      const forms: Record<string, string> = {
        zero: "لم يتم تذكير أحد",
        one: "تم تذكير شخص واحد",
        two: "تم تذكير شخصين",
        few: `تم تذكير ${count} أشخاص`,
        many: `تم تذكير ${count} شخصًا`,
        other: `تم تذكير ${count} شخص`,
      };
      return forms[new Intl.PluralRules("ar").select(count)] ?? forms.other;
    },
    confirmationRequested: (name: string) => `طلب منك ${name} تأكيد رسالة`,
    sendOptions: "طرق إرسال أخرى",
    sendAskConfirm: "إرسال وطلب التأكيد من الجميع",
    sendImportant: "إرسال كرسالة مهمة (تظهر حتى يتم التأكيد)",
    activitySaved: (name: string, count: number) => {
      const forms: Record<string, string> = {
        two: `قام ${name} بحفظ هذا مرتين`,
        few: `قام ${name} بحفظ هذا ${count} مرات`,
        many: `قام ${name} بحفظ هذا ${count} مرة`,
        other: `قام ${name} بحفظ هذا ${count} مرة`,
      };
      return count > 1 ? (forms[new Intl.PluralRules("ar").select(count)] ?? forms.other) : `قام ${name} بحفظ هذا`;
    },
    activityPublished: (name: string) => `قام ${name} بنشر هذا`,
    activityUnpublished: (name: string) => `قام ${name} بإلغاء نشر هذا`,
    activityMoved: (name: string) => `قام ${name} بنقل هذا`,
    activityCopied: (name: string) => `قام ${name} بنسخ هذا`,
    activityRolledBack: (name: string) => `أعاد ${name} هذا إلى إصدار سابق`,
    activityTrashed: (name: string) => `نقل ${name} هذا إلى سلة المهملات`,
    activityRestored: (name: string) => `استعاد ${name} هذا من سلة المهملات`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `${name} أسند '${title}' إلى ${target}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `${name} أنجز '${title}'`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `${name} وضع علامة «تمت المراجعة» على هذا: ${note}` : `${name} وضع علامة «تمت المراجعة» على هذا`,
    activityReviewDue: () => "حان موعد مراجعة هذا",
    directConversation: "محادثة مباشرة",
    permissionAnnounce: "إرسال رسائل مهمة",
    permissionAnnounceDescription: "إرسال رسائل تطلب التأكيد، أو تبقى على الشاشة حتى يتم تأكيدها",
    permissionMessageGroups: "مراسلة مجموعات المستخدمين",
    permissionMessageGroupsDescription: "بدء محادثة مع جميع أعضاء مجموعة مستخدمين",
    permissionMentionGroups: "الإشارة إلى مجموعات المستخدمين",
    permissionMentionGroupsDescription: "الإشارة إلى مجموعة مستخدمين كاملة في رسالة، مع إشعار جميع أعضائها",
    sendFailedMessage: "لم يقبل خادم الدردشة الرسالة. نصك لا يزال في المربع، لذا حاول مرة أخرى بعد قليل.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "أذونات الدردشة",
  },
};

export default ar;
