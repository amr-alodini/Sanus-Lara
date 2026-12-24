function readEnv(): { apiBaseUrl: string; useMocks: boolean } {
  const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
  const rawUseMocks = import.meta.env.VITE_USE_MOCKS ?? (import.meta.env.DEV ? 'true' : 'false');

  if (rawUseMocks !== 'true' && rawUseMocks !== 'false') {
    throw new Error('VITE_USE_MOCKS must be either "true" or "false".');
  }

  const useMocks = rawUseMocks === 'true';
  if (!useMocks && !apiBaseUrl) {
    throw new Error('VITE_API_BASE_URL is required when VITE_USE_MOCKS=false.');
  }

  return { apiBaseUrl, useMocks };
}

export const env = Object.freeze(readEnv());
