import { combineReducers } from '@reduxjs/toolkit';
import { apiBase } from './services/apiBase';
import authReducer from '@/features/auth/authSlice';
import dashboardReducer from '@/features/dashboard/dashboardSlice';

export const rootReducer = combineReducers({
  [apiBase.reducerPath]: apiBase.reducer,
  auth: authReducer,
  dashboard: dashboardReducer,
});

