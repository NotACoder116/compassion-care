export type DashboardStats = {
  totalNurses: number;
  activeShifts: number;
  completedShifts: number;
  pendingRequests: number;
};

export type DashboardState = {
  stats: DashboardStats | null;
  isLoading: boolean;
};

