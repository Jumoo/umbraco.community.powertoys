import {
  TASKS_PERMISSION_ENTITY_TYPE,
  TASKS_PERMISSION_MANAGE_GLOBAL,
  TASKS_PERMISSION_MANAGE_REVIEWS,
  TASKS_PERMISSION_VIEW_ALL,
  TASKS_POWER_TOY_ALIAS,
} from "./constants.js";

const permission = (verb: string, key: string, weight: number): UmbExtensionManifest => ({
  type: "entityUserPermission",
  alias: `${verb}.Permission`,
  name: `Tasks ${key} Permission`,
  weight,
  forEntityTypes: [TASKS_PERMISSION_ENTITY_TYPE],
  meta: {
    verbs: [verb],
    label: `#powerToysTasks_permission${key}`,
    description: `#powerToysTasks_permission${key}Description`,
  },
});

export const manifests: Array<UmbExtensionManifest> = [
  {
    type: "powerToy",
    alias: TASKS_POWER_TOY_ALIAS,
    name: "Tasks Power Toy",
    // Next to BackChat (10), at the end of the dashboard
    weight: 5,
    meta: {
      label: "Tasks",
      description: "To-do lists for each page and for the whole site, from the backoffice header.",
      icon: "icon-checkbox",
      modal: {
        element: () => import("./settings/tasks-settings-modal.element.js"),
        savable: true,
      },
    },
  },
  // Always registered, but it only asks for the hub connection while the power toy is on
  {
    type: "globalContext",
    alias: "PowerToys.Tasks.Context",
    name: "Tasks Context",
    api: () => import("./tasks.context.js"),
  },
  {
    type: "headerApp",
    alias: "PowerToys.Tasks.HeaderApp",
    name: "Tasks Header App",
    element: () => import("./header/tasks-header.element.js"),
    weight: 18,
    meta: {
      label: "#powerToysTasks_tasks",
      icon: "icon-checkbox",
      path: "tasks",
    },
    conditions: [{ alias: "PowerToys.Condition.PowerToyEnabled", match: TASKS_POWER_TOY_ALIAS }],
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.En",
    name: "Tasks English Localization",
    weight: 0,
    meta: {
      culture: "en",
    },
    js: () => import("./localization/en.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Ar",
    name: "Tasks Arabic Localization",
    weight: 0,
    meta: {
      culture: "ar",
    },
    js: () => import("./localization/ar.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Bs",
    name: "Tasks Bosnian Localization",
    weight: 0,
    meta: {
      culture: "bs",
    },
    js: () => import("./localization/bs.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Cs",
    name: "Tasks Czech Localization",
    weight: 0,
    meta: {
      culture: "cs",
    },
    js: () => import("./localization/cs.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Cy",
    name: "Tasks Welsh Localization",
    weight: 0,
    meta: {
      culture: "cy",
    },
    js: () => import("./localization/cy.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Da",
    name: "Tasks Danish Localization",
    weight: 0,
    meta: {
      culture: "da",
    },
    js: () => import("./localization/da.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.De",
    name: "Tasks German Localization",
    weight: 0,
    meta: {
      culture: "de",
    },
    js: () => import("./localization/de.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Es",
    name: "Tasks Spanish Localization",
    weight: 0,
    meta: {
      culture: "es",
    },
    js: () => import("./localization/es.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Fr",
    name: "Tasks French Localization",
    weight: 0,
    meta: {
      culture: "fr",
    },
    js: () => import("./localization/fr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.He",
    name: "Tasks Hebrew Localization",
    weight: 0,
    meta: {
      culture: "he",
    },
    js: () => import("./localization/he.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Hr",
    name: "Tasks Croatian Localization",
    weight: 0,
    meta: {
      culture: "hr",
    },
    js: () => import("./localization/hr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.It",
    name: "Tasks Italian Localization",
    weight: 0,
    meta: {
      culture: "it",
    },
    js: () => import("./localization/it.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Ja",
    name: "Tasks Japanese Localization",
    weight: 0,
    meta: {
      culture: "ja",
    },
    js: () => import("./localization/ja.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Ko",
    name: "Tasks Korean Localization",
    weight: 0,
    meta: {
      culture: "ko",
    },
    js: () => import("./localization/ko.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Nb",
    name: "Tasks Norwegian Bokmål Localization",
    weight: 0,
    meta: {
      culture: "nb",
    },
    js: () => import("./localization/nb.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Nl",
    name: "Tasks Dutch Localization",
    weight: 0,
    meta: {
      culture: "nl",
    },
    js: () => import("./localization/nl.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Pl",
    name: "Tasks Polish Localization",
    weight: 0,
    meta: {
      culture: "pl",
    },
    js: () => import("./localization/pl.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Pt",
    name: "Tasks Portuguese Localization",
    weight: 0,
    meta: {
      culture: "pt",
    },
    js: () => import("./localization/pt.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.PtBr",
    name: "Tasks Brazilian Portuguese Localization",
    weight: 0,
    meta: {
      culture: "pt-br",
    },
    js: () => import("./localization/pt-br.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Ro",
    name: "Tasks Romanian Localization",
    weight: 0,
    meta: {
      culture: "ro",
    },
    js: () => import("./localization/ro.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Ru",
    name: "Tasks Russian Localization",
    weight: 0,
    meta: {
      culture: "ru",
    },
    js: () => import("./localization/ru.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Sv",
    name: "Tasks Swedish Localization",
    weight: 0,
    meta: {
      culture: "sv",
    },
    js: () => import("./localization/sv.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Tr",
    name: "Tasks Turkish Localization",
    weight: 0,
    meta: {
      culture: "tr",
    },
    js: () => import("./localization/tr.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Uk",
    name: "Tasks Ukrainian Localization",
    weight: 0,
    meta: {
      culture: "uk",
    },
    js: () => import("./localization/uk.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Vi",
    name: "Tasks Vietnamese Localization",
    weight: 0,
    meta: {
      culture: "vi",
    },
    js: () => import("./localization/vi.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.Zh",
    name: "Tasks Chinese (Simplified) Localization",
    weight: 0,
    meta: {
      culture: "zh",
    },
    js: () => import("./localization/zh.js"),
  },
  {
    type: "localization",
    alias: "PowerToys.Tasks.Localization.ZhTw",
    name: "Tasks Chinese (Traditional) Localization",
    weight: 0,
    meta: {
      culture: "zh-tw",
    },
    js: () => import("./localization/zh-tw.js"),
  },
  // In the user group editor whether or not the power toy is on, so groups can be set up first
  permission(TASKS_PERMISSION_MANAGE_GLOBAL, "ManageGlobal", 300),
  permission(TASKS_PERMISSION_VIEW_ALL, "ViewAll", 200),
  permission(TASKS_PERMISSION_MANAGE_REVIEWS, "ManageReviews", 100),
  // Content reviews, part of Tasks
  {
    type: "condition",
    alias: "PowerToys.Condition.ReviewsEnabled",
    name: "Content Reviews Enabled Condition",
    api: () => import("./reviews/reviews-enabled.condition.js"),
  },
  // The review rules screen, in Settings while reviews are on, for users allowed to manage them
  {
    type: "dashboard",
    alias: "PowerToys.Tasks.Dashboard.ReviewRules",
    name: "Review Rules Dashboard",
    element: () => import("./reviews/review-rules-dashboard.element.js"),
    weight: -10,
    meta: {
      label: "#powerToysTasks_reviewRules",
      pathname: "review-rules",
    },
    conditions: [
      { alias: "Umb.Condition.SectionAlias", match: "Umb.Section.Settings" },
      { alias: "PowerToys.Condition.ReviewsEnabled" },
      { alias: "PowerToys.Condition.UserPermission", match: TASKS_PERMISSION_MANAGE_REVIEWS },
    ],
  },
];
