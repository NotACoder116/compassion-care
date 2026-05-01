import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DashboardState, DashboardStats } from './dashboard.types';

const initialState: DashboardState = {
  stats: null,
  isLoading: false,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setStats: (state, action: PayloadAction<DashboardStats>) => {
      state.stats = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setStats, setLoading } = dashboardSlice.actions;
export default dashboardSlice.reducer;

