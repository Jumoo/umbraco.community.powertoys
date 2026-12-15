import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Bosnian strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const bs: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "Chat",
    powerToyDescription: "Razgovarajte s drugim urednicima, sa svima odjednom ili o stranici na kojoj se nalazite, iz zaglavlja backoffica.",
    thisPage: "Ova stranica",
    thisPageHint: "Razgovarajte o dokumentu koji imate otvoren",
    waitingForYou: "Čeka vašu potvrdu",
    settingsActivity: "Aktivnost sadržaja",
    settingsActivityDescription: "Objavi red u chatu dokumenta kada se nešto desi s njim.",
    settingsActivityEnabled: "Objavljuj redove aktivnosti",
    settingsActivityEvents: "Događaji",
    settingsCollapseMinutes: "Spoji ponovljena spremanja (minute)",
    settingsCollapseMinutesDescription: "Spremanja iste osobe unutar ovoliko minuta postaju jedan red.",
    eventSaved: "Spremljeno",
    eventPublished: "Objavljeno",
    eventUnpublished: "Neobjavljeno",
    eventMoved: "Premješteno",
    eventCopied: "Kopirano",
    eventRolledBack: "Vraćeno unazad",
    eventTrashed: "Premješteno u kantu za smeće",
    eventRestored: "Vraćeno iz kante za smeće",
    message: "Poruka",
    messagePlaceholder: "Vaša poruka",
    connecting: "Povezivanje na chat…",
    send: "Pošalji",
    sendHint: "Enter za slanje, Shift+Enter za novi red, @ za spominjanje",
    close: "Zatvori",
    empty: "Još nema poruka. Započnite razgovor.",
    sendFailedHeadline: "Poruka nije poslana",
    unreadCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} nepročitana poruka`,
        few: `${count} nepročitane poruke`,
        other: `${count} nepročitanih poruka`,
      };
      return forms[new Intl.PluralRules("bs").select(count)] ?? forms.other;
    },
    mentionedYou: (name: string) => `${name} vas je spomenuo/la`,
    mentionUnreachableHeadline: "Nisu svi obaviješteni",
    mentionUnreachable: (names: string) => `${names} ne mogu vidjeti ovaj dokument, pa nisu obaviješteni.`,
    mentionGroup: "Grupa",
    mentionSuggestions: "Osobe i grupe za spominjanje",
    globalChannel: "Svi",
    unknownUser: "Nepoznat korisnik",
    noMessages: "Još nema poruka",
    newConversation: "Novi razgovor",
    new: "Novi",
    back: "Nazad",
    people: "Osobe",
    userGroups: "Grupe korisnika",
    findPeople: "Pronađi osobe i grupe",
    messageGroup: (name: string) => `Pošalji poruku: ${name}`,
    startConversation: "Započni razgovor",
    startFailed: "Razgovor nije mogao biti započet. Pokušajte ponovo za trenutak.",
    maxPeople: (count: number) => `Najveći broj drugih osoba u razgovoru: ${count}.`,
    important: "Važno",
    importantHeadline: (name: string) => `Važna poruka od: ${name}`,
    confirmRead: "Pročitao/la sam ovo",
    nothingToConfirm: "Nema ničega za vašu potvrdu",
    seeConfirmations: "Ko je ovo pročitao",
    confirmations: "Potvrde čitanja",
    confirmedCount: (confirmed: number, total: number) => `Potvrdilo ${confirmed} od ${total}`,
    waitingFor: "Čeka se",
    confirmedBy: "Potvrdili",
    remind: "Podsjeti ostale",
    reminded: (count: number) => {
      const forms: Record<string, string> = {
        one: `Podsjećena ${count} osoba`,
        few: `Podsjećene ${count} osobe`,
        other: `Podsjećeno ${count} osoba`,
      };
      return forms[new Intl.PluralRules("bs").select(count)] ?? forms.other;
    },
    confirmationRequested: (name: string) => `${name} vas je zatražio/la da potvrdite poruku`,
    sendOptions: "Više načina slanja",
    sendAskConfirm: "Pošalji i zatraži potvrdu od svih",
    sendImportant: "Pošalji kao važno (prikazuje se do potvrde)",
    activitySaved: (name: string, count: number) =>
      count > 1 ? `${name} je spremio/la ovo ${count} puta` : `${name} je spremio/la ovo`,
    activityPublished: (name: string) => `${name} je objavio/la ovo`,
    activityUnpublished: (name: string) => `${name} je poništio/la objavu ovoga`,
    activityMoved: (name: string) => `${name} je premjestio/la ovo`,
    activityCopied: (name: string) => `${name} je kopirao/la ovo`,
    activityRolledBack: (name: string) => `${name} je vratio/la ovo na raniju verziju`,
    activityTrashed: (name: string) => `${name} je premjestio/la ovo u kantu za smeće`,
    activityRestored: (name: string) => `${name} je vratio/la ovo iz kante za smeće`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `${name} je dodijelio/la '${title}' osobi ${target}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `${name} je završio/la '${title}'`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `${name} je označio/la ovo kao pregledano: ${note}` : `${name} je označio/la ovo kao pregledano`,
    activityReviewDue: () => "Ovo treba pregledati",
    directConversation: "Direktan razgovor",
    permissionAnnounce: "Slanje važnih poruka",
    permissionAnnounceDescription: "Slanje poruka koje traže potvrdu ili koje ostaju na ekranu dok se ne potvrde",
    permissionMessageGroups: "Slanje poruka grupama korisnika",
    permissionMessageGroupsDescription: "Započni razgovor sa svima u grupi korisnika",
    permissionMentionGroups: "Spominjanje grupa korisnika",
    permissionMentionGroupsDescription: "Spomenite cijelu grupu korisnika u poruci, čime se obavještavaju svi u njoj",
    sendFailedMessage: "Chat server nije prihvatio poruku. Vaš tekst je i dalje u polju, pa pokušajte ponovo za trenutak.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "Dozvole za chat",
  },
};

export default bs;
