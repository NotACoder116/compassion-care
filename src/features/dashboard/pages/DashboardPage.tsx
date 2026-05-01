'use client';

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/app_state/hooks';
import { setStats } from '@/features/dashboard/dashboardSlice';
import { DashboardCard } from '../components/DashboardCard';
import { AppLayout } from '@/shared/layout/AppLayout';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { stats } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    // Simulate fetching stats
    dispatch(
      setStats({
        totalNurses: 150,
        activeShifts: 45,
        completedShifts: 320,
        pendingRequests: 12,
      })
    );
  }, [dispatch]);

  return (
    <AppLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard title="Total Nurses" value={stats?.totalNurses || 0} />
          <DashboardCard title="Active Shifts" value={stats?.activeShifts || 0} />
          <DashboardCard title="Completed Shifts" value={stats?.completedShifts || 0} />
          <DashboardCard title="Pending Requests" value={stats?.pendingRequests || 0} />
        </div>
      </div>
    </AppLayout>
  );
}

