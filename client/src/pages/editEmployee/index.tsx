import { Row } from 'antd';
import Layout from '../../components/layout/index';
import EmployeeForm from '../../components/employeeForm';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import {
  useEditEmployeeMutation,
  useGetEmployeeQuery,
} from '../../app/services/employees';
import type { Employee } from '@prisma/client';
import { Paths } from '../../paths';
import { isErrorWithMessage } from '../../utils/is-error-with-messge';

const EditEmployee = () => {
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const [error, setError] = useState('');
  const { data, isLoading } = useGetEmployeeQuery(params.id || '');
  const [editEmployee] = useEditEmployeeMutation();

  if (isLoading) {
    return <span>Загрузка</span>;
  }

  const editEmployeeHandler = async (employee: Employee) => {
    try {
      const editedEmployee = {
        ...data,
        ...employee,
      };
      await editEmployee(editedEmployee).unwrap();
      navigate(`${Paths.status}/updated`);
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
          title="Редактировать данные сотрудника"
          btnText="Редактировать"
          error={error}
          employee={data}
          onFinish={editEmployeeHandler}
        />
      </Row>
    </Layout>
  );
};

export default EditEmployee;
