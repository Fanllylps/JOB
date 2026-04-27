import BottomNav from '@/components/BottomNav';
import DesktopNav from '@/components/DesktopNav';

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-white">
      <div className="mx-auto flex w-full max-w-6xl gap-6 p-4 pb-24 md:pb-6">
        <DesktopNav />
        <main className="w-full">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
