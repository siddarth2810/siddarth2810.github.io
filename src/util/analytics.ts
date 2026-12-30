import { POSTHOG_KEY, POSTHOG_REGION } from "../constants/analytics";

declare global {
  interface Window {
    posthog?: {
      init: (key: string, options: Record<string, unknown>) => void;
      capture: (event: string) => void;
    };
  }
}

let lastPath: string | undefined;

/** The first page can report twice (script load, then page load), so skip repeats. */
const capturePageview = () => {
  if (window.location.pathname === lastPath) return;
  lastPath = window.location.pathname;
  window.posthog?.capture("$pageview");
};

/**
 * Count visitors and page views with PostHog, and nothing else: no clicks,
 * recordings, surveys or profiles, so each page view is one event. Runs only
 * on the deployed site. Astro's view transitions bypass PostHog's own navigation
 * tracking, so each `astro:page-load` sends the page view.
 */
export const setupAnalytics = () => {
  if (!POSTHOG_KEY || !import.meta.env.PROD) return;
  if (window.location.hostname === "localhost") return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://${POSTHOG_REGION}-assets.i.posthog.com/static/array.js`;
  script.onload = () => {
    window.posthog?.init(POSTHOG_KEY, {
      api_host: `https://${POSTHOG_REGION}.i.posthog.com`,
      capture_pageview: false,
      capture_pageleave: false,
      autocapture: false,
      capture_heatmaps: false,
      capture_dead_clicks: false,
      capture_performance: false,
      capture_exceptions: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      person_profiles: "never",
      persistence: "localStorage",
    });
    capturePageview();
    document.addEventListener("astro:page-load", capturePageview);
  };
  document.head.append(script);
};
