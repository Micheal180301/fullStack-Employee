import { Card, Form, Row, Space, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import { Paths } from '../../paths';

import CustomInput from '../../components/custom-input/index';
import Layout from '../../components/layout';
import PasswordInput from '../../components/password-inpute';
import CustomButton from '../../components/custom-button';
import ErrorMessage from '../../components/error-message';

import { useLoginMutation, type UserData } from '../../app/services/auth';
import { isErrorWithMessage } from '../../utils/is-error-with-messge';

const Login = () => {
  const [LoginUser, LoginUserResult] = useLoginMutation(); // это наш касто хук. LoginUser, LoginUserResult это функции первая вызывает запрос, вторая принимает результат
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const login = async (data: UserData) => {
    try {
      await LoginUser(data).unwrap(); //обращаемся к нашему серверу(тоесть через фаил auth.ts обращаемся). .unwrap()(это что то вроде JSON.parse) произайдет когда придет ответ
      navigate(Paths.home);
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
        <Card title="Войдите" style={{ width: '30rem' }}>
          <Form onFinish={login}>
            <CustomInput
              type="email"
              name="email"
              placeholder="Введите email"
            />
            <PasswordInput name="password" placeholder="Введите пароль" />

            <CustomButton type="primary" htmlType="submit">
              Войти
            </CustomButton>
          </Form>
          <Space direction="vertical" size="large">
            <Typography.Text>
              Нет аккаунта? <Link to={Paths.register}>Зарегестрироваться</Link>
            </Typography.Text>
            <ErrorMessage message={error} />
          </Space>
        </Card>
      </Row>
    </Layout>
  );
};

export default Login;
