export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'tawata',
  persianName: 'تاواتا',
  latinName: 'TAWATA',
  domainTitle: 'موبایل، گجت و لوازم جانبی',
  slogan: 'تکنولوژی، به سبک تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی تاواتا برای نمایش گوشی‌های هوشمند، پوشیدنی‌ها، صدا و تجهیزات شارژ سریع با تمرکز بر تجربه خرید شفاف و چیدمان ریسپانسیو.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها و شرایط خرید نمونهاند.',
  palette: {
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    primarySoft: 'rgba(37, 99, 235, 0.1)',
    secondary: '#0f766e',
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceAlt: '#f1f5f9',
    text: '#0f172a',
    muted: '#64748b',
    border: '#e2e8f0',
    dark: '#1f2024',
    darkElevated: '#2a2b30',
  },
  searchKeywords: [
    'گوشی هوشمند',
    'هدفون بی‌سیم',
    'ساعت هوشمند',
    'شارژر سریع GaN',
    'پاوربانک',
    'قاب مگ‌سیف',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
