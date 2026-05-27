import { createBrowserRouter } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Registration from '../pages/Registration';
import Terms from '../pages/Terms';
import Contact from '../pages/Contact';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      { index: true, element: <Registration /> },
      { path: 'terms', element: <Terms /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
]);

export default router;
