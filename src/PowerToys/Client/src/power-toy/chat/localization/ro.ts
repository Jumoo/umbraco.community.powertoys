import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Romanian strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const ro: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "Chat",
    powerToyDescription: "Discutați cu alți editori, cu toată lumea deodată sau despre pagina pe care vă aflați, din antetul backoffice-ului.",
    thisPage: "Această pagină",
    thisPageHint: "Discutați despre documentul deschis",
    waitingForYou: "Așteaptă confirmarea dvs.",
    settingsActivity: "Activitatea conținutului",
    settingsActivityDescription: "Postați o linie în chatul unui document când i se întâmplă ceva.",
    settingsActivityEnabled: "Postează linii de activitate",
    settingsActivityEvents: "Evenimente",
    settingsCollapseMinutes: "Comasează salvările repetate (minute)",
    settingsCollapseMinutesDescription: "Salvările aceleiași persoane în acest număr de minute devin o singură linie.",
    eventSaved: "Salvat",
    eventPublished: "Publicat",
    eventUnpublished: "Nepublicat",
    eventMoved: "Mutat",
    eventCopied: "Copiat",
    eventRolledBack: "Revenit la o versiune anterioară",
    eventTrashed: "Mutat în coșul de reciclare",
    eventRestored: "Restaurat din coșul de reciclare",
    message: "Mesaj",
    messagePlaceholder: "Mesajul dvs.",
    connecting: "Se conectează la chat…",
    send: "Trimite",
    sendHint: "Enter pentru a trimite, Shift+Enter pentru rând nou, @ pentru a menționa",
    close: "Închide",
    empty: "Încă nu există mesaje. Începeți conversația.",
    sendFailedHeadline: "Mesajul nu a fost trimis",
    unreadCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} mesaj necitit`,
        few: `${count} mesaje necitite`,
        other: `${count} de mesaje necitite`,
      };
      return forms[new Intl.PluralRules("ro").select(count)];
    },
    mentionedYou: (name: string) => `${name} v-a menționat`,
    mentionUnreachableHeadline: "Nu toți au fost notificați",
    mentionUnreachable: (names: string) => `${names} nu pot vedea acest document, deci nu au fost notificați.`,
    mentionGroup: "Grup",
    mentionSuggestions: "Persoane și grupuri de menționat",
    globalChannel: "Toată lumea",
    unknownUser: "Utilizator necunoscut",
    noMessages: "Încă nu există mesaje",
    newConversation: "Conversație nouă",
    new: "Nouă",
    back: "Înapoi",
    people: "Persoane",
    userGroups: "Grupuri de utilizatori",
    findPeople: "Căutați persoane și grupuri",
    messageGroup: (name: string) => `Mesaj către ${name}`,
    startConversation: "Începe conversația",
    startFailed: "Conversația nu a putut fi începută. Încercați din nou peste puțin timp.",
    maxPeople: (count: number) => `Numărul maxim de alte persoane dintr-o conversație: ${count}.`,
    important: "Important",
    importantHeadline: (name: string) => `Mesaj important de la ${name}`,
    confirmRead: "Am citit",
    nothingToConfirm: "Nimic de confirmat",
    seeConfirmations: "Cine a citit",
    confirmations: "Confirmări de citire",
    confirmedCount: (confirmed: number, total: number) => `${confirmed} din ${total} au confirmat`,
    waitingFor: "Se așteaptă",
    confirmedBy: "Au confirmat",
    remind: "Reamintește celorlalți",
    reminded: (count: number) => {
      const forms: Record<string, string> = {
        one: `Reamintire trimisă către ${count} persoană`,
        few: `Reamintire trimisă către ${count} persoane`,
        other: `Reamintire trimisă către ${count} de persoane`,
      };
      return forms[new Intl.PluralRules("ro").select(count)];
    },
    confirmationRequested: (name: string) => `${name} v-a cerut să confirmați un mesaj`,
    sendOptions: "Mai multe moduri de trimitere",
    sendAskConfirm: "Trimite și cere tuturor să confirme",
    sendImportant: "Trimite ca important (afișat până la confirmare)",
    activitySaved: (name: string, count: number) => {
      const times: Record<string, string> = { one: "ori", few: "ori", other: "de ori" };
      return count > 1
        ? `${name} a salvat acest conținut de ${count} ${times[new Intl.PluralRules("ro").select(count)]}`
        : `${name} a salvat acest conținut`;
    },
    activityPublished: (name: string) => `${name} a publicat acest conținut`,
    activityUnpublished: (name: string) => `${name} a anulat publicarea acestui conținut`,
    activityMoved: (name: string) => `${name} a mutat acest conținut`,
    activityCopied: (name: string) => `${name} a copiat acest conținut`,
    activityRolledBack: (name: string) => `${name} a revenit la o versiune anterioară a acestui conținut`,
    activityTrashed: (name: string) => `${name} a mutat acest conținut în coșul de reciclare`,
    activityRestored: (name: string) => `${name} a restaurat acest conținut din coșul de reciclare`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `${name} a atribuit „${title}” către ${target}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `${name} a finalizat „${title}”`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `${name} a marcat acest conținut ca revizuit: ${note}` : `${name} a marcat acest conținut ca revizuit`,
    activityReviewDue: () => "Acest conținut necesită revizuire",
    directConversation: "Conversație directă",
    permissionAnnounce: "Trimiterea de mesaje importante",
    permissionAnnounceDescription: "Trimiteți mesaje care cer confirmare sau care blochează ecranul până la confirmare",
    permissionMessageGroups: "Trimiterea de mesaje către grupuri de utilizatori",
    permissionMessageGroupsDescription: "Începeți o conversație cu toți membrii unui grup de utilizatori",
    permissionMentionGroups: "Menționarea grupurilor de utilizatori",
    permissionMentionGroupsDescription: "Menționați un grup de utilizatori întreg într-un mesaj, notificând toți membrii acestuia",
    sendFailedMessage: "Serverul de chat nu a acceptat mesajul. Textul dvs. este încă în casetă, deci încercați din nou peste puțin timp.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "Permisiuni pentru chat",
  },
};

export default ro;
