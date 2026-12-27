import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'KHWishing — New Year 2027 Wishing Papers',
  description: 'Create a personalized Khmer New Year wishing paper in a few simple steps.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="km"><body>{children}</body></html>;
}
