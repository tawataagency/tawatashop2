import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'smartphone'
  | 'headphones'
  | 'watch'
  | 'zap'
  | 'battery'
  | 'speaker'
  | 'shield'
  | 'tablet';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-flagship',
    title: 'پرچم‌دار T1',
    icon: 'smartphone',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سری T1 Pro با بدنه تیتانیومی',
        caption: 'نمایشگر ۱۲۰ هرتز، دوربین سه‌گانه و پردازنده نسل جدید برای کاربری حرفه‌ای.',
        accentLabel: 'معرفی محصول',
        targetProductId: 'demo-phone-t1',
        gradientClass: 'from-slate-900 via-blue-950 to-slate-900',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ و حافظه ۲۵۶ و ۵۱۲ گیگابایت',
        caption: 'امکان بررسی دقیق موجودی هر نسخه پیش از افزودن به سبد خرید در صفحه کالا.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'demo-phone-t1',
        gradientClass: 'from-slate-950 via-indigo-950 to-slate-900',
      },
    ],
  },
  {
    id: 'story-anc',
    title: 'هدفون ANC',
    icon: 'headphones',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سکوت مطلق با حذف نویز تطبیقی',
        caption: 'هدفون دورگوشی تاواتا Studio S1 با ۴۵ ساعت شارژدهی و بالشتک مموری‌فوم.',
        accentLabel: 'تجربه صدا',
        targetProductId: 'tawata-studio-s1',
        gradientClass: 'from-zinc-900 via-slate-800 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-watch',
    title: 'ساعت تیتانیوم',
    icon: 'watch',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ساعت هوشمند Ultra Core',
        caption: 'شیشه یاقوتی، سنسورهای دقیق ورزش و GPS دو بانده در فریمی سبک.',
        accentLabel: 'پوشیدنی هوشمند',
        targetProductId: 'tawata-watch-ultra',
        gradientClass: 'from-slate-900 via-teal-950 to-slate-950',
      },
    ],
  },
  {
    id: 'story-gan',
    title: 'شارژر GaN',
    icon: 'zap',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شارژ سریع ۶۵ وات در ابعاد جیبی',
        caption: 'فناوری نیترید گالیوم با خروجی هم‌زمان دو درگاه USB-C برای لپ‌تاپ و گوشی.',
        accentLabel: 'انرژی هوشمند',
        targetProductId: 'tawata-gan-65w',
        gradientClass: 'from-slate-900 via-sky-950 to-slate-900',
      },
    ],
  },
  {
    id: 'story-powerbank',
    title: 'پاوربانک سفر',
    icon: 'battery',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ظرفیت ۲۰٬۰۰۰ میلی‌آمپر با توان ۱۰۰ وات',
        caption: 'نمایشگر دیجیتال درصد شارژ دقیق همراه با کابل بافته‌شده مقاوم.',
        accentLabel: 'همراه سفر',
        targetProductId: 'tawata-power-100w',
        gradientClass: 'from-neutral-900 via-slate-800 to-neutral-950',
      },
    ],
  },
  {
    id: 'story-speaker',
    title: 'اسپیکر پرتابل',
    icon: 'speaker',
    slides: [
      {
        id: 'st-6-1',
        headline: 'صدای ۳۶۰ درجه مقاوم در برابر پاشش آب',
        caption: 'اسپیکر Pulse Move با بیس عمیق و اتصال بلوتوث ۵.۳ پایدار.',
        accentLabel: 'موسیقی همراه',
        targetProductId: 'tawata-speaker-pulse',
        gradientClass: 'from-slate-900 via-cyan-950 to-slate-950',
      },
    ],
  },
  {
    id: 'story-case',
    title: 'قاب مگ‌سیف',
    icon: 'shield',
    slides: [
      {
        id: 'st-7-1',
        headline: 'محافظت سبک با الیاف آرامید',
        caption: 'ضخامت ۱.۲ میلی‌متری همراه با حلقه مگنتی دقیق و دکمه‌های آلومینیومی.',
        accentLabel: 'محافظت دقیق',
        targetProductId: 'tawata-case-aramid',
        gradientClass: 'from-zinc-900 via-neutral-800 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-tablet',
    title: 'تبلت OLED',
    icon: 'tablet',
    slides: [
      {
        id: 'st-8-1',
        headline: 'بوم ۱۲ اینچی برای طراحی و یادداشت',
        caption: 'تبلت Slate Tab 12 همراه با قلم مغناطیسی کم‌تأخیر.',
        accentLabel: 'بهره‌وری',
        targetProductId: 'tawata-tablet-12',
        gradientClass: 'from-slate-900 via-blue-900 to-slate-950',
      },
    ],
  },
];
