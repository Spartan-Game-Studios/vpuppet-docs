import { Outlet } from 'react-router';
import type { Route } from './+types/lang';
import { NotFound } from '@/components/not-found';
import { isLocale } from '@/lib/i18n';

/** /<lang>/...: anything but one of our languages is not found. */
export default function LangLayout({ params }: Route.ComponentProps) {
  return isLocale(params.lang) ? <Outlet /> : <NotFound />;
}
