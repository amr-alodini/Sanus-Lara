import { createBrowserRouter } from 'react-router-dom';
import { App } from './App';
import { NotFoundPage } from './NotFoundPage';
import { routePaths } from '@/config/routes';

export const router = createBrowserRouter([
  { path: routePaths.home, element: <App /> },
  { path: '*', element: <NotFoundPage /> },
]);
