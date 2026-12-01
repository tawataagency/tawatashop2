import type { CategoryId } from './categories';

import phoneT1Img from '../assets/images/product_phone_t1_1796123403882.jpg';
import headphonesProImg from '../assets/images/product_headphones_pro_1796123404695.jpg';
import smartwatchUltraImg from '../assets/images/product_smartwatch_ultra_1796123405039.jpg';
import earbudsAncImg from '../assets/images/product_earbuds_anc_1796123405369.jpg';
import powerbank100wImg from '../assets/images/product_gan_powerbank_1796123405772.jpg';
import ganChargerSvg from '../assets/images/product_gan_charger.svg';
import bluetoothSpeakerSvg from '../assets/images/product_bluetooth_speaker.svg';
import magsafeCaseSvg from '../assets/images/product_magsafe_case.svg';
import magneticStandSvg from '../assets/images/product_magnetic_stand.svg';
import tabletProSvg from '../assets/images/product_tablet_pro.svg';
import compactPhoneSvg from '../assets/images/product_compact_phone.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'demo-phone-t1',
    title: 'گوشی هوشمند تاواتا مدل T1 Pro دو سیم‌کارت',
    englishModel: 'TAWATA T1 Pro 5G',
    brandName: 'TAWATA',
    categoryId: 'smartphones',
    categoryLabel: 'گوشی و تبلت',
    image: phoneT1Img,
    gallery: [phoneT1Img, magsafeCaseSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'گوشی پرچم‌دار با فریم تیتانیومی، نمایشگر ۶.۷ اینچی OLED و دوربین سه‌گانه ۵۰ مگاپیکسلی.',
    fullDescription:
      'مدل نمونه T1 Pro برای نمایش دقیق تجربه انتخاب ظرفیت و رنگ در فروشگاه تاواتا طراحی شده است. بدنه تیتانیومی مات، حاشیه باریک نمایشگر و هماهنگی کامل با شارژرهای سریع USB-C از ویژگی‌های کلیدی این مدل فرضی است.',
    variants: [
      {
        id: 't1-slate-256',
        label: 'تیتانیوم خاکستری · ۲۵۶ گیگابایت',
        colorName: 'تیتانیوم خاکستری',
        colorHex: '#334155',
        optionGroupLabel: 'ظرفیت حافظه',
        optionValue: '256GB / 12GB RAM',
        price: 42500000,
        originalPrice: 46200000,
        stock: 9,
        image: phoneT1Img,
      },
      {
        id: 't1-cobalt-256',
        label: 'آبی تیره · ۲۵۶ گیگابایت',
        colorName: 'آبی تیره',
        colorHex: '#1e3a8a',
        optionGroupLabel: 'ظرفیت حافظه',
        optionValue: '256GB / 12GB RAM',
        price: 43200000,
        originalPrice: 46200000,
        stock: 5,
        image: phoneT1Img,
      },
      {
        id: 't1-obsidian-512',
        label: 'مشکی گرافیتی · ۵۱۲ گیگابایت',
        colorName: 'مشکی گرافیتی',
        colorHex: '#0f172a',
        optionGroupLabel: 'ظرفیت حافظه',
        optionValue: '512GB / 12GB RAM',
        price: 48900000,
        stock: 0,
        image: phoneT1Img,
      },
    ],
    specs: [
      { label: 'نمایشگر', value: '۶.۷ اینچ LTPO OLED با نرخ نوسازی ۱۲۰ هرتز' },
      { label: 'بدنه و فریم', value: 'آلیاژ تیتانیوم برس‌خورده و شیشه مات' },
      { label: 'دوربین اصلی', value: 'سه‌گانه ۵۰ + ۴۸ + ۱۲ مگاپیکسل با لرزش‌گیر اپتیکال' },
      { label: 'باتری و شارژ', value: '۴۸۵۰ میلی‌آمپر ساعت با پشتیبانی از شارژ ۴۵ وات' },
      { label: 'درگاه ارتباطی', value: 'USB-C 3.2 · Wi-Fi 6E · Bluetooth 5.3' },
    ],
    faqs: [
      {
        question: 'آیا آداپتور شارژ داخل جعبه این مدل نمونه قرار دارد؟',
        answer: 'در بسته استاندارد نمونه، کابل بافته‌شده USB-C قرار دارد و آداپتور ۶۵ وات به‌صورت جداگانه قابل تهیه است.',
      },
      {
        question: 'تفاوت نسخه‌های ۲۵۶ و ۵۱۲ گیگابایت در چیست؟',
        answer: 'هر دو نسخه از ۱۲ گیگابایت رم بهره می‌برند و تنها در فضای ذخیره‌سازی داخلی و وضعیت موجودی تفاوت دارند.',
      },
    ],
  },
  {
    id: 'tawata-studio-s1',
    title: 'هدفون بی‌سیم دورگوشی تاواتا مدل Studio S1 ANC',
    englishModel: 'TAWATA Studio S1',
    brandName: 'TAWATA',
    categoryId: 'audio',
    categoryLabel: 'هدفون و صدا',
    image: headphonesProImg,
    gallery: [headphonesProImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'هدفون بی‌سیم با حذف نویز فعال ترکیبی، لولاهای آلومینیومی و ۴۵ ساعت پخش مداوم.',
    fullDescription:
      'Studio S1 برای شنیدن دقیق جزئیات صدا در سفر و محیط کار طراحی شده است. بالشتک‌های چرم مصنوعی نرم و تل قابل تنظیم، فشار روی گوش را در استفاده‌های طولانی کاهش می‌دهند.',
    variants: [
      {
        id: 's1-graphite',
        label: 'گرافیتی مات',
        colorName: 'گرافیتی مات',
        colorHex: '#27272a',
        optionGroupLabel: 'نسخه اتصال',
        optionValue: 'Bluetooth 5.3 + USB-C Audio',
        price: 8950000,
        originalPrice: 10400000,
        stock: 14,
        image: headphonesProImg,
      },
      {
        id: 's1-silver',
        label: 'نقره‌ای آلومینیومی',
        colorName: 'نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'نسخه اتصال',
        optionValue: 'Bluetooth 5.3 + USB-C Audio',
        price: 9250000,
        stock: 6,
        image: headphonesProImg,
      },
    ],
    specs: [
      { label: 'درایور صدا', value: '۴۰ میلی‌متری داینامیک با دامنه ۲۰Hz تا ۴۰kHz' },
      { label: 'حذف نویز', value: 'ANC تطبیقی تا ۴۲ دسی‌بل با حالت شفافیت صدا' },
      { label: 'شارژدهی باتری', value: 'تا ۴۵ ساعت پخش موسیقی (۳۵ ساعت با ANC روشن)' },
      { label: 'وزن', value: '۲۶۲ گرم' },
    ],
    faqs: [
      {
        question: 'آیا امکان اتصال هم‌زمان به دو دستگاه وجود دارد؟',
        answer: 'بله، قابلیت Multipoint اتصال هم‌زمان به گوشی و لپ‌تاپ را پشتیبانی می‌کند.',
      },
    ],
  },
  {
    id: 'tawata-watch-ultra',
    title: 'ساعت هوشمند تاواتا مدل Ultra Core تیتانیومی',
    englishModel: 'TAWATA Watch Ultra Core',
    brandName: 'TAWATA',
    categoryId: 'wearables',
    categoryLabel: 'ساعت هوشمند',
    image: smartwatchUltraImg,
    gallery: [smartwatchUltraImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ساعت هوشمند ۴۶ میلی‌متری با بدنه تیتانیوم، GPS دو بانده و باتری تا ۱۰ روز.',
    fullDescription:
      'Watch Ultra Core ترکیبی از طراحی کلاسیک دایره‌ای و سنسورهای دقیق پایش فعالیت‌های روزانه است. دکمه چرخان دقیق و بند فلوروالاستومر ضدتعریق برای استفاده روزمره و ورزشی مناسب است.',
    variants: [
      {
        id: 'watch-titanium-46',
        label: 'تیتانیوم طبیعی · ۴۶ میلی‌متر',
        colorName: 'تیتانیوم طبیعی',
        colorHex: '#64748b',
        optionGroupLabel: 'سایز قاب',
        optionValue: '46mm · بند مشکی',
        price: 11800000,
        originalPrice: 13500000,
        stock: 11,
        image: smartwatchUltraImg,
      },
      {
        id: 'watch-obsidian-42',
        label: 'مشکی مات · ۴۲ میلی‌متر',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز قاب',
        optionValue: '42mm · بند دودی',
        price: 11200000,
        stock: 4,
        image: smartwatchUltraImg,
      },
    ],
    specs: [
      { label: 'نمایشگر', value: '۱.۴۳ اینچ AMOLED با روشنایی ۱۰۰۰ نیت' },
      { label: 'جنس قاب', value: 'آلیاژ تیتانیوم و شیشه مقاوم یاقوتی' },
      { label: 'مقاومت در برابر آب', value: 'استاندارد 5ATM مناسب شنا' },
      { label: 'عمر باتری', value: 'تا ۱۰ روز در استفاده عادی' },
    ],
    faqs: [
      {
        question: 'آیا با هر دو سیستم‌عامل Android و iOS سازگار است؟',
        answer: 'بله، از طریق اپلیکیشن همراه روی گوشی‌های اندروید و آیفون همگام‌سازی می‌شود.',
      },
    ],
  },
  {
    id: 'tawata-earbuds-air',
    title: 'ایرباد بی‌سیم تاواتا مدل AirPodia ANC',
    englishModel: 'TAWATA AirPodia ANC',
    brandName: 'TAWATA',
    categoryId: 'audio',
    categoryLabel: 'هدفون و صدا',
    image: earbudsAncImg,
    gallery: [earbudsAncImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'هدفون توگوشی سبک با کیس شارژ USB-C، مکالمه شفاف چهارمیکروفونه و حالت گیمینگ.',
    fullDescription:
      'ایرباد AirPodia ANC با وزن تنها ۴.۴ گرم برای هر گوشی و ارگونومی دقیق، در طول روز کاملاً راحت روی گوش قرار می‌گیرد و صدای شفاف و متعادلی ارائه می‌دهد.',
    variants: [
      {
        id: 'ear-slate',
        label: 'طوسی دودی',
        colorName: 'طوسی دودی',
        colorHex: '#475569',
        optionGroupLabel: 'کیس شارژ',
        optionValue: 'USB-C + شارژ بی‌سیم',
        price: 3890000,
        originalPrice: 4450000,
        stock: 19,
        image: earbudsAncImg,
      },
      {
        id: 'ear-pearl',
        label: 'نقره‌ای یخی',
        colorName: 'نقره‌ای یخی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'کیس شارژ',
        optionValue: 'USB-C استاندارد',
        price: 3490000,
        stock: 8,
        image: earbudsAncImg,
      },
    ],
    specs: [
      { label: 'حذف نویز مکالمه', value: '۴ میکروفون ENC با کاهش نویز باد' },
      { label: 'پخش با کیس', value: 'تا ۳۰ ساعت مجموع شارژدهی' },
      { label: 'مقاومت', value: 'IPX4 مقاوم در برابر تعریق و پاشش آب' },
    ],
    faqs: [
      {
        question: 'چند سایز سری سیلیکونی همراه محصول است؟',
        answer: 'سه جفت سری سیلیکونی در اندازه‌های S، M و L داخل بسته قرار دارد.',
      },
    ],
  },
  {
    id: 'tawata-power-100w',
    title: 'پاوربانک ۱۰۰ وات تاواتا ظرفیت ۲۰۰۰۰ میلی‌آمپر',
    englishModel: 'TAWATA VoltCore 100W',
    brandName: 'Anker-Style',
    categoryId: 'power',
    categoryLabel: 'شارژر و پاوربانک',
    image: powerbank100wImg,
    gallery: [powerbank100wImg, ganChargerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'پاوربانک آلومینیومی با خروجی ۱۰۰ وات PD مناسب شارژ لپ‌تاپ، تبلت و گوشی به همراه کابل.',
    fullDescription:
      'VoltCore 100W با بدنه آلومینیومی انتقال حرارت و نمایشگر عددی درصد باتری، یک منبع انرژی مطمئن برای سفرهای کاری و استفاده روزمره است.',
    variants: [
      {
        id: 'pb-20k-gray',
        label: '۲۰٬۰۰۰ میلی‌آمپر · خاکستری فضایی',
        colorName: 'خاکستری فضایی',
        colorHex: '#4b5563',
        optionGroupLabel: 'ظرفیت',
        optionValue: '20,000mAh · 100W PD',
        price: 4650000,
        originalPrice: 5400000,
        stock: 12,
        image: powerbank100wImg,
      },
      {
        id: 'pb-10k-silver',
        label: '۱۰٬۰۰۰ میلی‌آمپر · نقره‌ای',
        colorName: 'نقره‌ای',
        colorHex: '#9ca3af',
        optionGroupLabel: 'ظرفیت',
        optionValue: '10,000mAh · 45W PD',
        price: 2950000,
        stock: 16,
        image: powerbank100wImg,
      },
    ],
    specs: [
      { label: 'حداکثر توان خروجی', value: '۱۰۰ وات از درگاه USB-C1' },
      { label: 'درگاه‌ها', value: '۲ عدد USB-C + ۱ عدد USB-A' },
      { label: 'نمایشگر', value: 'پنل دیجیتال نمایش دقیق درصد شارژ' },
      { label: 'اقلام همراه', value: 'کابل بافته‌شده USB-C به USB-C یک‌متری' },
    ],
    faqs: [
      {
        question: 'آیا برای شارژ مک‌بوک و لپ‌تاپ‌های USB-C مناسب است؟',
        answer: 'بله، نسخه ۲۰٬۰۰۰ میلی‌آمپر با خروجی ۱۰۰ وات توان کامل شارژ لپ‌تاپ‌های مدرن را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'tawata-phone-a5',
    title: 'گوشی هوشمند تاواتا مدل A5 5G ظرفیت ۱۲۸ گیگابایت',
    englishModel: 'TAWATA A5 5G',
    brandName: 'TAWATA',
    categoryId: 'smartphones',
    categoryLabel: 'گوشی و تبلت',
    image: compactPhoneSvg,
    gallery: [compactPhoneSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'گوشی خوش‌دست ۶.۱ اینچی با پشتیبانی از 5G، وزن سبک و نمایشگر ۹۰ هرتزی.',
    fullDescription:
      'مدل A5 5G گزینه‌ای متعادل و جمع‌وجور برای کاربرانی است که گوشی سبک با کارایی روان در شبکه‌های نسل پنجم می‌خواهند.',
    variants: [
      {
        id: 'a5-frost-128',
        label: 'نقره‌ای مات · ۱۲۸ گیگابایت',
        colorName: 'نقره‌ای مات',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'حافظه داخلی',
        optionValue: '128GB / 8GB RAM',
        price: 18400000,
        originalPrice: 20200000,
        stock: 7,
        image: compactPhoneSvg,
      },
      {
        id: 'a5-ocean-256',
        label: 'آبی اقیانوسی · ۲۵۶ گیگابایت',
        colorName: 'آبی اقیانوسی',
        colorHex: '#1d4ed8',
        optionGroupLabel: 'حافظه داخلی',
        optionValue: '256GB / 8GB RAM',
        price: 21300000,
        stock: 4,
        image: compactPhoneSvg,
      },
    ],
    specs: [
      { label: 'صفحه‌نمایش', value: '۶.۱ اینچ AMOLED FHD+' },
      { label: 'شبکه', value: '5G دو سیم‌کارت هم‌زمان' },
      { label: 'باتری', value: '۴۴۰۰ میلی‌آمپر ساعت' },
    ],
    faqs: [
      {
        question: 'آیا درگاه کارت حافظه دارد؟',
        answer: 'این مدل تنها از حافظه پرسرعت داخلی UFS پشتیبانی می‌کند.',
      },
    ],
  },
  {
    id: 'tawata-gan-65w',
    title: 'شارژر دیواری ۶۵ وات GaN سه پورت تاواتا',
    englishModel: 'TAWATA GaN 65W Trio',
    brandName: 'TAWATA',
    categoryId: 'power',
    categoryLabel: 'شارژر و پاوربانک',
    image: ganChargerSvg,
    gallery: [ganChargerSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'آداپتور شارژ سریع GaN با دو درگاه USB-C و یک درگاه USB-A بدون داغ‌شدن.',
    fullDescription:
      'آداپتور ۶۵ وات GaN جایگزین سه شارژر مجزا روی میز کار یا داخل کیف سفر می‌شود و جریان خروجی را به‌صورت هوشمند بین دستگاه‌ها تقسیم می‌کند.',
    variants: [
      {
        id: 'gan-65w-single',
        label: 'مدل استاندارد ۶۵ وات',
        colorName: 'سرمه‌ای ذغالی',
        colorHex: '#1e293b',
        optionGroupLabel: 'توان خروجی',
        optionValue: '65W GaN (2x C + 1x A)',
        price: 1680000,
        originalPrice: 1980000,
        stock: 25,
        image: ganChargerSvg,
      },
    ],
    specs: [
      { label: 'فناوری نیمه‌رسانا', value: 'Gallium Nitride (GaN) نسل سوم' },
      { label: 'پروتکل‌های شارژ', value: 'PD 3.0 · PPS · QC 4.0+' },
      { label: 'تعداد خروجی', value: '۳ درگاه هم‌زمان' },
    ],
    faqs: [
      {
        question: 'آیا دوشاخه با پریزهای استاندارد ایران سازگار است؟',
        answer: 'بله، سری دوشاخه گرد استاندارد EU بدون نیاز به تبدیل در پریز قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'tawata-speaker-pulse',
    title: 'اسپیکر بلوتوث قابل حمل تاواتا مدل Pulse Move',
    englishModel: 'TAWATA Pulse Move',
    brandName: 'TAWATA',
    categoryId: 'audio',
    categoryLabel: 'هدفون و صدا',
    image: bluetoothSpeakerSvg,
    gallery: [bluetoothSpeakerSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'اسپیکر استوانه‌ای با پخش ۳۶۰ درجه، روکش بافت مقاوم و استاندارد IP67.',
    fullDescription:
      'Pulse Move صدای فراگیر و شفاف را در ابعادی متناسب با کوله‌پشتی ارائه می‌دهد و با یک بار شارژ تا ۱۶ ساعت موسیقی پخش می‌کند.',
    variants: [
      {
        id: 'pulse-slate',
        label: 'ذغالی مات',
        colorName: 'ذغالی مات',
        colorHex: '#1e293b',
        optionGroupLabel: 'نسخه',
        optionValue: '24W Stereo · IP67',
        price: 3450000,
        stock: 10,
        image: bluetoothSpeakerSvg,
      },
    ],
    specs: [
      { label: 'توان خروجی', value: '۲۴ وات RMS با رادیاتور پسیو بیس' },
      { label: 'مقاومت محیطی', value: 'IP67 ضد گردوغبار و پاشش آب' },
      { label: 'اتصال', value: 'Bluetooth 5.3 با برد ۱۵ متر' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان دو اسپیکر را به‌صورت استریو به هم متصل کرد؟',
        answer: 'بله، از حالت جفت‌سازی بی‌سیم TWS پشتیبانی می‌کند.',
      },
    ],
  },
  {
    id: 'tawata-case-aramid',
    title: 'قاب مگ‌سیف الیاف آرامید تاواتا مناسب سری T1',
    englishModel: 'TAWATA Aramid MagCase',
    brandName: 'TAWATA',
    categoryId: 'accessories',
    categoryLabel: 'لوازم جانبی',
    image: magsafeCaseSvg,
    gallery: [magsafeCaseSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'قاب فوق‌نازک با بافت آرامید ضدخش، حلقه مگنتی قوی و لبه محافظ دوربین.',
    fullDescription:
      'برای محافظت روزمره بدون اضافه‌کردن ضخامت به گوشی، قاب آرامید تاواتا با آهن‌ربای یکپارچه MagSafe بهترین انتخاب است.',
    variants: [
      {
        id: 'case-aramid-std',
        label: 'بافت کربن تیره',
        colorName: 'کربن تیره',
        colorHex: '#0f172a',
        optionGroupLabel: 'سازگاری',
        optionValue: 'TAWATA T1 / T1 Pro',
        price: 890000,
        originalPrice: 1100000,
        stock: 30,
        image: magsafeCaseSvg,
      },
    ],
    specs: [
      { label: 'ضخامت', value: '۱.۲ میلی‌متر' },
      { label: 'متریال', value: 'الیاف آرامید بافته‌شده + لبه فلزی دوربین' },
      { label: 'شارژ بی‌سیم', value: 'سازگار کامل با شارژرهای مگنتی' },
    ],
    faqs: [
      {
        question: 'آیا روی شارژ بی‌سیم تداخل ایجاد می‌کند؟',
        answer: 'خیر، حلقه مگنتی داخلی دقیقاً هم‌راستای سیم‌پیچ شارژ گوشی قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'tawata-stand-3in1',
    title: 'پایه شارژ وایرلس مگنتی ۳ در ۱ آلومینیومی تاواتا',
    englishModel: 'TAWATA MagDock 3-in-1',
    brandName: 'Belkin-Style',
    categoryId: 'power',
    categoryLabel: 'شارژر و پاوربانک',
    image: magneticStandSvg,
    gallery: [magneticStandSvg],
    hasVariants: false,
    shortDescription:
      'استند رومیزی آلومینیومی برای شارژ هم‌زمان گوشی، ساعت هوشمند و کیس ایرباد.',
    fullDescription:
      'میز کار خود را با یک پایه یکپارچه و شکیل منظم کنید؛ پایه سنگین ضدلغزش و بازوی مگنتی ۱۵ واتی تجربه استفاده راحت در حالت افقی و عمودی می‌سازد.',
    variants: [
      {
        id: 'stand-alu-std',
        label: 'آلومینیوم نقره‌ای / مشکی',
        colorName: 'نقره‌ای و مشکی',
        colorHex: '#64748b',
        optionGroupLabel: 'توان کلی',
        optionValue: '15W Phone + 5W Watch + 5W Buds',
        price: 4150000,
        stock: 8,
        image: magneticStandSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'آلومینیوم CNC و سیلیکون نرم' },
      { label: 'خروجی گوشی', value: '۱۵ وات شارژ بی‌سیم مگنتی' },
      { label: 'ورودی تغذیه', value: 'USB-C (آداپتور ۳۰ وات به بالا توصیه می‌شود)' },
    ],
    faqs: [],
  },
  {
    id: 'tawata-tablet-12',
    title: 'تبلت ۱۲ اینچی تاواتا مدل Slate Tab Ultra همراه قلم',
    englishModel: 'TAWATA Slate Tab 12',
    brandName: 'TAWATA',
    categoryId: 'smartphones',
    categoryLabel: 'گوشی و تبلت',
    image: tabletProSvg,
    gallery: [tabletProSvg],
    hasVariants: true,
    shortDescription:
      'تبلت باریک با صفحه‌نمایش ۱۲ اینچ OLED و قلم مغناطیسی حساس به فشار.',
    fullDescription:
      'Slate Tab 12 برای طراحی دیجیتال، مطالعه و کارهای چندوظیفه‌ای ساخته شده است و همراه با قلم کم‌تأخیر داخل بسته عرضه می‌شود.',
    variants: [
      {
        id: 'tab-256-slate',
        label: 'خاکستری تیره · ۲۵۶ گیگابایت',
        colorName: 'خاکستری تیره',
        colorHex: '#334155',
        optionGroupLabel: 'حافظه',
        optionValue: '256GB Wi-Fi',
        price: 29800000,
        originalPrice: 32500000,
        stock: 5,
        image: tabletProSvg,
      },
      {
        id: 'tab-512-silver',
        label: 'نقره‌ای · ۵۱۲ گیگابایت',
        colorName: 'نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'حافظه',
        optionValue: '512GB Wi-Fi + 5G',
        price: 34900000,
        stock: 3,
        image: tabletProSvg,
      },
    ],
    specs: [
      { label: 'نمایشگر', value: '۱۲.۱ اینچ OLED 2.8K ۱۲۰ هرتز' },
      { label: 'قلم همراه', value: 'پشتیبانی از ۴۰۹۶ سطح فشار و شارژ مغناطیسی' },
      { label: 'سیستم صوتی', value: 'چهار بلندگوی استریو' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
