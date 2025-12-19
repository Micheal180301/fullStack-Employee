import { Form, Input } from 'antd';
// import { NamePath } from 'antd';

import style from './index.module.css';

// import { resolve } from 'path';

type NamePath = string | number | (string | number)[];
type Props = {
  name: string;
  placeholder: string;
  dependencies?: NamePath[]; // string | number | InternalNamePath;
};

const PasswordInput = ({ name, placeholder, dependencies }: Props) => {
  return (
    <Form.Item
      name={name}
      dependencies={dependencies}
      hasFeedback={true}
      //   валидация
      rules={[
        { required: true, message: 'Обязательное поле' },
        ({ getFieldValue }) => ({
          validator(_, value) {
            if (!value) {
              return Promise.resolve();
            }

            if (name === 'confirmPassword') {
              if (!value || getFieldValue('password') === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('пароли должны совпадать'));
            } else {
              if (value.length < 6) {
                return Promise.reject(
                  new Error('парооль должен быть больше 6 символов')
                );
              }
              return Promise.resolve();
            }
          },
        }),
      ]}
    >
      <Input.Password placeholder={placeholder} size="large" />
    </Form.Item>
  );
};

export default PasswordInput;
