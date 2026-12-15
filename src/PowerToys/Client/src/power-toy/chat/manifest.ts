import { CHAT_POWER_TOY_ALIAS } from "./constants.js";
import { manifests as permissions } from "./permissions/manifest.js";

const enabled = { alias: "PowerToys.Condition.PowerToyEnabled", match: CHAT_POWER_TOY_ALIAS };

export const manifests: Array<UmbExtensionManifest> = [
  {
    type: "powerToy",
    alias: CHAT_POWER_TOY_ALIAS,
    name: "BackChat Power Toy",
    // Below Logo Changer (50), the last of the existing power toys
    weight: 10,
    meta: {
      label: "BackChat",
      description: "Chat with other editors, everyone at once or about the page you're on, from the backoffice header.",
      icon: "icon-chat",
      modal: {
        element: () => import("./settings/chat-settings-modal.element.js"),
        savable: true,
      },
    },
  },
  // Holds the hub connection. Always registered, but it only connects while the power toy
  // is on, so it can follow the toggle without a reload.
  {
    type: "globalContext",
    alias: "PowerToys.Chat.Context",
    name: "Chat Context",
    api: () => import("./global/chat.context.js"),
  },
  {
    type: "headerApp",
    alias: "PowerToys.Chat.HeaderApp",
    name: "Chat Header App",
    element: () => import("./header/chat-header.element.js"),
    weight: 19,
    meta: {
      label: "#powerToysChat_chat",
      icon: "icon-chat",
      path: "chat",
    },
    conditions: [enabled],
  },
  {
    type: "modal",
    alias: "PowerToys.Chat.Modal.Important",
    name: "Chat Important Message Modal",
    element: () => import("./confirmations/important-modal.element.js"),
  },
  {
    type: "modal",
    alias: "PowerToys.Chat.Modal.ConfirmationStatus",
    name: "Chat Confirmation Status Modal",
    element: () => import("./confirmations/confirmation-status-modal.element.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.En",
    name: "Chat English Localization",
    weight: 0,
    meta: {
      culture: "en",
    },
    js: () => import("./localization/en.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Ar",
    name: "Chat Arabic Localization",
    weight: 0,
    meta: {
      culture: "ar",
    },
    js: () => import("./localization/ar.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Bs",
    name: "Chat Bosnian Localization",
    weight: 0,
    meta: {
      culture: "bs",
    },
    js: () => import("./localization/bs.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Cs",
    name: "Chat Czech Localization",
    weight: 0,
    meta: {
      culture: "cs",
    },
    js: () => import("./localization/cs.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Cy",
    name: "Chat Welsh Localization",
    weight: 0,
    meta: {
      culture: "cy",
    },
    js: () => import("./localization/cy.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Da",
    name: "Chat Danish Localization",
    weight: 0,
    meta: {
      culture: "da",
    },
    js: () => import("./localization/da.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.De",
    name: "Chat German Localization",
    weight: 0,
    meta: {
      culture: "de",
    },
    js: () => import("./localization/de.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Es",
    name: "Chat Spanish Localization",
    weight: 0,
    meta: {
      culture: "es",
    },
    js: () => import("./localization/es.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Fr",
    name: "Chat French Localization",
    weight: 0,
    meta: {
      culture: "fr",
    },
    js: () => import("./localization/fr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.He",
    name: "Chat Hebrew Localization",
    weight: 0,
    meta: {
      culture: "he",
    },
    js: () => import("./localization/he.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Hr",
    name: "Chat Croatian Localization",
    weight: 0,
    meta: {
      culture: "hr",
    },
    js: () => import("./localization/hr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.It",
    name: "Chat Italian Localization",
    weight: 0,
    meta: {
      culture: "it",
    },
    js: () => import("./localization/it.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Ja",
    name: "Chat Japanese Localization",
    weight: 0,
    meta: {
      culture: "ja",
    },
    js: () => import("./localization/ja.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Ko",
    name: "Chat Korean Localization",
    weight: 0,
    meta: {
      culture: "ko",
    },
    js: () => import("./localization/ko.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Nb",
    name: "Chat Norwegian Bokmål Localization",
    weight: 0,
    meta: {
      culture: "nb",
    },
    js: () => import("./localization/nb.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Nl",
    name: "Chat Dutch Localization",
    weight: 0,
    meta: {
      culture: "nl",
    },
    js: () => import("./localization/nl.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Pl",
    name: "Chat Polish Localization",
    weight: 0,
    meta: {
      culture: "pl",
    },
    js: () => import("./localization/pl.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Pt",
    name: "Chat Portuguese Localization",
    weight: 0,
    meta: {
      culture: "pt",
    },
    js: () => import("./localization/pt.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.PtBr",
    name: "Chat Brazilian Portuguese Localization",
    weight: 0,
    meta: {
      culture: "pt-br",
    },
    js: () => import("./localization/pt-br.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Ro",
    name: "Chat Romanian Localization",
    weight: 0,
    meta: {
      culture: "ro",
    },
    js: () => import("./localization/ro.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Ru",
    name: "Chat Russian Localization",
    weight: 0,
    meta: {
      culture: "ru",
    },
    js: () => import("./localization/ru.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Sv",
    name: "Chat Swedish Localization",
    weight: 0,
    meta: {
      culture: "sv",
    },
    js: () => import("./localization/sv.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Tr",
    name: "Chat Turkish Localization",
    weight: 0,
    meta: {
      culture: "tr",
    },
    js: () => import("./localization/tr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Uk",
    name: "Chat Ukrainian Localization",
    weight: 0,
    meta: {
      culture: "uk",
    },
    js: () => import("./localization/uk.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Vi",
    name: "Chat Vietnamese Localization",
    weight: 0,
    meta: {
      culture: "vi",
    },
    js: () => import("./localization/vi.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.Zh",
    name: "Chat Chinese (Simplified) Localization",
    weight: 0,
    meta: {
      culture: "zh",
    },
    js: () => import("./localization/zh.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Chat.Localization.ZhTw",
    name: "Chat Chinese (Traditional) Localization",
    weight: 0,
    meta: {
      culture: "zh-tw",
    },
    js: () => import("./localization/zh-tw.js"),
  },
  ...permissions,
];
