import type { User } from '@prisma/client'; /// это тип котрый атоматом создался в schena.prisma
import { createSlice } from '@reduxjs/toolkit';
// import { api } from '../../app/services/api';
import type { RootState } from '../../app/store'; // создал в store
import { authApi } from '../../app/services/auth';

interface InitialState {
  user: (User & { token: string }) | null; /// создаем тип юзер на основе тип из модели User и поля токен
  isAuthenticated: boolean;
}

//создаем начальное состояние с типом InitialState
const initialState: InitialState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState, // когда юзер вышел
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      }
    ); // builder.addMatcher(authApi.endpoints.login.matchFulfilled) если залогинился успешно, то мы утсанвливаем usera и ставим плашку true
    builder.addMatcher(
      authApi.endpoints.register.matchFulfilled,
      (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      }
    ); // builder.addMatcher(authApi.endpoints.login.matchFulfilled) если залогинился успешно, то мы утсанвливаем usera и ставим плашку true
    builder.addMatcher(
      authApi.endpoints.current.matchFulfilled,
      (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      }
    ); // builder.addMatcher(authApi.endpoints.login.matchFulfilled) если залогинился успешно, то мы утсанвливаем usera и ставим плашку true
  },
});

export const { logout } = authSlice.actions;

export const selectIsAuthentification = (state: RootState) =>
  state.auth.isAuthenticated;

export const selectUser = (state: RootState) => state.auth.user;

export default authSlice.reducer;
