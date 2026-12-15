import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Croatian strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const rules = new Intl.PluralRules("hr");
const pluralize = (count: number, forms: { one: string; few: string; other: string }) =>
  forms[rules.select(count) as "one" | "few" | "other"] ?? forms.other;

const hr: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "Chat",
    powerToyDescription: "Razgovarajte s drugim urednicima, sa svima odjednom ili o stranici na kojoj se nalazite, iz zaglavlja backoffice-a.",
    thisPage: "Ova stranica",
    thisPageHint: "Razgovarajte o dokumentu koji imate otvoren",
    waitingForYou: "Čeka vašu potvrdu",
    settingsActivity: "Aktivnost sadržaja",
    settingsActivityDescription: "Dodaj redak u chat dokumenta kada se s njim nešto dogodi.",
    settingsActivityEnabled: "Dodaj retke aktivnosti",
    settingsActivityEvents: "Događaji",
    settingsCollapseMinutes: "Sažmi ponovljena spremanja (minute)",
    settingsCollapseMinutesDescription: "Spremanja iste osobe unutar ovog broja minuta spajaju se u jedan redak.",
    eventSaved: "Spremljeno",
    eventPublished: "Objavljeno",
    eventUnpublished: "Objava poništena",
    eventMoved: "Premješteno",
    eventCopied: "Kopirano",
    eventRolledBack: "Vraćeno na raniju verziju",
    eventTrashed: "Premješteno u koš za smeće",
    eventRestored: "Vraćeno iz koša za smeće",
    message: "Poruka",
    messagePlaceholder: "Vaša poruka",
    connecting: "Povezivanje s chatom…",
    send: "Pošalji",
    sendHint: "Enter za slanje, Shift+Enter za novi redak, @ za spominjanje",
    close: "Zatvori",
    empty: "Još nema poruka. Započnite razgovor.",
    sendFailedHeadline: "Poruka nije poslana",
    unreadCount: (count: number) =>
      pluralize(count, {
        one: `${count} nepročitana poruka`,
        few: `${count} nepročitane poruke`,
        other: `${count} nepročitanih poruka`,
      }),
    mentionedYou: (name: string) => `${name} vas je spomenuo/la`,
    mentionUnreachableHeadline: "Nisu svi obaviješteni",
    mentionUnreachable: (names: string) => `${names} ne mogu vidjeti ovaj dokument pa nisu obaviješteni.`,
    mentionGroup: "Grupa",
    mentionSuggestions: "Osobe i grupe za spominjanje",
    globalChannel: "Svi",
    unknownUser: "Nepoznati korisnik",
    noMessages: "Još nema poruka",
    newConversation: "Novi razgovor",
    new: "Novo",
    back: "Nazad",
    people: "Osobe",
    userGroups: "Korisničke grupe",
    findPeople: "Pronađi osobe i grupe",
    messageGroup: (name: string) => `Poruka za ${name}`,
    startConversation: "Započni razgovor",
    startFailed: "Razgovor nije moguće započeti. Pokušajte ponovno za trenutak.",
    maxPeople: (count: number) => `Razgovor može uključivati do ${count} drugih osoba.`,
    important: "Važno",
    importantHeadline: (name: string) => `Važna poruka od ${name}`,
    confirmRead: "Pročitao/la sam ovo",
    nothingToConfirm: "Nema ničega za potvrditi",
    seeConfirmations: "Tko je ovo pročitao",
    confirmations: "Potvrde čitanja",
    confirmedCount: (confirmed: number, total: number) => `${confirmed} od ${total} potvrdilo`,
    waitingFor: "Čekaju se",
    confirmedBy: "Potvrdili",
    remind: "Podsjeti ostale",
    reminded: (count: number) =>
      pluralize(count, {
        one: `Podsjetili ste ${count} osobu`,
        few: `Podsjetili ste ${count} osobe`,
        other: `Podsjetili ste ${count} osoba`,
      }),
    confirmationRequested: (name: string) => `${name} vas je zamolio/la da potvrdite poruku`,
    sendOptions: "Više načina slanja",
    sendAskConfirm: "Pošalji i zamoli sve da potvrde",
    sendImportant: "Pošalji kao važno (prikazuje se do potvrde)",
    activitySaved: (name: string, count: number) =>
      count > 1 ? `${name} je spremio/la ovo ${count} puta` : `${name} je spremio/la ovo`,
    activityPublished: (name: string) => `${name} je objavio/la ovo`,
    activityUnpublished: (name: string) => `${name} je poništio/la objavu ovoga`,
    activityMoved: (name: string) => `${name} je premjestio/la ovo`,
    activityCopied: (name: string) => `${name} je kopirao/la ovo`,
    activityRolledBack: (name: string) => `${name} je vratio/la ovo na raniju verziju`,
    activityTrashed: (name: string) => `${name} je premjestio/la ovo u koš za smeće`,
    activityRestored: (name: string) => `${name} je vratio/la ovo iz koša za smeće`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `${name} je dodijelio/la „${title}“ (${target})`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `${name} je dovršio/la „${title}“`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `${name} je označio/la ovo kao pregledano: ${note}` : `${name} je označio/la ovo kao pregledano`,
    activityReviewDue: () => "Ovo treba pregledati",
    directConversation: "Izravni razgovor",
    permissionAnnounce: "Slanje važnih poruka",
    permissionAnnounceDescription: "Slanje poruka koje traže potvrdu ili drže zaslon dok se ne potvrde",
    permissionMessageGroups: "Slanje poruka korisničkim grupama",
    permissionMessageGroupsDescription: "Započinjanje razgovora sa svima u korisničkoj grupi",
    permissionMentionGroups: "Spominjanje korisničkih grupa",
    permissionMentionGroupsDescription: "Spominjanje cijele korisničke grupe u poruci uz obavijest svima u njoj",
    sendFailedMessage: "Chat poslužitelj nije prihvatio poruku. Vaš tekst je i dalje u polju, pa pokušajte ponovno za trenutak.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "Dozvole za chat",
  },
};

export default hr;
