import { Outlet } from 'react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { Route } from './+types/home-layout';
import { baseOptions } from '@/lib/layout.shared';
import type { Locale } from '@/lib/i18n';

export default function Layout({ params }: Route.ComponentProps) {
  return (
    <HomeLayout {...baseOptions(params.lang as Locale)}>
      <Outlet />
    </HomeLayout>
  );
}
