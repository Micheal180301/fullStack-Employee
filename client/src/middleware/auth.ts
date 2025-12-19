import { createListenerMiddleware } from '@reduxjs/toolkit';
import { authApi } from '../app/services/auth';

export const listenerMiddleware = createListenerMiddleware(); // это специальный midldleware из RTK предназначеный на реакции определенного действия(в данном случае при событие login мы записываем token  в lockalStrorage)

listenerMiddleware.startListening({
  // startListening это и есть подписка на событие
  matcher: authApi.endpoints.login.matchFulfilled,
  effect: async (action, listenerApi) => {
    // action это то что нам отправит RTK Query после успешного запроса
    // action.payload это то что нам вернул сервер
    listenerApi.cancelActiveListeners(); // этф функция нам гарантируе то что в локалстредж загрузитбся только самый свежий результат(в случае нескольих запросов )

    if (action.payload.token) {
      localStorage.setItem('token', action.payload.token); // сохраняем токен в сторедж. Удаляем токен изхранилищя в компоненте Header при нажатии на конпку выйти
    }
  },
});
