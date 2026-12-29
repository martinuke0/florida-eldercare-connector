import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Florida Elder Care Connector',
  description: 'Find reliable private-pay caregivers in Florida',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-900">{children}</body>
    </html>
  );
}
