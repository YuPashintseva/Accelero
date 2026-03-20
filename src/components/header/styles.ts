export const styles = {
  header:
    'sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur',
  row: 'flex h-16 items-center justify-between',
  logo: 'flex items-center gap-2 text-lg font-bold text-slate-900',
  navDesktop: 'hidden items-center gap-8 md:flex',
  ctaDesktop: 'hidden items-center gap-4 md:flex',
  desktopRight: 'hidden items-center gap-4 md:flex',
  navLink:
    'text-sm font-medium text-slate-600 transition hover:text-indigo-600',
  signinLink:
    'text-sm font-medium text-slate-600 transition hover:text-indigo-600',
  flex1: 'flex-1',

  langSwitcherWrap:
    'flex items-center rounded-lg border border-slate-200 bg-white p-1',
  langSwitcherWrapMobile:
    'mb-4 flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1',
  langBtnBase: 'rounded-md px-3 py-1 text-sm font-medium transition',
  langBtnActive: 'bg-indigo-600 text-white',
  langBtnInactive: 'text-slate-600 hover:bg-slate-100',

  burgerBtn:
    'inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50 md:hidden focus:outline-none focus:ring-2 focus:ring-indigo-500/40',
  burgerIconWrap: 'relative block h-4 w-5',
  burgerLineBase: 'absolute left-0 h-0.5 w-5 bg-current transition',
  burgerLine1: 'top-0',
  burgerLine2: 'top-2',
  burgerLine3: 'top-4',

  mobileBackdrop: 'fixed inset-0 z-40 bg-black/30 md:hidden',
  mobilePanel:
    'fixed inset-x-0 top-16 z-50 border-b border-slate-200 bg-white md:hidden',
  mobilePanelInner: 'py-4',
  mobileNav: 'flex flex-col gap-3',
  mobileNavLink:
    'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50',
  mobileCtaRow: 'mt-4 flex gap-3',
  profileWrap: 'relative',
  profileBtn:
    'flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 hover:bg-slate-50',
  profileAvatar: 'h-9 w-9 rounded-full object-cover',
  profileTextWrap: 'text-left hidden sm:block',
  profileName: 'text-sm font-semibold text-slate-900',
  profileEmail: 'text-xs text-slate-500',
  profileArrow: 'text-slate-500',

  profileDropdown:
    'absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden',
  profileDropdownInner: 'px-4 py-3',
  profileLogoutBtn:
    'w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition',
  divider: 'h-px bg-slate-200',
  icon: 'w-5 h-5 text-gray-500',
  iconText:
    'font-bold tracking-tight bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-[length:200%_100%] bg-clip-text text-transparent transition-all duration-500 hover:bg-[position:100%_0]',
};
