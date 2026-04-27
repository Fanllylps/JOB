import './globals.css';
import AppShell from '@/components/AppShell';

export const metadata = {
  title: 'LokerMate AI',
  description: 'AI job tracker for fresh graduates',
  manifest: '/manifest.json'
};

export const viewport = { themeColor: '#facc15' };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body><AppShell>{children}</AppShell></body>
    </html>
  );
}
