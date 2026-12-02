/**
 * The nav, every route header, the demo links, and the README status table all
 * read from here, so a doc page and its implementation status are described
 * exactly once.
 *
 * Groups mirror the sidebar at
 * https://docs.copilotkit.ai/angular/ag2 as of DOC_SYNC_DATE. The
 * last doc page covers four topics at once; it is split into four routes here,
 * which all point back at the same `docPath`.
 */

export const DOC_SYNC_DATE = '2026-08-31';
export const DOCS_ROOT = 'https://docs.copilotkit.ai/angular/agent-spec';

/**
 * working   — implemented and exercisable against the local stack.
 * partial   — implemented, but something outside this repo limits it
 *             (a premium license, a runtime capability this repo does not run).
 * reference — intentionally not a live feature; notes surface only.
 * broken    — implemented but currently failing.
 */
export type RouteStatus =
  | 'working'
  | 'partial'
  | 'reference'
  | 'broken'
  | 'not-started';

export interface RouteMeta {
  /** App route path. */
  path: string;
  /** Nav label. */
  title: string;
  /** Doc page this route tests, relative to docs.copilotkit.ai. */
  docPath: string;
  /** One-line description in our own words. */
  summary: string;
  status: RouteStatus;
  /** Shown in the route header when the status is not plain "working". */
  statusNote?: string;
  /** Feature requires a CopilotKit Enterprise Intelligence license. */
  premium?: boolean;
  /**
   * This route owns a live interactive surface, which lives at `<path>/demo`
   * rather than on the page itself. The doc route keeps the explanation and the
   * source; the demo route is chrome-free so it can be screen-recorded alone.
   */
  hasDemo?: boolean;
}

/** Where a route's interactive demo lives, if it has one. */
export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === '/' ? '/demo' : `${route.path}/demo`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

export const NAV: NavGroup[] = [
  {
    title: 'Getting Started',
    routes: [
      {
        path: '/',
        title: 'Introduction',
        docPath: '/angular/agent-spec',
        summary:
          'What this harness covers and how the three processes fit together.',
        status: 'reference',
        statusNote: 'Landing page — orientation and a live connection check.',
      },
      {
        path: '/quickstart',
        hasDemo: true,
        title: 'Quickstart',
        docPath: '/angular/agent-spec',
        summary:
          'The smallest end-to-end path: an HttpAgent in Copilot Runtime pointed at the AG2 AGUIStream endpoint, provideCopilotKit, and one copilot-chat.',
        status: 'working',
        statusNote:
          'The Angular half of the page is complete. Its backend step is not: the page ships the literal comment "setup skipped: agent-setup is not bundled for ag2" where the AG2 server should be. See Known issues.',
      },
    ],
  },
  {
    title: 'Guides',
    routes: [
      // HARNESS: Agent Spec Shared State / HITL / interrupts / WebMCP / Agent Spec pages (2026-11-18).
      { path: '/shared-state', hasDemo: true, title: 'Shared State', docPath: '/angular/agent-spec/shared-state', summary: 'injectAgentStore read + agent.setState write.', status: 'working' },
      { path: '/agent-readonly', hasDemo: true, title: 'Agent Read-Only Context', docPath: '/angular/agent-spec/shared-state/agent-readonly', summary: 'connectAgentContext and CopilotKitAgentContext.', status: 'working' },
      { path: '/human-in-the-loop', hasDemo: true, title: 'HITL Overview', docPath: '/angular/agent-spec/human-in-the-loop', summary: 'registerHumanInTheLoop decision tool.', status: 'working' },
      { path: '/use-interrupt', hasDemo: true, title: 'Pausing the Agent for Input', docPath: '/angular/agent-spec/human-in-the-loop/useInterrupt', summary: 'injectInterrupt typed controller.', status: 'working' },
      { path: '/headless-interrupts', hasDemo: true, title: 'Headless Interrupts', docPath: '/angular/agent-spec/human-in-the-loop/headless', summary: 'store().interruptController.', status: 'working' },
      { path: '/langgraph', hasDemo: true, title: 'Agent Spec LangGraph', docPath: '/angular/agent-spec/langgraph', summary: 'backend/app.py with runtime="langgraph".', status: 'working' },
      { path: '/wayflow', hasDemo: true, title: 'Agent Spec WayFlow', docPath: '/angular/agent-spec/wayflow', summary: 'backend/app.py with runtime="wayflow".', status: 'working' },
      { path: '/webmcp', hasDemo: true, title: 'WebMCP', docPath: '/angular/agent-spec/webmcp', summary: 'registerFrontendTool with webmcp.', status: 'working' },
    ],
  },
  // HARNESS: Agent Spec Angular chat UI / threads pages (2026-11-18).
  {
    title: 'Chat UI, threads',
    routes: [
      { path: '/prebuilt-components', hasDemo: true, title: 'Prebuilt Components', docPath: '/angular/agent-spec/prebuilt-components', summary: 'Prebuilt Components page, verbatim.', status: 'not-started' },
      { path: '/multimodal-attachments', hasDemo: true, title: 'Multimodal Attachments', docPath: '/angular/agent-spec/multimodal-attachments', summary: 'Multimodal Attachments page, verbatim.', status: 'not-started' },
      { path: '/voice', hasDemo: true, title: 'Voice', docPath: '/angular/agent-spec/voice', summary: 'Voice page, verbatim.', status: 'not-started' },
      { path: '/clf-css', hasDemo: true, title: 'CSS Customization', docPath: '/angular/agent-spec/custom-look-and-feel/css', summary: 'CSS Customization page, verbatim.', status: 'not-started' },
      { path: '/clf-slots', hasDemo: true, title: 'Slots', docPath: '/angular/agent-spec/custom-look-and-feel/slots', summary: 'Slots page, verbatim.', status: 'not-started' },
      { path: '/clf-headless-ui', hasDemo: true, title: 'Headless UI', docPath: '/angular/agent-spec/custom-look-and-feel/headless-ui', summary: 'Headless UI page, verbatim.', status: 'not-started' },
      { path: '/threads-drawer', hasDemo: true, title: 'Threads Drawer', docPath: '/angular/agent-spec/prebuilt-components/copilot-threads-drawer', summary: 'Threads Drawer page, verbatim.', status: 'not-started' },
      { path: '/headless-threads', hasDemo: true, title: 'Headless Threads', docPath: '/angular/agent-spec/headless-threads', summary: 'Headless Threads page, verbatim.', status: 'not-started' },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `https://docs.copilotkit.ai${route.docPath}`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: 'Working',
  partial: 'Partial',
  reference: 'Reference',
  broken: 'Broken',
  'not-started': 'Not started',
};
