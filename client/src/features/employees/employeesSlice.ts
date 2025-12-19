import type { Employee } from '@prisma/client';
import { createSlice } from '@reduxjs/toolkit';

import { employeesApi } from '../../app/services/employees';
import type { RootState } from '../../app/store';

interface InitialState {
  employees: Employee[] | null;
}

const initialState: InitialState = {
  employees: null,
};

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    logout: () => initialState, // когда юзер вышел
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      employeesApi.endpoints.getAllEmployees.matchFulfilled, // по хорошему нужно прписать состояние и на matchPending и matchRejected
      (state, action) => {
        state.employees = action.payload;
      }
    );
  },
});

export const { logout } = employeesSlice.actions;

export const selectEmployees = (state: RootState) => state.employees.employees;

export default employeesSlice.reducer;
