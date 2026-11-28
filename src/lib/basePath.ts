/**
 * Base path the app is served from. Empty locally; `/product-catalog-app` on
 * GitHub Pages (injected at build time by next.config.mjs).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a path inside /public so it resolves under the configured basePath. */
export const withBasePath = (path: string) => `${BASE_PATH}${path}`;

export const PLACEHOLDER_IMAGE = withBasePath("/images/placeholder.svg");
