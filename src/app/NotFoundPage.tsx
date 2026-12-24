import { Link } from 'react-router-dom';
import { routePaths } from '@/config/routes';

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center gap-4 px-6">
      <p className="text-sm font-medium text-primary-700">Sanus Lara</p>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">Page not found</h1>
      <p className="max-w-prose text-neutral-600">The page you requested does not exist.</p>
      <Link className="rounded-md bg-primary-700 px-4 py-2 text-sm font-medium text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700" to={routePaths.home}>
        Return to application shell
      </Link>
    </main>
  );
}
