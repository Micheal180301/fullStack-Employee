import type { User } from '@prisma/client';
import { api } from './api';

export type UserData = Omit<User, 'id'>;
type ResponseLoginData = User & { token: string };

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ResponseLoginData, UserData>({
      query: (UserData) => ({
        url: '/user/login',
        method: 'POST',
        body: UserData,
      }),
    }),
    register: builder.mutation<ResponseLoginData, UserData>({
      query: (UserData) => ({
        url: '/user/register',
        method: 'POST',
        body: UserData,
      }),
    }),
    current: builder.query<ResponseLoginData, void>({
      query: () => ({
        url: '/user/current',
        method: 'GET',
      }),
    }),
  }),
});

/// это и есть методы котрые мы создали login, register, current, они превратились в хуки
export const { useLoginMutation, useRegisterMutation, useCurrentQuery } =
  authApi;
// useCurrentQuery у нас вызывается в обертку(компонет <Auth />), в котрое у нас обернуто все приложение
// все отсальные хуки используются уже в компнентах
export const {
  endpoints: { login, register, current },
} = authApi; // эти методы мы не используем поэтому это можно удалить, так как мы используем хуки
