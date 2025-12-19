import { PlusCircleOutlined } from '@ant-design/icons';
import { Table } from 'antd';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import type { ColumnsType } from 'antd/es/table';
import type { Employee } from '@prisma/client';

import { selectUser } from '../../features/auth/authSlice';
import { useGetAllEmployeesQuery } from '../../app/services/employees';

import CustomButton from '../../components/custom-button';
import Layout from '../../components/layout';

import { Paths } from '../../paths';

const columns: ColumnsType<Employee> = [
  {
    title: 'Имя',
    dataIndex: 'firstName',
    key: 'firstName',
  },
  {
    title: 'Возраст',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Адрес',
    dataIndex: 'address',
    key: 'address',
  },
];

const Employees = () => {
  const { data, isLoading } = useGetAllEmployeesQuery();
  const user = useSelector(selectUser);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate(`${Paths.login}`);
    }
  }, [navigate, user]);

  const addEmployeeHandler = () => {
    navigate(Paths.employeeAdd);
  };

  return (
    <Layout>
      <CustomButton
        type="primary"
        onClick={addEmployeeHandler}
        icon={<PlusCircleOutlined />}
      >
        Добавить
      </CustomButton>
      <Table
        loading={isLoading}
        dataSource={data}
        pagination={false}
        columns={columns}
        rowKey={(employee) => employee.id}
        onRow={(employee) => {
          return {
            onClick: () => navigate(`${Paths.employee}/${employee.id}`),
          };
        }}
      />
    </Layout>
  );
};

export default Employees;
