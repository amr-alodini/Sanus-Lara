type MocksFlag = boolean;

function readEnv(): {
  apiBaseUrl: string;
  useMocks: MocksFlag;
} {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? '/api';
  const useMocks = (import.meta.env.VITE_USE_MOCKS ?? 'true') === 'true';

  return {
    apiBaseUrl,
    useMocks,
  };
}

export const env = Object.freeze(readEnv());
