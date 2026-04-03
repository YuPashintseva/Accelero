export const styles = {
  page: 'min-h-screen bg-[#f7f8fb] px-4 py-10 md:px-6',
  container: 'mx-auto w-full max-w-6xl',

  header: 'mb-8',
  title:
    'text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl',
  description: 'mt-3 text-base text-slate-600 sm:text-lg',

  panel:
    'overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm',

  tabsRow: 'grid grid-cols-1 border-b border-slate-200 md:grid-cols-3',

  tabButton:
    'relative flex min-h-[112px] flex-col items-start justify-center border-r border-slate-200 px-8 py-6 text-left transition hover:bg-slate-50',
  tabButtonActive: 'bg-blue-50/60',
  tabButtonFirst: '',
  tabButtonLast: 'border-r-0',

  tabTitle: 'text-[18px] font-medium text-slate-800',
  tabTitleActive: 'text-blue-600',
  tabSubtitle: 'mt-1 text-base text-slate-500',
  tabUnderline:
    'absolute bottom-5 left-8 h-1 w-[calc(100%-64px)] rounded-full bg-blue-600',

  content: 'p-8 md:p-10',

  section: '',
  sectionHeader: 'mb-6',
  sectionTitle: 'text-2xl font-bold text-slate-900',
  sectionText: 'mt-1 text-lg text-slate-600',

  cards: 'space-y-5',

  card: 'rounded-3xl border border-slate-200 bg-white px-6 py-6 md:px-8',
  cardTopRow:
    'flex flex-col gap-5 md:flex-row md:items-start md:justify-between',
  infoRow: 'flex flex-col gap-5 md:flex-row md:items-end md:justify-between',

  infoTitle: 'mt-4 text-2xl text-slate-800',
  infoValue: 'mt-1 text-3xl font-medium text-slate-900',
  infoHint: 'mt-2 text-lg text-slate-500',

  linkButton:
    'inline-flex items-center text-lg font-semibold text-blue-600 transition hover:text-blue-700',
  primaryButton:
    'inline-flex h-11 items-center justify-center rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800',

  alerts: {
    container: 'space-y-4',
    loadingText: 'text-sm text-slate-500',

    errorBox:
      'rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700',
    errorTitle: 'font-semibold',
    errorText: 'mt-1 text-sm',

    emptyText: 'text-sm text-slate-500',

    tableWrap:
      'overflow-x-auto rounded-xl border border-slate-200 bg-white',
    table: 'min-w-full divide-y divide-slate-200',
    thead: 'bg-white',
    tbody: 'divide-y divide-slate-200 bg-white',
    th: 'whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600',
    td: 'whitespace-nowrap px-4 py-3 text-sm text-slate-800 align-middle',
    modifyBtn:
      'inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30',

    paginationRow: 'flex items-center justify-between gap-3',
    paginationInfo: 'text-sm text-slate-500',
    paginationButtonsWrap: 'flex items-center gap-2',
    paginationBtn:
      'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50',
  },
};
