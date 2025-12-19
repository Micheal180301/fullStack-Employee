import type { Employee } from '@prisma/client';
import { api } from './api';

export const employeesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllEmployees: builder.query<Employee[], void>({
      // возвращает массив сотрудников, void это значит ни чего не передаем
      query: () => ({
        url: '/employees',
        method: 'GET',
      }),
    }),
    getEmployee: builder.query<Employee, string>({
      // возвращает обект сотрудника, пердаем строку(id )
      query: (id) => ({
        url: `/employees/${id}`,
        method: 'GET',
      }),
    }),
    editEmployee: builder.mutation<string, Employee>({
      // возвращает стрку OK или ошибка, пердаем обект
      query: (employee) => ({
        url: `/employees/edit/${employee.id}`,
        method: 'PUT',
        body: employee,
      }),
    }),
    removeEmployee: builder.mutation<string, string>({
      // возвращает стрку OK или ошибка, пердаем строку
      query: (id) => ({
        url: `/employees/remove/${id}`,
        method: 'DELETE',
        body: { id: id },
        // тут мы объект пердаем потамучто так бек написали ну да ладно там много нелогичного(просто разные способы показаны)
      }),
    }),
    addEmployee: builder.mutation<Employee, Employee>({
      // возвращает стрку объект или ошибка, пердаем объект
      query: (employee) => ({
        url: `/employees/add`,
        method: 'POST',
        body: employee,
      }),
    }),
  }),
});

/// это сгенерированные (api.injectEndpoints) хуки
export const {
  useGetAllEmployeesQuery,
  useGetEmployeeQuery,
  useEditEmployeeMutation,
  useRemoveEmployeeMutation,
  useAddEmployeeMutation,
} = employeesApi;

export const {
  endpoints: {
    getAllEmployees,
    getEmployee,
    editEmployee,
    removeEmployee,
    addEmployee,
  },
} = employeesApi; // эти методы мы не используем поэтому это можно удалить, так как мы используем хуки
