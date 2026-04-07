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
    productNamesScroll:
      'max-h-24 min-w-[220px] max-w-[420px] overflow-y-auto whitespace-normal pr-2',
    productNamesItem: 'leading-5',
    modifyBtn:
      'inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30',

    paginationRow: 'flex items-center justify-between gap-3',
    paginationInfo: 'text-sm text-slate-500',
    paginationButtonsWrap: 'flex items-center gap-2',
    paginationBtn:
      'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50',

    formSection: 'rounded-xl border border-slate-200 bg-slate-50/60 p-4 md:p-6',
    formTitle: 'text-lg font-semibold text-slate-900',
    formFields: 'mt-4 space-y-5',
    formField: '',
    formLabel: 'mb-1.5 block text-sm font-medium text-slate-700',
    formSelect:
      'w-full max-w-md rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
    formHint: 'mt-1 text-xs text-slate-500',
    productPickerWrap: 'relative mt-2 max-w-md',
    productChips: 'mb-2 flex flex-wrap gap-2',
    productChip:
      'inline-flex max-w-full items-center gap-1 rounded-full border border-slate-200 bg-white py-1 pl-3 pr-1 text-sm text-slate-800 shadow-sm',
    productChipText: 'min-w-0 truncate font-medium',
    productChipRemove:
      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30',
    productPickerInput:
      'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
    productPickerList:
      'absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg',
    productPickerEmpty: 'px-3 py-2.5 text-sm text-slate-500',
    productPickerOption:
      'w-full cursor-pointer px-3 py-2 text-left text-sm text-slate-800 transition hover:bg-slate-50',
    productPickerOptionTitle: 'font-medium',
    productPickerOptionMeta: 'text-xs text-slate-500',
    productsList:
      'max-h-52 overflow-y-auto rounded-lg border border-slate-200 bg-white p-2',
    productCheckboxRow:
      'flex cursor-pointer items-start gap-3 rounded-md px-2 py-2 hover:bg-slate-50',
    productCheckbox: 'mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500/30',
    productCheckboxLabel: 'flex min-w-0 flex-1 flex-col gap-0.5 text-sm text-slate-800',
    productTitle: 'font-medium',
    productMeta: 'text-xs text-slate-500',
    formSubmitRow: 'pt-1',
    formSubmit:
      'inline-flex h-11 items-center justify-center rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50',
    listSection: 'mt-8 border-t border-slate-200 pt-8',
    listSectionTitle: 'mb-4 text-base font-semibold text-slate-800',
  },
};
