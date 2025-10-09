import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home'
import MainLayout from '../Layouts/MainLayout';
import NotFound from '../Pages/Not-Found';
import Apps from '../Pages/App/Apps';
import Installation from '../Pages/Installation';
import AppDetails from '../Pages/App/AppDetails';


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/app",
        element: <Apps />,
      },
      {
        path: "/app/:id",
        element: <AppDetails />,
      },
      {
        path: "/installation",
        element: <Installation />,
      },
    ]
  },
]);
export default router