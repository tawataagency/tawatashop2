import heroFlagshipImg from '../assets/images/hero_flagship_phone_1796123403536.jpg';
import headphonesProImg from '../assets/images/product_headphones_pro_1796123404695.jpg';
import ganChargerSvg from '../assets/images/product_gan_charger.svg';
import smartwatchUltraImg from '../assets/images/product_smartwatch_ultra_1796123405039.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-phone-guide',
    title: 'راهنمای انتخاب گوشی هوشمند بر اساس نمایشگر، دوربین و شارژدهی',
    excerpt:
      'بررسی نکات کلیدی هنگام مقایسه گوشی‌های پرچم‌دار و میان‌رده تا انتخابی متناسب با نیاز روزانه داشته باشید.',
    content: [
      'در انتخاب یک گوشی هوشمند جدید، توجه هم‌زمان به کیفیت پنل نمایشگر، پایداری شارژدهی باتری و پشتیبانی نرم‌افزاری اهمیت بیشتری از اعداد خام روی کاغذ دارد.',
      'نمایشگرهای LTPO OLED با نرخ نوسازی تطبیقی نه‌تنها حرکت در رابط کاربری را نرم‌تر می‌کنند، بلکه در مطالعه متن و نمایش ثابت ساعت به کاهش مصرف باتری کمک می‌کنند.',
      'همچنین بررسی ظرفیت حافظه مورد نیاز و سازگاری با شارژرهای استاندارد USB-C PD از خرید تجهیزات اضافی در آینده جلوگیری می‌کند.',
    ],
    author: 'تحریریه تاواتا',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۶ دقیقه',
    image: heroFlagshipImg,
    featured: true,
  },
  {
    id: 'art-gan-chargers',
    title: 'فناوری GaN چیست و چرا شارژرهای ۶۵ وات تا این اندازه کوچک شده‌اند؟',
    excerpt: 'مقایسه نیترید گالیوم با آداپتورهای سیلیکونی قدیمی در مدیریت حرارت و انتقال توان.',
    content: [
      'تراشه‌های مبتنی بر نیترید گالیوم (GaN) ولتاژ و جریان بالا را با اتلاف گرمای بسیار کمتر نسبت به سیلیکون هدایت می‌کنند.',
      'به همین دلیل یک آداپتور ۶۵ وات GaN می‌تواند به‌طور هم‌زمان لپ‌تاپ و گوشی هوشمند را در بدنه‌ای سبک و قابل حمل شارژ کند.',
    ],
    author: 'بخش فنی تاواتا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: ganChargerSvg,
  },
  {
    id: 'art-anc-guide',
    title: 'تفاوت حذف نویز فعال (ANC) و ایزولاسیون پسیو در هدفون‌ها',
    excerpt: 'چطور هدفون مناسب محیط‌های شلوغ شهری یا تمرکز در دفتر کار را انتخاب کنیم؟',
    content: [
      'ایزولاسیون پسیو از طریق طراحی فیزیکی بالشتک‌ها صدای فرکانس بالا را سد می‌کند، در حالی که سیستم ANC با میکروفون‌های داخلی امواج معکوس برای حذف صدای یکنواخت موتور و محیط می‌سازد.',
      'وجود حالت شفافیت (Transparency Mode) نیز کمک می‌کند بدون برداشتن هدفون صدای اطراف را بشنوید.',
    ],
    author: 'تحریریه تاواتا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: headphonesProImg,
  },
  {
    id: 'art-smartwatch-materials',
    title: 'تیتانیوم یا آلومینیوم؟ بررسی دوام بدنه در ساعت‌های هوشمند روزمره',
    excerpt: 'نسبت وزن به استحکام و مقاومت در برابر خط‌وخش در استفاده طولانی‌مدت.',
    content: [
      'بدنه‌های تیتانیومی با وجود وزن سبک، مقاومت بسیار بالایی در برابر ضربات روزمره و خوردگی دارند و در کنار شیشه یاقوتی ظاهر ساعت را برای سال‌ها تازه نگه می‌دارند.',
    ],
    author: 'تحریریه تاواتا',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: smartwatchUltraImg,
  },
];
