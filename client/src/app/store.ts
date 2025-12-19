// store.ts
import { configureStore } from '@reduxjs/toolkit';
import type { Action } from 'redux';
import type { ThunkAction } from 'redux-thunk';

import authReducer from '../features/auth/authSlice';
import employeesReducer from '../features/employees/employeesSlice';

import { api } from './services/api';

import { listenerMiddleware } from '../middleware/auth';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer, // это и есть 'splitApi'(тоесть хранит кеш всех запросов), также эта строчка нужна для того чтобы у нас на селекторах в authSlice появились типы, до это они были any. authApi мы не подключаем в стор потамучто он и является частью api(с помощью injectEndpoints)
    auth: authReducer, // хронит локальное состояние авторизации
    employees: employeesReducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware()
      .concat(api.middleware)
      .prepend(listenerMiddleware.middleware); // мидлвары из api и из middleware
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
