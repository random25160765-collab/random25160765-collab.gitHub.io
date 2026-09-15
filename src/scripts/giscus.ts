/**
 * Mounts the giscus comment iframe and keeps its theme in sync with the site.
 *
 * Loaded by `src/components/Comments.astro`, which only renders the container when
 * `features.comments` is enabled in `astro-paper.config.ts`.
 */

// Keeps this file a module, so its top-level bindings stay out of global scope.
export {};

const GISCUS_ORIGIN = "https://giscus.app";
const DARK = "dark";
const LIGHT = "light";

type GiscusConfig = {
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: string;
  strict: string;
  reactionsEnabled: string;
  emitMetadata: string;
  inputPosition: string;
  loading: string;
  theme: string;
  lang: string;
};

function getContainer(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[data-giscus]");
}

function readConfig(container: HTMLElement): GiscusConfig | null {
  const raw = container.dataset.giscus;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as GiscusConfig;
  } catch {
    // Malformed attribute — nothing sensible to render.
    return null;
  }
}

/** A pinned theme wins; otherwise mirror `data-theme` on <html>. */
function getTheme(cfg: GiscusConfig): string {
  if (cfg.theme) return cfg.theme;
  return document.documentElement.getAttribute("data-theme") === DARK
    ? DARK
    : LIGHT;
}

function applyTheme(cfg: GiscusConfig): void {
  const frame = getContainer()?.querySelector<HTMLIFrameElement>(
    "iframe.giscus-frame"
  );
  frame?.contentWindow?.postMessage(
    { giscus: { setConfig: { theme: getTheme(cfg) } } },
    GISCUS_ORIGIN
  );
}

/** Idempotent: creates the iframe on first call, rethemes it afterwards. */
function mount(): void {
  const container = getContainer();
  if (!container) return;

  const cfg = readConfig(container);
  if (!cfg) return;

  // The client script appends the iframe asynchronously, so an existing-iframe
  // check alone would let a second call inject a duplicate. New pages get a new
  // container, which carries no flag.
  if (container.dataset.giscusMounted) {
    applyTheme(cfg);
    return;
  }
  container.dataset.giscusMounted = "true";

  const attributes: Record<string, string> = {
    "data-repo": cfg.repo,
    "data-repo-id": cfg.repoId,
    "data-category": cfg.category,
    "data-category-id": cfg.categoryId,
    "data-mapping": cfg.mapping,
    "data-strict": cfg.strict,
    "data-reactions-enabled": cfg.reactionsEnabled,
    "data-emit-metadata": cfg.emitMetadata,
    "data-input-position": cfg.inputPosition,
    "data-loading": cfg.loading,
    "data-lang": cfg.lang,
    "data-theme": getTheme(cfg),
  };

  // The client script mounts into its parent element.
  const script = document.createElement("script");
  script.src = `${GISCUS_ORIGIN}/client.js`;
  script.async = true;
  script.crossOrigin = "anonymous";
  for (const [key, value] of Object.entries(attributes)) {
    if (value) script.setAttribute(key, value);
  }
  container.appendChild(script);
}

// Bundled scripts are deferred, but stay safe if execution ever moves earlier.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mount);
} else {
  mount();
}

// Bind once, then re-mount after each View Transitions navigation.
// The module may be re-executed per navigation, hence the global flag.
const globalFlags = window as unknown as { __giscusBound?: boolean };

if (!globalFlags.__giscusBound) {
  globalFlags.__giscusBound = true;

  document.addEventListener("astro:after-swap", mount);

  // theme.ts keeps `data-theme` on <html> in sync with the toggle click, the OS
  // preference and navigation, so watching that single attribute is enough.
  new MutationObserver(() => {
    const container = getContainer();
    const cfg = container && readConfig(container);
    if (cfg) applyTheme(cfg);
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
}
