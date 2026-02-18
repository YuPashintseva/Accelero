import { Header, MainInfo, Pricing } from '../components';

export function MainPage() {
  return (
    <div className=" bg-slate-50 p-6">
      <Header />
      <MainInfo />
      <Pricing />
    </div>
  );
}
