
import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { Introduction } from '@/components/introduction';
import { ConeSimulator } from '@/components/cone-simulator';
import { HowItWorks } from '@/components/how-it-works';
import { Solutions } from '@/components/solutions';
import { NeilHarbisson } from '@/components/neil-harbisson';
import { Share } from '@/components/share';

export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-background text-foreground">
      <AppHeader />
      <main className="flex-1">
        <Introduction />
        <ConeSimulator />
        <HowItWorks />
        <Solutions />
        <NeilHarbisson />
        <Share />
      </main>
      <AppFooter />
    </div>
  );
}
