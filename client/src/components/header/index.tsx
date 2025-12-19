import { Layout, Space, Typography } from 'antd';
import {
  LoginOutlined,
  LogoutOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import CustomButton from '../custom-button';

import { logout, selectUser } from '../../features/auth/authSlice';
import { logout as logoutEmploees } from '../../features/employees/employeesSlice';

import { Paths } from '../../paths';

import styles from './index.module.css';

const Header = () => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const logOutHandler = () => {
    dispatch(logout());
    dispatch(logoutEmploees());
    localStorage.removeItem('token');
    navigate(`${Paths.login}`);
  };

  return (
    <Layout.Header className={styles.header}>
      <Space>
        <TeamOutlined className={styles.teamIcons} />
        <Link to={Paths.home}>
          <CustomButton type="ghost">
            <Typography.Title level={1}>Сотрудники</Typography.Title>
          </CustomButton>
        </Link>
      </Space>
      <Space>
        {user && (
          <CustomButton
            type="ghost"
            icon={<LogoutOutlined />}
            onClick={logOutHandler}
          >
            Выйти
          </CustomButton>
        )}
        {!user && (
          <Link to={Paths.register}>
            <CustomButton type="ghost" icon={<UserOutlined />}>
              Зарегестрироваться
            </CustomButton>
          </Link>
        )}
        {!user && (
          <Link to={Paths.login}>
            <CustomButton type="ghost" icon={<LoginOutlined />}>
              Войти
            </CustomButton>
          </Link>
        )}
      </Space>
    </Layout.Header>
  );
};

export default Header;
