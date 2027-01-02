import type { ComponentDocs } from "../../component-docs.js";

export const docs = {
  Sidebar: {
    description:
      "The navigation of a site or an app with one area: the wordmark or a switcher at the head (`Sidebar.Brand`), search (`Sidebar.Search`) or a field that filters its pages (`Sidebar.Filter`) under it, and the pages in groups that fold (`Sidebar.Group`). The page people are on is brought into view. It can be hidden, resized or shown as icons alone. In a small window it leaves the page to itself, and `Sidebar.Trigger` in the page's header opens it over the page; without that button it stays beside the page.",
    props: {
      "aria-label": "Names the navigation for screen readers.",
      resizable: "Draggable right edge (232–280px), remembered.",
    },
  },
  "Sidebar.Provider": {
    description:
      "Holds the sidebar's state for everything inside it: whether it shows as a rail, is collapsed or peeks, and its width. Put it once around the sidebar and the page.",
    props: {
      children: "The sidebar and the page, and everything else that reads or changes the sidebar's state.",
      defaultRail: "Starts as a rail of icons instead of the full sidebar, until the person widens it.",
      hideBelow:
        "Hides the sidebar in windows narrower than this many pixels, until the person hides or shows it themselves. 0 keeps it in place in every window, for a picture of one.",
      shortcut: "Lets the [ key collapse and open the sidebar on screens 768px and wider, except while typing or in a dialog. On by default.",
      storageKey: "Remembers the rail, width, collapsed state and open groups in local storage under this key, so they survive a reload.",
    },
  },
  "Sidebar.Trigger": {
    description:
      "The button in the page's header that brings the sidebar back: in a small window it opens it over the page, in a wider one it stands there only while the sidebar is hidden.",
    props: {},
  },
} satisfies ComponentDocs;
