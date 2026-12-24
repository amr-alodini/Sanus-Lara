import { env } from '@/config/env';
import { apiServices } from './api-services';
import { mockServices } from './mock-services';
export type { ServiceBundle } from './contracts';
export const services = env.useMocks ? mockServices : apiServices;
