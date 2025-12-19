import { useSelector } from 'react-redux';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Descriptions, Divider, Modal, Space } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

import { selectUser } from '../../features/auth/authSlice';

import { Paths } from '../../paths';

import {
  useGetEmployeeQuery,
  useRemoveEmployeeMutation,
} from '../../app/services/employees';

import { isErrorWithMessage } from '../../utils/is-error-with-messge';

import Layout from '../../components/layout';
import CustomButton from '../../components/custom-button';
import ErrorMessage from '../../components/error-message';

const Employee = () => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const params = useParams<{ id: string }>();
  const [isModelOpen, setIsModelOpen] = useState(false);
  const { data, isLoading } = useGetEmployeeQuery(params.id || '');
  const [removeEmployee] = useRemoveEmployeeMutation();

  useEffect(() => {
    if (!user) {
      navigate(`${Paths.login}`);
    }
  }, [navigate, user]);

  if (isLoading) {
    return <span>загрузка</span>;
  }

  if (!data) {
    return <Navigate to={`${Paths.home}`} />; // тоже самое что и просто navigate(`${Paths.home}`)
  }

  const showModalHandler = () => {
    setIsModelOpen(true);
  };
  const hideModalHandler = () => {
    setIsModelOpen(false);
  };

  const deleteEmployeeHandler = async () => {
    setIsModelOpen(false);
    try {
      await removeEmployee(data.id).unwrap();
      navigate(`${Paths.status}/deleted`);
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
      <Descriptions title="Информация о сотруднике" bordered={true}>
        <Descriptions.Item
          label="Имя"
          span={3}
        >{`${data.firstName} ${data.lastName}`}</Descriptions.Item>
        <Descriptions.Item
          label="Возраст"
          span={3}
        >{`${data.age} `}</Descriptions.Item>
        <Descriptions.Item
          label="Адрес"
          span={3}
        >{`${data.address} `}</Descriptions.Item>
      </Descriptions>
      {/* Если id usera совпадает c id того usera котрый создал этого сотрудника */}
      {user?.id === data.userId && (
        <>
          <Divider orientation="left">Действия</Divider>
          <Space>
            <Link to={`${Paths.employeeEdit}/${data.id}`}>
              <CustomButton
                type="default"
                shape="round"
                icon={<EditOutlined />}
              >
                Редактировать
              </CustomButton>
            </Link>
            <CustomButton
              shape="round"
              danger
              onClick={showModalHandler}
              icon={<DeleteOutlined />}
            >
              Удалить
            </CustomButton>
          </Space>
        </>
      )}
      <ErrorMessage message={error} />
      <Modal
        title="Подтвердите удалеение"
        open={isModelOpen}
        onOk={deleteEmployeeHandler}
        onCancel={hideModalHandler}
        okText="Подтвердить"
        cancelText="Отменить"
      >
        Вы действительно хотите удалить Сотрудника?
      </Modal>
    </Layout>
  );
};

export default Employee;
