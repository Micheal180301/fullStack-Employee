import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../store';
// import type { RootState } from '../store';

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:8000/api',
  prepareHeaders(headers, api) {
    const { getState } = api;

    const token =
      (getState() as RootState).auth.user?.token ||
      localStorage.getItem('token'); // если есть в store токен то запиши его в перменную или ищщи его в в сторедже

    if (token && token !== null) {
      // если токен есть у станавливаем его в хедерах в поле authorization
      headers.set('authorization', `Bearer ${token}`);
    }
  }, // это функция для того чтобы после того как залогиниться юзер его данные обновились и подтянулись заново в store
});

const baseQueryWithRetry = retry(baseQuery, { maxRetries: 1 }); /// если запрос провалился повтори его еще 1 раз

export const api = createApi({
  reducerPath: 'splitApi', // просто название такое (куда в хранилище будет сохраняться кеш store.splitApi)
  baseQuery: baseQueryWithRetry, // мы устанвливаем базовые настройки(куда будет идити запрос, во всех запросах будет отпраляться токен, и ретрай)
  refetchOnMountOrArgChange: true, // обновлять данные при монтировании компонента или смене аргументов.
  endpoints: () => ({}), // пустой обект потаму что мы будем разделять все эндпоиты по спцифичности(авторизация отдельно, сотрудники отдельно) Именно для этого сущесвует injectEndpoints в файлах чуть ниже
});
