import { navigationRoutes } from '@/config/routes';

export type AppRoute = (typeof navigationRoutes)[number];
export const routes: readonly AppRoute[] = navigationRoutes;
