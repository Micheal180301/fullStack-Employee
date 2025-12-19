import { Card, Form, Row, Space, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';

import { Paths } from '../../paths';
import CustomInput from '../../components/custom-input/index';
import Layout from '../../components/layout';
import PasswordInput from '../../components/password-inpute';
import CustomButton from '../../components/custom-button';
import { useSelector } from 'react-redux';
import { selectUser } from '../../features/auth/authSlice';
import { useState } from 'react';
import { useRegisterMutation } from '../../app/services/auth';
import type { User } from '@prisma/client';
import { isErrorWithMessage } from '../../utils/is-error-with-messge';
import ErrorMessage from '../../components/error-message';

type RegisterData = Omit<User, 'id'> & { confirmPassword: string }; // убрали id добавили новое поле

const Register = () => {
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const [error, setError] = useState('');
  const [registorUser] = useRegisterMutation();

  const register = async (data: RegisterData) => {
    try {
      await registorUser(data).unwrap();
      navigate(`${Paths.home}`);
    } catch (error) {
      const isError = isErrorWithMessage(error);
      if (isError) {
        setError(error.data.message);
      } else {
        setError('Неизвестная ошибка');
      }
    }
  };
  return (
    <Layout>
      <Row align="middle" justify="center">
        <Card title="Регистрация" style={{ width: '30rem' }}>
          <Form onFinish={register}>
            <CustomInput type="text" name="name" placeholder="Введите имя" />
            <CustomInput
              type="email"
              name="email"
              placeholder="Введите email"
            />
            <PasswordInput name="password" placeholder="Введите пароль" />
            <PasswordInput
              name="confirmPassword"
              placeholder="Повторите пароль"
            />

            <CustomButton type="primary" htmlType="submit">
              Зарегестрироваться
            </CustomButton>
          </Form>
          <Space direction="vertical" size="large">
            <Typography.Text>
              Есть аккаунт? <Link to={Paths.login}>Войти!</Link>
            </Typography.Text>
            <ErrorMessage message={error} />
          </Space>
        </Card>
      </Row>
    </Layout>
  );
};

export default Register;
