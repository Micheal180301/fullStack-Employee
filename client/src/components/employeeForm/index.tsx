import type { Employee } from '@prisma/client';
import { Card, Form, Space } from 'antd';

import CustomInput from '../custom-input';
import ErrorMessage from '../error-message';
import CustomButton from '../custom-button';

type Props<T> = {
  // T это тип аргументов но в место того чтобы его писать можно просто везде написать Employee
  onFinish: (value: T) => void; // функция котроая ни чего не возвращает
  btnText: string;
  title: string;
  error?: string;
  employee?: T;
};

const EmployeeForm = ({
  onFinish,
  title,
  btnText,
  error,
  employee,
}: Props<Employee>) => {
  // вот как раз сдесь мы и прокидваем Emploee в место T(тоесть это грубоговоря аргумент для пропсов)
  return (
    <Card title={title} style={{ width: '30rem' }}>
      <Form onFinish={onFinish} name="employee-form" initialValues={employee}>
        <CustomInput type="text" name="firstName" placeholder="Имя" />
        <CustomInput type="text" name="lastName" placeholder="Фамилия" />
        <CustomInput type="number" name="age" placeholder="Возраст" />
        <CustomInput type="text" name="address" placeholder="Адрес" />
        <Space>
          <ErrorMessage message={error} />
          <CustomButton htmlType="submit">{btnText}</CustomButton>
        </Space>
      </Form>
    </Card>
  );
};

export default EmployeeForm;
