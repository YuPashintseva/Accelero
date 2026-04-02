export const styles = {
  page: 'min-h-screen bg-[#f7f8fb] px-4 py-10 md:px-6',
  container: 'mx-auto w-full max-w-6xl',
  content: 'mt-8',

  loading: 'text-sm text-slate-500',

  errorBox:
    'rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700',
  errorTitle: 'font-semibold',
  errorText: 'mt-1 text-sm',

  formCard:
    'rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm',
  formHeader: 'mb-4',
  formTitle: 'text-lg font-semibold text-slate-900',
  formSubtitle: 'mt-1 text-sm text-slate-500',

  tableWrap: 'mt-4 overflow-x-auto rounded-xl border border-slate-200',
  table: 'min-w-full divide-y divide-slate-200 bg-white',
  th: 'whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600',
  td: 'whitespace-nowrap px-4 py-3 text-sm text-slate-800 align-middle',
  badgeActive:
    'inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200',
  badgeInactive:
    'inline-flex items-center rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-200',
  settingsBtn:
    'inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30',
  settingsIcon: 'h-5 w-5 text-indigo-600',
  form: 'space-y-4',
  field: 'space-y-1',
  label: 'flex items-center gap-2 text-sm font-medium text-slate-700',
  labelText: '',
  infoWrap:
    'relative inline-flex items-center text-slate-400 hover:text-slate-600 cursor-help',
  infoIcon: 'h-4 w-4',
  tooltip:
    'pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-64 -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 shadow-lg opacity-0 transition-opacity duration-150 group-hover:opacity-100',
  input:
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400',
  select:
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400',
  fieldError: 'text-sm text-red-600',
  formActions: 'pt-2',
  submitBtn:
    'inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed',

  listTitle: 'mt-8 text-base font-semibold text-slate-900',
  emptyText: 'mt-2 text-sm text-slate-500',
  shopList: 'mt-4 flex flex-col gap-3',
  shopItem:
    'rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800',
};
