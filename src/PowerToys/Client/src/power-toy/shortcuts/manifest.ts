import { SHORTCUTS_POWER_TOY_ALIAS } from "./constants.js";

const enabled = { alias: "PowerToys.Condition.PowerToyEnabled", match: SHORTCUTS_POWER_TOY_ALIAS };

export const manifests: Array<UmbExtensionManifest> = [
  {
    type: "powerToy",
    alias: SHORTCUTS_POWER_TOY_ALIAS,
    name: "Keyboard Shortcuts Power Toy",
    // After Tasks (5), at the end of the dashboard
    weight: 3,
    meta: {
      label: "Keyboard Shortcuts",
      description: "Press ? or use the header button to see the keyboard shortcuts that work on the screen you're on.",
      icon: "icon-keyboard",
      modal: {
        element: () => import("./settings/shortcuts-settings-modal.element.js"),
        savable: true,
        size: "medium",
      },
    },
  },
  // Always registered: it collects shortcuts as workspaces open, and only listens for "?"
  // while the power toy is on
  {
    type: "globalContext",
    alias: "PowerToys.Shortcuts.Context",
    name: "Keyboard Shortcuts Context",
    api: () => import("./shortcuts.context.js"),
  },
  // Reports each workspace's shortcuts as it opens
  {
    type: "workspaceContext",
    alias: "PowerToys.Shortcuts.WorkspaceContext.Reporter",
    name: "Keyboard Shortcuts Reporter Workspace Context",
    api: () => import("./workspace/shortcuts-reporter.workspace-context.js"),
    conditions: [enabled],
  },
  {
    type: "headerApp",
    alias: "PowerToys.Shortcuts.HeaderApp",
    name: "Keyboard Shortcuts Header App",
    element: () => import("./header/shortcuts-header.element.js"),
    weight: 17,
    meta: {
      label: "#powerToysShortcuts_title",
      icon: "icon-keyboard",
      path: "shortcuts",
    },
    conditions: [enabled],
  },
  // The sidebar for adding or editing one custom shortcut, opened from the settings
  {
    type: "modal",
    alias: "PowerToys.Modal.KeyboardShortcuts.Editor",
    name: "Keyboard Shortcuts Editor Modal",
    element: () => import("./settings/shortcut-editor-modal.element.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.En",
    name: "Keyboard Shortcuts English Localization",
    weight: 0,
    meta: {
      culture: "en",
    },
    js: () => import("./localization/en.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Ar",
    name: "Keyboard Shortcuts Arabic Localization",
    weight: 0,
    meta: {
      culture: "ar",
    },
    js: () => import("./localization/ar.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Bs",
    name: "Keyboard Shortcuts Bosnian Localization",
    weight: 0,
    meta: {
      culture: "bs",
    },
    js: () => import("./localization/bs.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Cs",
    name: "Keyboard Shortcuts Czech Localization",
    weight: 0,
    meta: {
      culture: "cs",
    },
    js: () => import("./localization/cs.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Cy",
    name: "Keyboard Shortcuts Welsh Localization",
    weight: 0,
    meta: {
      culture: "cy",
    },
    js: () => import("./localization/cy.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Da",
    name: "Keyboard Shortcuts Danish Localization",
    weight: 0,
    meta: {
      culture: "da",
    },
    js: () => import("./localization/da.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.De",
    name: "Keyboard Shortcuts German Localization",
    weight: 0,
    meta: {
      culture: "de",
    },
    js: () => import("./localization/de.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Es",
    name: "Keyboard Shortcuts Spanish Localization",
    weight: 0,
    meta: {
      culture: "es",
    },
    js: () => import("./localization/es.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Fr",
    name: "Keyboard Shortcuts French Localization",
    weight: 0,
    meta: {
      culture: "fr",
    },
    js: () => import("./localization/fr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.He",
    name: "Keyboard Shortcuts Hebrew Localization",
    weight: 0,
    meta: {
      culture: "he",
    },
    js: () => import("./localization/he.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Hr",
    name: "Keyboard Shortcuts Croatian Localization",
    weight: 0,
    meta: {
      culture: "hr",
    },
    js: () => import("./localization/hr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.It",
    name: "Keyboard Shortcuts Italian Localization",
    weight: 0,
    meta: {
      culture: "it",
    },
    js: () => import("./localization/it.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Ja",
    name: "Keyboard Shortcuts Japanese Localization",
    weight: 0,
    meta: {
      culture: "ja",
    },
    js: () => import("./localization/ja.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Ko",
    name: "Keyboard Shortcuts Korean Localization",
    weight: 0,
    meta: {
      culture: "ko",
    },
    js: () => import("./localization/ko.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Nb",
    name: "Keyboard Shortcuts Norwegian Bokmål Localization",
    weight: 0,
    meta: {
      culture: "nb",
    },
    js: () => import("./localization/nb.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Nl",
    name: "Keyboard Shortcuts Dutch Localization",
    weight: 0,
    meta: {
      culture: "nl",
    },
    js: () => import("./localization/nl.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Pl",
    name: "Keyboard Shortcuts Polish Localization",
    weight: 0,
    meta: {
      culture: "pl",
    },
    js: () => import("./localization/pl.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Pt",
    name: "Keyboard Shortcuts Portuguese Localization",
    weight: 0,
    meta: {
      culture: "pt",
    },
    js: () => import("./localization/pt.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.PtBr",
    name: "Keyboard Shortcuts Brazilian Portuguese Localization",
    weight: 0,
    meta: {
      culture: "pt-br",
    },
    js: () => import("./localization/pt-br.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Ro",
    name: "Keyboard Shortcuts Romanian Localization",
    weight: 0,
    meta: {
      culture: "ro",
    },
    js: () => import("./localization/ro.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Ru",
    name: "Keyboard Shortcuts Russian Localization",
    weight: 0,
    meta: {
      culture: "ru",
    },
    js: () => import("./localization/ru.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Sv",
    name: "Keyboard Shortcuts Swedish Localization",
    weight: 0,
    meta: {
      culture: "sv",
    },
    js: () => import("./localization/sv.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Tr",
    name: "Keyboard Shortcuts Turkish Localization",
    weight: 0,
    meta: {
      culture: "tr",
    },
    js: () => import("./localization/tr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Uk",
    name: "Keyboard Shortcuts Ukrainian Localization",
    weight: 0,
    meta: {
      culture: "uk",
    },
    js: () => import("./localization/uk.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Vi",
    name: "Keyboard Shortcuts Vietnamese Localization",
    weight: 0,
    meta: {
      culture: "vi",
    },
    js: () => import("./localization/vi.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.Zh",
    name: "Keyboard Shortcuts Chinese (Simplified) Localization",
    weight: 0,
    meta: {
      culture: "zh",
    },
    js: () => import("./localization/zh.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Shortcuts.Localization.ZhTw",
    name: "Keyboard Shortcuts Chinese (Traditional) Localization",
    weight: 0,
    meta: {
      culture: "zh-tw",
    },
    js: () => import("./localization/zh-tw.js"),
  },
];
