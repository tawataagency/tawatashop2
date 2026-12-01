import type { CategoryId } from './categories';

import heroFlagshipImg from '../assets/images/hero_flagship_phone_1796123403536.jpg';
import phoneT1Img from '../assets/images/product_phone_t1_1796123403882.jpg';
import headphonesProImg from '../assets/images/product_headphones_pro_1796123404695.jpg';
import smartwatchUltraImg from '../assets/images/product_smartwatch_ultra_1796123405039.jpg';
import earbudsAncImg from '../assets/images/product_earbuds_anc_1796123405369.jpg';
import powerbank100wImg from '../assets/images/product_gan_powerbank_1796123405772.jpg';
import ganChargerSvg from '../assets/images/product_gan_charger.svg';
import magsafeCaseSvg from '../assets/images/product_magsafe_case.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-flagship',
    eyebrow: 'سری جدید پرچم‌دار تاواتا',
    title: 'نسل تازه موبایل و صدا',
    subtitle: 'گوشی تاواتا T1 Pro با بدنه تیتانیومی و حذف نویز هوشمند — تکنولوژی، به سبک تو',
    ctaLabel: 'مشاهده پرچم‌دار',
    targetProductId: 'demo-phone-t1',
    image: heroFlagshipImg,
    gradientBg: 'from-[#0b1120] via-[#0f172a] to-[#1e293b]',
  },
  {
    id: 'slide-audio',
    eyebrow: 'تمرکز و کیفیت صدا',
    title: 'هدفون‌های Studio S1 ANC',
    subtitle: 'تا ۴۵ ساعت شارژدهی، درایور ۴۰ میلی‌متری و سکوت آرامش‌بخش در محیط کار و سفر',
    ctaLabel: 'بررسی هدفون‌ها',
    targetProductId: 'tawata-studio-s1',
    image: headphonesProImg,
    gradientBg: 'from-[#111827] via-[#1f2937] to-[#0f172a]',
  },
  {
    id: 'slide-power',
    eyebrow: 'اکوسیستم شارژ سریع',
    title: 'قدرت ۱۰۰ وات در ابعاد جیبی',
    subtitle: 'پاوربانک‌های دیجیتال و آداپتورهای GaN با کنترل دمای هوشمند برای تمام دستگاه‌ها',
    ctaLabel: 'مشاهده تجهیزات انرژی',
    targetCategory: 'power',
    image: powerbank100wImg,
    gradientBg: 'from-[#0f172a] via-[#134e4a] to-[#0f172a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-audio',
    tag: 'صدا و موسیقی',
    title: 'هدفون و ایرباد ANC',
    subtitle: 'تجربه شنیداری شفاف',
    categoryId: 'audio',
    image: earbudsAncImg,
    surfaceGradient: 'from-slate-900 via-slate-800 to-blue-950',
  },
  {
    id: 'quad-watch',
    tag: 'پوشیدنی هوشمند',
    title: 'ساعت‌های تیتانیومی',
    subtitle: 'طراحی مینیمال و بادوام',
    categoryId: 'wearables',
    image: smartwatchUltraImg,
    surfaceGradient: 'from-zinc-900 via-slate-800 to-teal-950',
  },
  {
    id: 'quad-power',
    tag: 'انرژی و شارژ',
    title: 'شارژرهای GaN و پاوربانک',
    subtitle: 'سرعت بالا با ابعاد جمع‌وجور',
    categoryId: 'power',
    image: ganChargerSvg,
    surfaceGradient: 'from-slate-950 via-indigo-950 to-slate-900',
  },
  {
    id: 'quad-cases',
    tag: 'محافظت دقیق',
    title: 'قاب و لوازم جانبی',
    subtitle: 'سازگار با مگ‌سیف',
    categoryId: 'accessories',
    image: magsafeCaseSvg,
    surfaceGradient: 'from-neutral-900 via-zinc-800 to-slate-900',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-apple', name: 'Apple', subtitle: 'اکوسیستم آیفون و آیپد' },
  { id: 'b-samsung', name: 'Samsung', subtitle: 'سری گلکسی و پوشیدنی' },
  { id: 'b-sony', name: 'Sony', subtitle: 'هدفون و تجهیزات صدا' },
  { id: 'b-anker', name: 'Anker', subtitle: 'فناوری شارژ سریع' },
  { id: 'b-xiaomi', name: 'Xiaomi', subtitle: 'گجت‌های هوشمند روزمره' },
  { id: 'b-garmin', name: 'Garmin', subtitle: 'ساعت‌های ورزشی و GPS' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-belkin', name: 'Belkin', subtitle: 'پایه شارژ و کابل مگنتی' },
  { id: 'b-jbl', name: 'JBL', subtitle: 'اسپیکرهای پرتابل' },
  { id: 'b-marshall', name: 'Marshall', subtitle: 'طراحی کلاسیک صدا' },
  { id: 'b-baseus', name: 'Baseus', subtitle: 'لوازم جانبی دیجیتال' },
  { id: 'b-nothing', name: 'Nothing', subtitle: 'طراحی شفاف و مینیمال' },
  { id: 'b-logitech', name: 'Logitech', subtitle: 'ابزارهای میز کار' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-phones',
    title: 'گوشی‌های پرچم‌دار و تبلت',
    subtitle: 'نمایشگرهای OLED و تراشه‌های نسل جدید',
    categoryId: 'smartphones',
    image: phoneT1Img,
  },
  {
    id: 'spot-sound',
    title: 'دنیای صدا و پوشیدنی‌ها',
    subtitle: 'از هدفون‌های استودیویی تا ساعت تیتانیوم',
    categoryId: 'audio',
    image: headphonesProImg,
  },
];
