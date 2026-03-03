import { Header, MainInfo, Pricing, Docs, Features } from '../components';

export function MainPage() {
  return (
    <div className=" bg-slate-50 p-6">
      <Header />
      <MainInfo />
      <Pricing />
      <Docs />
      <Features />
    </div>
  );
}
