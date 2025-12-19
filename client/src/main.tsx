import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ConfigProvider, theme } from 'antd';

import { store } from './app/store.ts';

import { Paths } from './paths';

import Auth from './features/auth/auth.tsx';

import Login from './pages/login/index.tsx';
import Register from './pages/register/index.tsx';
import Employees from './pages/employees/index.tsx';
import Employee from './pages/employee/index.tsx';
import AddEmplyee from './pages/addEmployee/index.tsx';
import Status from './pages/status/index.tsx';
import EditEmployee from './pages/editEmployee/index.tsx';

import './index.css';

const router = createBrowserRouter([
  {
    path: Paths.home,
    element: <Employees />,
  },
  {
    path: `${Paths.employee}/:id`,
    element: <Employee />,
  },
  {
    path: `${Paths.employeeEdit}/:id`,
    element: <EditEmployee />,
  },
  {
    path: Paths.employeeAdd,
    element: <AddEmplyee />,
  },
  {
    path: `${Paths.status}/:status`,
    element: <Status />,
  },
  {
    path: Paths.login,
    element: <Login />,
  },
  {
    path: Paths.register,
    element: <Register />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
        <Auth>
          <RouterProvider router={router} />
        </Auth>
      </ConfigProvider>
    </Provider>
  </StrictMode>
);
