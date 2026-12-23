export interface AppRoute {
  path: string;
  label: string;
}

/**
 * Placeholder navigation entries for the shell only.
 * Real routes will be defined per page once the spec's pages are approved.
 */
export const routes: AppRoute[] = [
  { path: '/', label: 'Home' },
];
