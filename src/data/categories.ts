export type CategoryId =
  | 'all'
  | 'smartphones'
  | 'audio'
  | 'wearables'
  | 'power'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای منتخب دیجیتال در فروشگاه نمونه تاواتا',
  },
  {
    id: 'smartphones',
    title: 'گوشی و تبلت',
    shortTitle: 'موبایل',
    description: 'گوشی‌های پرچم‌دار، میان‌رده‌های ۵G و تبلت‌های OLED',
  },
  {
    id: 'audio',
    title: 'هدفون و صدا',
    shortTitle: 'صدا',
    description: 'هدفون‌های حذف نویز، ایرباد بی‌سیم و اسپیکرهای پرتابل',
  },
  {
    id: 'wearables',
    title: 'ساعت هوشمند',
    shortTitle: 'ساعت',
    description: 'ساعت‌های تیتانیومی و پایشگرهای تندرستی',
  },
  {
    id: 'power',
    title: 'شارژر و پاوربانک',
    shortTitle: 'انرژی',
    description: 'آداپتورهای GaN، پاوربانک‌های ۱۰۰ وات و پایه‌های مگنتی',
  },
  {
    id: 'accessories',
    title: 'لوازم جانبی',
    shortTitle: 'جانبی',
    description: 'قاب‌های مگ‌سیف آرامید و تجهیزات تکمیلی روزمره',
  },
];
