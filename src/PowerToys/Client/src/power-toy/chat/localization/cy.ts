import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Welsh strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const cy: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "Sgwrs",
    powerToyDescription: "Sgwrsiwch â golygyddion eraill, pawb ar unwaith neu am y dudalen rydych chi arni, o bennyn y backoffice.",
    thisPage: "Y dudalen hon",
    thisPageHint: "Sgwrsio am y ddogfen sydd gennych ar agor",
    waitingForYou: "Yn aros i chi gadarnhau",
    settingsActivity: "Gweithgarwch cynnwys",
    settingsActivityDescription: "Postio llinell yn sgwrs dogfen pan fydd rhywbeth yn digwydd iddi.",
    settingsActivityEnabled: "Postio llinellau gweithgarwch",
    settingsActivityEvents: "Digwyddiadau",
    settingsCollapseMinutes: "Cyfuno achubiadau dro ar ôl tro (munudau)",
    settingsCollapseMinutesDescription: "Mae achubiadau gan yr un person o fewn y nifer yma o funudau yn dod yn un llinell.",
    eventSaved: "Wedi achub",
    eventPublished: "Wedi cyhoeddi",
    eventUnpublished: "Wedi dadgyhoeddi",
    eventMoved: "Wedi symud",
    eventCopied: "Wedi copïo",
    eventRolledBack: "Wedi rolio yn ôl",
    eventTrashed: "Wedi symud i'r Bin Ailgylchu",
    eventRestored: "Wedi adfer o'r Bin Ailgylchu",
    message: "Neges",
    messagePlaceholder: "Eich neges",
    connecting: "Yn cysylltu â'r sgwrs…",
    send: "Anfon",
    sendHint: "Enter i anfon, Shift+Enter am linell newydd, @ i grybwyll",
    close: "Cau",
    empty: "Dim negeseuon eto. Dechreuwch y sgwrs.",
    sendFailedHeadline: "Neges heb ei hanfon",
    unreadCount: (count: number) => {
      const forms: Record<string, string> = {
        zero: "Dim negeseuon heb eu darllen",
        one: "1 neges heb ei darllen",
        other: `${count} neges heb eu darllen`,
      };
      return forms[new Intl.PluralRules("cy").select(count)] ?? forms.other;
    },
    mentionedYou: (name: string) => `Mae ${name} wedi eich crybwyll`,
    mentionUnreachableHeadline: "Ni hysbyswyd pawb",
    mentionUnreachable: (names: string) => `Ni all ${names} weld y ddogfen hon, felly ni chawsant eu hysbysu.`,
    mentionGroup: "Grŵp",
    mentionSuggestions: "Pobl a grwpiau i'w crybwyll",
    globalChannel: "Pawb",
    unknownUser: "Defnyddiwr anhysbys",
    noMessages: "Dim negeseuon eto",
    newConversation: "Sgwrs newydd",
    new: "Newydd",
    back: "Yn ôl",
    people: "Pobl",
    userGroups: "Grwpiau defnyddwyr",
    findPeople: "Dod o hyd i bobl a grwpiau",
    messageGroup: (name: string) => `Anfon neges at ${name}`,
    startConversation: "Dechrau sgwrs",
    startFailed: "Doedd dim modd dechrau'r sgwrs. Rhowch gynnig arall arni mewn eiliad.",
    maxPeople: (count: number) => `Gall sgwrs gynnwys hyd at ${count} person arall.`,
    important: "Pwysig",
    importantHeadline: (name: string) => `Neges bwysig gan ${name}`,
    confirmRead: "Dw i wedi darllen hwn",
    nothingToConfirm: "Dim byd i chi ei gadarnhau",
    seeConfirmations: "Pwy sydd wedi darllen hwn",
    confirmations: "Cadarnhadau darllen",
    confirmedCount: (confirmed: number, total: number) => `${confirmed} o ${total} wedi cadarnhau`,
    waitingFor: "Yn aros am",
    confirmedBy: "Wedi cadarnhau",
    remind: "Atgoffa'r gweddill",
    reminded: (count: number) => {
      const forms: Record<string, string> = {
        zero: "Heb atgoffa neb",
        one: "Atgoffwyd 1 person",
        other: `Atgoffwyd ${count} person`,
      };
      return forms[new Intl.PluralRules("cy").select(count)] ?? forms.other;
    },
    confirmationRequested: (name: string) => `Mae ${name} wedi gofyn i chi gadarnhau neges`,
    sendOptions: "Mwy o ffyrdd i anfon",
    sendAskConfirm: "Anfon a gofyn i bawb gadarnhau",
    sendImportant: "Anfon fel un pwysig (yn cael ei ddangos nes ei gadarnhau)",
    activitySaved: (name: string, count: number) =>
      count > 1 ? `Mae ${name} wedi achub hwn ${count} gwaith` : `Mae ${name} wedi achub hwn`,
    activityPublished: (name: string) => `Mae ${name} wedi cyhoeddi hwn`,
    activityUnpublished: (name: string) => `Mae ${name} wedi dadgyhoeddi hwn`,
    activityMoved: (name: string) => `Mae ${name} wedi symud hwn`,
    activityCopied: (name: string) => `Mae ${name} wedi copïo hwn`,
    activityRolledBack: (name: string) => `Mae ${name} wedi rolio hwn yn ôl i fersiwn cynharach`,
    activityTrashed: (name: string) => `Mae ${name} wedi symud hwn i'r Bin Ailgylchu`,
    activityRestored: (name: string) => `Mae ${name} wedi adfer hwn o'r Bin Ailgylchu`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `Mae ${name} wedi neilltuo '${title}' i ${target}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `Mae ${name} wedi cwblhau '${title}'`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `Mae ${name} wedi nodi bod hwn wedi'i adolygu: ${note}` : `Mae ${name} wedi nodi bod hwn wedi'i adolygu`,
    activityReviewDue: () => "Mae'n bryd adolygu hwn",
    directConversation: "Sgwrs uniongyrchol",
    permissionAnnounce: "Anfon negeseuon pwysig",
    permissionAnnounceDescription: "Anfon negeseuon sy'n gofyn am gael eu cadarnhau, neu sy'n dal y sgrin nes eu bod nhw",
    permissionMessageGroups: "Anfon neges at grwpiau defnyddwyr",
    permissionMessageGroupsDescription: "Dechrau sgwrs gyda phawb mewn grŵp defnyddwyr",
    permissionMentionGroups: "Crybwyll grwpiau defnyddwyr",
    permissionMentionGroupsDescription: "Crybwyll grŵp defnyddwyr cyfan mewn neges, gan hysbysu pawb ynddo",
    sendFailedMessage: "Doedd gweinydd y sgwrs ddim wedi derbyn y neges. Mae eich testun yn dal yn y blwch, felly rhowch gynnig arall arni mewn eiliad.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "Hawliau sgwrs",
  },
};

export default cy;
