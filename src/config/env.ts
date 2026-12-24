interface AppEnvironment {
  apiBaseUrl: string;
  useMocks: boolean;
}

function parseUseMocks(value: string | undefined): boolean {
  if (value === undefined || value === '') return true;
  if (value === 'true') return true;
  if (value === 'false') return false;

  throw new Error('VITE_USE_MOCKS must be either "true" or "false".');
}

function readEnvironment(): AppEnvironment {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';
  const useMocks = parseUseMocks(import.meta.env.VITE_USE_MOCKS);

  if (apiBaseUrl && !URL.canParse(apiBaseUrl)) {
    throw new Error('VITE_API_BASE_URL must be a valid absolute URL when provided.');
  }

  if (import.meta.env.PROD && !useMocks && !apiBaseUrl) {
    throw new Error('VITE_API_BASE_URL is required in production when VITE_USE_MOCKS is false.');
  }

  return { apiBaseUrl, useMocks };
}

export const env = Object.freeze(readEnvironment());
