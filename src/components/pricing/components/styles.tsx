export const styles = {
  base: `
    group
    relative
    flex flex-col
    h-full
    relative rounded-2xl border border-slate-200 
    bg-white p-8 shadow-sm 
    transition-all duration-300
    hover:shadow-lg hover:ring-1 hover:ring-slate-900/5
    hover:-translate-y-2
    `,

  featured: `
    z-10 shadow-lg ring-1 ring-slate-900/5 
    md:-translate-y-4
    `,

  muted: 'bg-slate-50/40',

  name: 'text-sm font-semibold text-indigo-600',
  priceRow: 'mt-4 flex items-end gap-2',
  price: 'text-5xl font-extrabold tracking-tight text-slate-900',
  period: 'pb-1 text-sm text-slate-500',

  desc: 'mt-4 text-base leading-7 text-slate-600',

  list: 'mt-8 space-y-4',
  li: 'flex items-start gap-3 text-sm text-slate-700',
  iconWrap:
    'mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-indigo-600',
  buttonWrap: 'mt-auto pt-8',
  btnBase:
    'inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition',
  btnFeatured: 'bg-indigo-600 text-white hover:bg-indigo-500',
  btnGhost: `
    border border-slate-200 
    bg-white text-slate-900 
    hover:bg-indigo-600 
    hover:text-white 
    hover:border-indigo-600
    transition
  `,
};
