import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

// Czech strings for the Chat power toy, grouped by area. Read with this.localize.term("powerToysChat_<key>")
// in code, or "#powerToysChat_<key>" in manifest labels.
const cs: UmbLocalizationDictionary = {
  powerToysChat: {
    chat: "Chat",
    powerToyDescription: "Chatujte s ostatními editory, se všemi najednou nebo o stránce, na které právě jste, přímo z hlavičky backoffice.",
    thisPage: "Tato stránka",
    thisPageHint: "Chatujte o dokumentu, který máte otevřený",
    waitingForYou: "Čeká na vaše potvrzení",
    settingsActivity: "Aktivita obsahu",
    settingsActivityDescription: "Přidat řádek do chatu dokumentu, když se s ním něco stane.",
    settingsActivityEnabled: "Přidávat řádky aktivity",
    settingsActivityEvents: "Události",
    settingsCollapseMinutes: "Sloučit opakovaná uložení (minuty)",
    settingsCollapseMinutesDescription: "Uložení stejnou osobou během tohoto počtu minut se sloučí do jednoho řádku.",
    eventSaved: "Uloženo",
    eventPublished: "Publikováno",
    eventUnpublished: "Nepublikováno",
    eventMoved: "Přesunuto",
    eventCopied: "Zkopírováno",
    eventRolledBack: "Vráceno na starší verzi",
    eventTrashed: "Přesunuto do koše",
    eventRestored: "Obnoveno z koše",
    message: "Zpráva",
    messagePlaceholder: "Vaše zpráva",
    connecting: "Připojování k chatu…",
    send: "Odeslat",
    sendHint: "Enter odešle, Shift+Enter vloží nový řádek, @ zmíní osobu",
    close: "Zavřít",
    empty: "Zatím žádné zprávy. Začněte konverzaci.",
    sendFailedHeadline: "Zpráva nebyla odeslána",
    unreadCount: (count: number) => {
      const forms: Record<string, string> = {
        one: `${count} nepřečtená zpráva`,
        few: `${count} nepřečtené zprávy`,
        many: `${count} nepřečtené zprávy`,
        other: `${count} nepřečtených zpráv`,
      };
      return forms[new Intl.PluralRules("cs").select(count)] ?? forms.other;
    },
    mentionedYou: (name: string) => `${name} vás zmínil(a)`,
    mentionUnreachableHeadline: "Ne všichni byli upozorněni",
    mentionUnreachable: (names: string) => `${names} tento dokument nevidí, a proto nebyli upozorněni.`,
    mentionGroup: "Skupina",
    mentionSuggestions: "Lidé a skupiny ke zmínění",
    globalChannel: "Všichni",
    unknownUser: "Neznámý uživatel",
    noMessages: "Zatím žádné zprávy",
    newConversation: "Nová konverzace",
    new: "Nový",
    back: "Zpět",
    people: "Lidé",
    userGroups: "Skupiny uživatelů",
    findPeople: "Najít lidi a skupiny",
    messageGroup: (name: string) => `Napsat: ${name}`,
    startConversation: "Zahájit konverzaci",
    startFailed: "Konverzaci se nepodařilo zahájit. Zkuste to za chvíli znovu.",
    maxPeople: (count: number) => `Maximální počet dalších lidí v konverzaci: ${count}.`,
    important: "Důležité",
    importantHeadline: (name: string) => `Důležitá zpráva od: ${name}`,
    confirmRead: "Přečetl(a) jsem to",
    nothingToConfirm: "Nic k potvrzení",
    seeConfirmations: "Kdo to přečetl",
    confirmations: "Potvrzení přečtení",
    confirmedCount: (confirmed: number, total: number) => `Potvrdilo ${confirmed} z ${total}`,
    waitingFor: "Čeká se na",
    confirmedBy: "Potvrdili",
    remind: "Připomenout ostatním",
    reminded: (count: number) => {
      const forms: Record<string, string> = {
        one: `Připomenuta ${count} osoba`,
        few: `Připomenuty ${count} osoby`,
        many: `Připomenuto ${count} osoby`,
        other: `Připomenuto ${count} osob`,
      };
      return forms[new Intl.PluralRules("cs").select(count)] ?? forms.other;
    },
    confirmationRequested: (name: string) => `${name} vás požádal(a) o potvrzení zprávy`,
    sendOptions: "Další způsoby odeslání",
    sendAskConfirm: "Odeslat a požádat všechny o potvrzení",
    sendImportant: "Odeslat jako důležité (zobrazuje se do potvrzení)",
    activitySaved: (name: string, count: number) =>
      count > 1 ? `${name} to uložil(a) ${count}krát` : `${name} to uložil(a)`,
    activityPublished: (name: string) => `${name} to publikoval(a)`,
    activityUnpublished: (name: string) => `${name} to přestal(a) publikovat`,
    activityMoved: (name: string) => `${name} to přesunul(a)`,
    activityCopied: (name: string) => `${name} to zkopíroval(a)`,
    activityRolledBack: (name: string) => `${name} to vrátil(a) na starší verzi`,
    activityTrashed: (name: string) => `${name} to přesunul(a) do koše`,
    activityRestored: (name: string) => `${name} to obnovil(a) z koše`,
    // Posted by the Tasks power toy, shown in the document's chat
    activityTaskAssigned: (name: string, _count: number, title: string, target: string) =>
      `${name} přiřadil(a) '${title}' uživateli ${target}`,
    activityTaskCompleted: (name: string, _count: number, title: string) => `${name} dokončil(a) '${title}'`,
    activityReviewed: (name: string, _count: number, note: string) =>
      note ? `${name} to označil(a) jako zkontrolované: ${note}` : `${name} to označil(a) jako zkontrolované`,
    activityReviewDue: () => "Je třeba to zkontrolovat",
    directConversation: "Přímá konverzace",
    permissionAnnounce: "Odesílat důležité zprávy",
    permissionAnnounceDescription: "Odesílat zprávy, které žádají o potvrzení nebo zůstávají na obrazovce, dokud nejsou potvrzeny",
    permissionMessageGroups: "Psát skupinám uživatelů",
    permissionMessageGroupsDescription: "Zahájit konverzaci se všemi ve skupině uživatelů",
    permissionMentionGroups: "Zmiňovat skupiny uživatelů",
    permissionMentionGroupsDescription: "Zmínit ve zprávě celou skupinu uživatelů a upozornit všechny v ní",
    sendFailedMessage: "Chatovací server zprávu nepřijal. Váš text je stále v poli, zkuste to tedy za chvíli znovu.",
  },
  // Heading for the Chat power toy's permissions in the user group editor
  user: {
    permissionsEntityGroup_powerToysChat: "Oprávnění chatu",
  },
};

export default cs;
