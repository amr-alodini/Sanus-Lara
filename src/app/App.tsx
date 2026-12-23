import { NavLink } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';
import { env } from '@/config/env';
import { routes } from './routes';

export function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-6 w-6 text-primary-600" aria-hidden />
            <span className="text-lg font-semibold tracking-tight">Sanus Lara</span>
          </div>
          <nav aria-label="Main">
            <ul className="flex items-center gap-1 text-sm">
              {routes.map((route) => (
                <li key={route.path}>
                  <NavLink
                    to={route.path}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2 transition-colors ${
                        isActive
                          ? 'bg-primary-50 font-medium text-primary-700'
                          : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                      }`
                    }
                  >
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Application shell
        </h1>
        <p className="mt-2 text-neutral-600">
          Phase 1 scaffolding. Application pages will be added in later phases.
        </p>
        <p className="mt-4 text-sm text-neutral-500">
          API base URL: <code className="rounded bg-neutral-100 px-1 py-0.5">{env.apiBaseUrl}</code>{' '}
          &middot; Mocks enabled: <code className="rounded bg-neutral-100 px-1 py-0.5">{String(env.useMocks)}</code>
        </p>
      </main>
    </div>
  );
}
