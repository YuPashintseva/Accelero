import { MainInfo, Pricing, Docs } from '../components';
import { PageShell } from '../shared/ui/layout/PageShell';

export function MainPage() {
  return (
    <PageShell>
      <MainInfo />
      <Pricing />
      <Docs />
      {/*<Features />*/}
    </PageShell>
  );
}
