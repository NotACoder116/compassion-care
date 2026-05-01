'use client';

import { Provider } from 'react-redux';
import { makeStore } from '@/app_state/store';

const store = makeStore();

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}

