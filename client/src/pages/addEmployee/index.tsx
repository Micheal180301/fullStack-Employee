import { useEffect, useState } from 'react';
import { Row } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import type { Employee } from '@prisma/client';

import Layout from '../../components/layout';
import EmployeeForm from '../../components/employeeForm';

import { selectUser } from '../../features/auth/authSlice';
import { useAddEmployeeMutation } from '../../app/services/employees';

import { Paths } from '../../paths';
import { isErrorWithMessage } from '../../utils/is-error-with-messge';

const AddEmplyee = () => {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const [addEmployee] = useAddEmployeeMutation();

  useEffect(() => {
    if (!user) {
      navigate(`${Paths.login}`);
    }
  }, [user, navigate]);

  const addEmployeeHandler = async (data: Employee) => {
    try {
      await addEmployee(data).unwrap();

      navigate(`${Paths.status}/created`);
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
        <EmployeeForm
          title="Добавить сотрудника"
          btnText="Добавить"
          onFinish={addEmployeeHandler}
          error={error}
        />
      </Row>
    </Layout>
  );
};

export default AddEmplyee;
