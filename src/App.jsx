import { createBrowserRouter, RouterProvider } from 'react-router';
import Layout from './Layout';
import HomePage from './Home';
import Products from './product';
import AboutPage from './about';

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <HomePage />
        },
        {
          path: '/products',
          element: <Products />
        },
        {
          path: '/about',
          element: <AboutPage />
        }
      ]
    }
  ]);
  return <RouterProvider router={router} />;
};

export default App;