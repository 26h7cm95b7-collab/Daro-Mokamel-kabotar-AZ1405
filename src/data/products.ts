export type CategoryId =
  | 'medicine'
  | 'supplement'
  | 'vitamin'
  | 'booster'
  | 'hygiene'
  | 'equipment';

export interface Product {
  id: string;
  name: string;
  detailTitle: string;
  shopName?: string;
  brand: string;
  category: CategoryId;
  available: boolean;
  featuredOnHome: boolean;
  homeOrder?: number;
  shopOrder: number;
  popularity: number;
  image: string;
  alt: string;
  searchKeywords: string;
  packageSize: string;
  manufacturer: string;
  registrationCode: string;
  shortDescription: string;
  verifiedDescription: string;
  ingredientsAndLicense: string[];
  manufacturerCompliance: string;
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBS4d_FRKAKdkrM9-TKX7bbBF3AWuICXFI1oRs-ewZArO1rgDcQgpxWOaPmbbdc965s8P7I410ilSwiebmmDTQn0TxQUS-GAlohsvJ2YVEOeYZnc3c1ztGbUFTnqwdkOz1ejYbCZrfChDvccktQeYI1uDd17nh6Hw43PmzHXtkJfZurVgGmoVbFQI2Ga1dT3boBUqim499oUrpvS6sMj_-12Rckpfvf8ufiZ8vCXb1thaYUGqz8kY92Kllp';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCzzbOzlKsKUF1jRa0v6vUvM-PKvrN6Xk3LJf7_Zzl1i4FIRuYCxi8tsBmyusFJNt3W2HT0A9dvBxuS_1s2YLFcCbU_k1NDhJkiGebaWMo2aB_lSbzDN56rLbF3KTQCuaU1lByFsT0JL0fGZavAUrf6AoQRkkS7zb_bmWyWtKDJaND0mvvQ_upphyADCelbByBRk1jHP16Aag4Xt0vwRYD4pHU4ZGurEF-ZvrYT15TGJ2ch9qoqBOw3vaPC';

export const TELEGRAM_SUPPORT_URL = 'https://t.me/AZ_Pigeon_Support';

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  icon: string;
  badgeStyle: 'primary' | 'accent';
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'medicine', title: 'داروهای کبوتر', icon: 'medication', badgeStyle: 'primary' },
  { id: 'supplement', title: 'مکمل‌های غذایی', icon: 'nutrition', badgeStyle: 'accent' },
  { id: 'vitamin', title: 'ویتامین‌ها', icon: 'science', badgeStyle: 'primary' },
  { id: 'booster', title: 'محصولات تقویتی', icon: 'bolt', badgeStyle: 'accent' },
  { id: 'hygiene', title: 'محصولات بهداشتی و مراقبتی', icon: 'clean_hands', badgeStyle: 'primary' },
  { id: 'equipment', title: 'تجهیزات و لوازم کبوتر', icon: 'inventory_2', badgeStyle: 'accent' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'tricho-plus',
    name: 'پودر تریکو پلاس ۲۵۰ گرم (Tricho Plus)',
    detailTitle: 'پودر تریکو پلاس ۲۵۰ گرم (Oropharma Tricho Plus)',
    brand: 'Versele-Laga Oropharma',
    category: 'medicine',
    available: true,
    featuredOnHome: true,
    homeOrder: 1,
    shopOrder: 1,
    popularity: 100,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC_jmPcH0FqNDmfHX2DQctCvE8kqHLHsu7CqohOENn3km93bnvHGr-ZiWBbXV20zAW-FZYbq61ORfnjbj9zibJ7vNlIu04GsXTweq6vJwj1UXcjTYr35JEwrRX4Qz5d3zHxzpTXMxpzh48z9joYdepfb49c551_AUrklhHLVGZcvacv0RKe7FyoGGy4yYYPH8HYEk3wVHH7QvbGm1b-IxCxJHz-wfQEkUGRIHE8CMN4pVJjUUvKjHimrUPL',
    alt: 'پودر تریکو پلاس ورسله لاگا ۲۵۰ گرم',
    searchKeywords: 'پودر تریکو پلاس ۲۵۰ گرم Versele-Laga Oropharma Tricho Plus',
    packageSize: '۲۵۰ گرم (پودر محلول در آب)',
    manufacturer: 'Versele-Laga NV — بلژیک',
    registrationCode: 'LOT 18073 309 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'پودر محلول در آب آشامیدنی ویژه کبوتر، عرضه‌شده در بسته‌بندی اصلی کارخانه Versele-Laga Oropharma. اطلاعات این صفحه بر اساس برچسب رسمی تولیدکننده درج شده و قابل ویرایش است.',
    verifiedDescription:
      'محصول Tricho Plus در بسته‌بندی ۲۵۰ گرمی به صورت پودر محلول در آب آشامیدنی ویژه کبوتر توسط شرکت Versele-Laga Oropharma تولید می‌شود. تمامی توضیحات این بخش صرفاً بر اساس اطلاعات تاییدشده برچسب تولیدکننده درج می‌گردد و فروشگاه AZ از ارائه ادعاهای درمانی یا تجویز خودسرانه خودداری می‌کند.',
    ingredientsAndLicense: [
      'غلظت درج‌شده روی بسته‌بندی: ۵۰ میلی‌گرم در گرم (مطابق برچسب اصلی محصول)',
      'فرم محصول: پودر محلول در آب آشامیدنی کبوتر',
      'شماره مجوز و سری ساخت: بر اساس کد درج‌شده روی قوطی اصلی (قابل ویرایش توسط مدیر فروشگاه)',
    ],
    manufacturerCompliance:
      'تولیدکننده: Versele-Laga NV (Oropharma) — بلژیک. توجه: عرضه داروهای دامپزشکی مشمول مقررات، صرفاً به خریداران واجد شرایط قانونی انجام می‌شود. پیش از مصرف، دستورالعمل رسمی روی بسته‌بندی یا نظر دامپزشک متخصص را ملاک قرار دهید.',
  },
  {
    id: 'parastop',
    name: 'پاراستاپ (ParaStop)',
    detailTitle: 'پاراستاپ (Belgica de Weerd ParaStop)',
    brand: 'Belgica de Weerd',
    category: 'medicine',
    available: true,
    featuredOnHome: true,
    homeOrder: 2,
    shopOrder: 2,
    popularity: 95,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC6YDzUfTSmXDlU4md2x41rxd_nh-If1ky3FJHSKgHUIns6ZXtKum8ADxLT8J50-lVlyhFSG289hH9XK0_IyGRXU7xpph2n2slGgAAOMHaQ88nD6iVeVR5RdbxgAyfwkCpdP_iExLbPGRUbYQbvp2y-6XNaVaHNiOucKdEOp9KCCcwUtaznCPToz8Ck9_ft2DGGQfw-sQS6ydWydS59FtbzTyfpaRdqienYXZ3x6OdxXErjlVbJNhQ98uA',
    alt: 'پاراستاپ بلژیکا دی ورد',
    searchKeywords: 'پاراستاپ ParaStop Belgica de Weerd',
    packageSize: 'قوطی / بسته‌بندی استاندارد کارخانه',
    manufacturer: 'Belgica de Weerd — هلند',
    registrationCode: 'BDW-PS-01 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'محصول تخصصی برند Belgica de Weerd ویژه کبوتر در بسته‌بندی اصلی کارخانه. مشخصات فنی بر اساس برچسب رسمی تولیدکننده ارائه می‌شود.',
    verifiedDescription:
      'محصول ParaStop تولید شرکت Belgica de Weerd در بسته‌بندی اصلی و پلمب کارخانه عرضه می‌شود. اطلاعات فنی و نحوه نگهداری این محصول مطابق با دستورالعمل رسمی درج‌شده روی بسته‌بندی اصلی است.',
    ingredientsAndLicense: [
      'فرم محصول: پودر / محلول تخصصی ویژه کبوتر مطابق برچسب تولیدکننده',
      'بسته‌بندی: پلمب کارخانه Belgica de Weerd',
      'شماره مجوز و سری ساخت: درج‌شده روی برچسب اصلی محصول',
    ],
    manufacturerCompliance:
      'تولیدکننده: Belgica de Weerd — هلند. عرضه داروهای دامپزشکی صرفاً برای خریداران مجاز قانونی و با رعایت دستورالعمل رسمی بسته‌بندی یا نظر دامپزشک انجام می‌شود.',
  },
  {
    id: 'muscle-power-plus',
    name: 'مکمل عضله‌ساز ماسکل پاور پلاس ۲۵۰ گرم',
    detailTitle: 'مکمل عضله‌ساز ماسکل پاور پلاس ۲۵۰ گرم (Muscle Power Plus)',
    shopName: 'مکمل ماسکل پاور پلاس ۲۵۰ گرم',
    brand: 'Versele-Laga Oropharma',
    category: 'booster',
    available: true,
    featuredOnHome: true,
    homeOrder: 3,
    shopOrder: 4,
    popularity: 88,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDfga-S_otnuHfsPBiJjCQjzaYuxN7IYI3x5aMQKvbh9t5uxJmxYnl8ZjGHEJS44EaBXq1zUHvbYDQ_UU8bn8oGiQ5aTJpkCDttcpbtYTyozwrQ45lGa7fZ5PYYHV9l0rh2i7kQ6DWCjyg5jDBqMD8L-Wtdkm4FHvRSFs73IALMq7lXIocP1-QBn9KHkGm8m-fs8FO1ces-RNVMn9Pfv-NQpjdWlpvGH6l2KG2UjUjeHm6xZwFsFh6_dmg',
    alt: 'ماسکل پاور پلاس ۲۵۰ گرم',
    searchKeywords: 'ماسکل پاور پلاس Muscle Power Plus Versele-Laga Oropharma مکمل تقویتی',
    packageSize: '۲۵۰ گرم (بسته‌بندی پلمب کارخانه)',
    manufacturer: 'Versele-Laga NV — بلژیک',
    registrationCode: 'VL-MPP-250 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'مکمل تغذیه‌ای و تقویتی کبوتر در وزن ۲۵۰ گرم از مجموعه محصولات Oropharma شرکت Versele-Laga با مشخصات رسمی تولیدکننده.',
    verifiedDescription:
      'مکمل تغذیه‌ای Muscle Power Plus در بسته‌بندی ۲۵۰ گرمی توسط شرکت Versele-Laga Oropharma تولید شده و جهت استفاده در جیره غذایی کبوتر طبق جدول مصرف درج‌شده روی بسته‌بندی عرضه می‌شود.',
    ingredientsAndLicense: [
      'وزن خالص: ۲۵۰ گرم',
      'گروه محصول: مکمل غذایی و تقویتی ویژه کبوتر',
      'شماره سری ساخت و تاریخ انقضا: درج‌شده روی بدنه قوطی اصلی',
    ],
    manufacturerCompliance:
      'تولیدکننده: Versele-Laga NV (Oropharma) — بلژیک. مصرف این مکمل باید مطابق میزان توصیه‌شده روی برچسب اصلی تولیدکننده انجام شود.',
  },
  {
    id: 'probac-1000',
    name: 'پروباک ۱۰۰۰ (Probac 1000)',
    detailTitle: 'پروباک ۱۰۰۰ — پروبیوتیک و الکترولیت (Dr. Brockamp Probac 1000)',
    shopName: 'پروباک ۱۰۰۰ (پروبیوتیک و الکترولیت)',
    brand: 'Dr. Brockamp',
    category: 'supplement',
    available: true,
    featuredOnHome: true,
    homeOrder: 4,
    shopOrder: 5,
    popularity: 92,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDHaKWx7t1mRvpYzr0hSD5l9rm_1rDOOg_eAt-bZ8s--RVVCbpd8cksFdjGlXmI5dh12N-IgDzX_yC4B1CrNiHBVEp1Ttua3IkOkcT-y9WpiTo9LTPv4A8upoC4tIKnapcSRc5QQNhCExggMFqvfprHlrGgzeyHYXLkrhkKuJSJ7aWPe7nsAgulFf2WX_5PsBY4cn6mDhGXYkN7mNWajKekDAYGPtXfeIQlkAJTXzPTbODCsJNB7VAywYHQ',
    alt: 'پروبیوتیک و الکترولیت پروباک ۱۰۰۰ دکتر بروکمپ',
    searchKeywords: 'پروباک ۱۰۰۰ Probac 1000 Dr. Brockamp پروبیوتیک الکترولیت مکمل',
    packageSize: 'بسته‌بندی اصلی کارخانه Dr. Brockamp',
    manufacturer: 'Dr. Brockamp — آلمان',
    registrationCode: 'DB-P1000 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'ترکیب پروبیوتیک و الکترولیت ویژه کبوتر از برند تخصصی Dr. Brockamp، عرضه‌شده با بسته‌بندی اصلی و اطلاعات شفاف سازنده.',
    verifiedDescription:
      'محصول Probac 1000 ساخت شرکت Dr. Brockamp آلمان به عنوان مکمل غذایی حاوی پروبیوتیک و الکترولیت برای کبوتر عرضه می‌شود. تمام مشخصات تغذیه‌ای مطابق برچسب رسمی سازنده است.',
    ingredientsAndLicense: [
      'فرم محصول: پودر محلول در آب / قابل ترکیب با دان',
      'حاوی: باکتری‌های پروبیوتیک و الکترولیت‌های متعادل مطابق برچسب سازنده',
      'شماره سری ساخت: درج‌شده روی بسته‌بندی اصلی Dr. Brockamp',
    ],
    manufacturerCompliance:
      'تولیدکننده: Dr. Brockamp — آلمان. در جای خشک و خنک و دور از نور مستقیم خورشید نگهداری شود.',
  },
  {
    id: 'orni-special',
    name: 'اورنی اسپشیال (Orni Special)',
    detailTitle: 'اورنی اسپشیال (Belgica de Weerd Orni Special)',
    brand: 'Belgica de Weerd',
    category: 'medicine',
    available: true,
    featuredOnHome: true,
    homeOrder: 5,
    shopOrder: 3,
    popularity: 90,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBWrx0KL4rkdzKaeckuCUYXgPuqR9rI9qCAMFOCvo7Ps5I2aewrZ_H0GHWuFa_ZzVE7utXWFAJEyHbr2gCTzN75rxu45cmg76apDcc04plFzF8OcDs7i9cw8iKIur3rdbZM2pa6cjJ50PwrmLfQ1JayjnmwoSik3aOK2FO0pmb-KFssKBCKb9VHRUFg2LvMR5N9IMcvAH6LC24MCGEl4BpzegTWvnGGnb-r3FtK6ussYwRokJULV2bPJWg',
    alt: 'اورنی اسپشیال بلژیکا دی ورد',
    searchKeywords: 'اورنی اسپشیال Orni Special Belgica de Weerd',
    packageSize: 'بسته‌بندی اصلی کارخانه Belgica de Weerd',
    manufacturer: 'Belgica de Weerd — هلند',
    registrationCode: 'BDW-OS-02 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'فرآورده تخصصی برند Belgica de Weerd برای کبوتر در بسته‌بندی استاندارد کارخانه، همراه با برچسب رسمی و کد اصالت تولیدکننده.',
    verifiedDescription:
      'محصول Orni Special توسط شرکت Belgica de Weerd تولید شده و صرفاً بر اساس اطلاعات رسمی درج‌شده روی بسته‌بندی و برای خریداران واجد شرایط قانونی عرضه می‌گردد.',
    ingredientsAndLicense: [
      'فرم محصول: پودر محلول در آب آشامیدنی کبوتر',
      'استاندارد بسته‌بندی: پلمب کارخانه Belgica de Weerd',
      'شماره مجوز و سری ساخت: درج‌شده روی بسته‌بندی اصلی',
    ],
    manufacturerCompliance:
      'تولیدکننده: Belgica de Weerd — هلند. عرضه داروهای دامپزشکی تحت نظارت و صرفاً بر اساس مقررات جاری دامپزشکی انجام می‌شود.',
  },
  {
    id: 'belgawormac-tablets',
    name: 'قرص بلگاورمک بسته ۵۰ عددی (BelgaWormac)',
    detailTitle: 'قرص بلگاورمک بسته ۵۰ عددی (Belgica de Weerd BelgaWormac)',
    shopName: 'قرص بلگاورمک بسته ۵۰ عددی',
    brand: 'Belgica de Weerd',
    category: 'medicine',
    available: true,
    featuredOnHome: true,
    homeOrder: 6,
    shopOrder: 7,
    popularity: 85,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC9P5MFV5Ax3FYImZrVEOU2FuuYCJGxhRYT0Req4lUhMagOfvM9dNfUFdCfWqn0iyJK5--mt0DscSwclrP5iUz_htGmS4wwgk6gRP0ldrk1Qo465m_mNl8MQBgynn9kzyQhe79QE-vpwsdY9gjCxHFGkK0yn87X6ySuKSfDEvRxGA9VM4b78VRPruwjn4D_m_pF3w1tM8sNNVFeHTU8ZuGjd7YSkN2mNrBRW8opxBV3RFv6H4kpZDji3Rqj',
    alt: 'قرص بلگاورمک ۵۰ عددی',
    searchKeywords: 'قرص بلگاورمک ۵۰ عددی BelgaWormac Tablets Belgica de Weerd',
    packageSize: 'بسته ۵۰ عددی (قرص)',
    manufacturer: 'Belgica de Weerd — هلند',
    registrationCode: 'BDW-BWT-50 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'قرص BelgaWormac در بسته‌بندی ۵۰ عددی محصول شرکت Belgica de Weerd، عرضه‌شده با بسته‌بندی اصلی کارخانه.',
    verifiedDescription:
      'بسته ۵۰ عددی قرص BelgaWormac تولید شرکت Belgica de Weerd بوده و تمامی مشخصات آن مطابق برچسب رسمی شرکت سازنده ارائه می‌شود.',
    ingredientsAndLicense: [
      'تعداد در بسته: ۵۰ عدد قرص',
      'فرم محصول: قرص خوراکی ویژه کبوتر',
      'سری ساخت و تاریخ انقضا: درج‌شده روی جعبه اصلی',
    ],
    manufacturerCompliance:
      'تولیدکننده: Belgica de Weerd — هلند. پیش از مصرف، دستورالعمل رسمی درج‌شده روی جعبه یا نظر دامپزشک را رعایت فرمایید.',
  },
  {
    id: 'cocci-tricho-mix',
    name: 'پودر کوکسی تریکو میکس (Cocci-Tricho-Mix)',
    detailTitle: 'پودر کوکسی تریکو میکس (Travipharma Cocci-Tricho-Mix)',
    shopName: 'پودر کوکسی تریکو میکس',
    brand: 'Travipharma',
    category: 'medicine',
    available: true,
    featuredOnHome: true,
    homeOrder: 7,
    shopOrder: 9,
    popularity: 84,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC-7zS0565Cz_eMvc204yGgTWJuuT90VIHEyB5kVJYKt5oiLsAUDHCZ9LbhGMqAPKId5sHfS-CmMyw8J174Y6lBLEV5N8ieAG7DhXSJlNp1Zvg-2vV1GXBSMkwX01In5NnMcIILBNJ2MHgEvVwCo3mThcBQwYpBlo0ZAex4WYv-5A1kPxhNZEY8doDC_xjCE66WPeFyFLKEzUHMhNC_nLixTcEgV2aqWZUGRxIdEV5IeR5sjmFJ5kI7Qjfr',
    alt: 'کوکسی تریکو میکس تراوی‌فارما',
    searchKeywords: 'کوکسی تریکو میکس Cocci-Tricho-Mix Travipharma',
    packageSize: 'بسته‌بندی اصلی کارخانه Travipharma',
    manufacturer: 'Travipharma — بلژیک',
    registrationCode: 'TP-CTM-01 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'پودر محلول در آب Cocci-Tricho-Mix از برند تخصصی Travipharma، عرضه‌شده با بسته‌بندی اصلی و اطلاعات سازنده.',
    verifiedDescription:
      'پودر Cocci-Tricho-Mix محصول شرکت Travipharma بوده و اطلاعات فنی آن صرفاً بر اساس برچسب اصلی تولیدکننده درج شده است.',
    ingredientsAndLicense: [
      'فرم محصول: پودر محلول در آب آشامیدنی کبوتر',
      'برند سازنده: Travipharma',
      'شماره مجوز و سری ساخت: مطابق برچسب قوطی اصلی',
    ],
    manufacturerCompliance:
      'تولیدکننده: Travipharma — بلژیک. عرضه داروهای دامپزشکی صرفاً برای خریداران مجاز قانونی انجام می‌شود.',
  },
  {
    id: 'canker-100-plus',
    name: 'کنکر ۱۰۰ پلاس و تولترا گارد ۵۰ گرم',
    detailTitle: 'کنکر ۱۰۰ پلاس و تولترا گارد ۵۰ گرم (Canker 100 Plus & Toltra-Guard)',
    brand: 'Achiupharma',
    category: 'medicine',
    available: false,
    featuredOnHome: true,
    homeOrder: 8,
    shopOrder: 10,
    popularity: 76,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD9xESdayIxYgBFu-WlhdkgvGzygxsGQTbkfdDINokFLLGFwEf8FP_o8PlmtlczvnE37YqkrsXG6_r_DFlSPnusTBpDe9Ys92zysUZsSs5WH6ihC3-2GxTsr6WvVIWRD-uUCFKm7pXU2XqkRkBidLbWOaLntPHcIl395z-UlIqO3wUvLwkSB7Fb73MAH1sFrqy0T3BSqZf-PEBHaF7Ii3omvP8WHl7usTTw5kOUC7gCabE-HHXOZYd0zIE',
    alt: 'کنکر ۱۰۰ پلاس و تولترا گارد آشیوفارما',
    searchKeywords: 'کنکر ۱۰۰ پلاس تولترا گارد Canker 100 Plus Toltra-Guard Achiupharma',
    packageSize: '۵۰ گرم (در حال حاضر ناموجود)',
    manufacturer: 'Achiupharma',
    registrationCode: 'AP-CG-50 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'محصول ۵۰ گرمی کنکر ۱۰۰ پلاس و تولترا گارد از برند Achiupharma. در حال حاضر موجودی انبار به اتمام رسیده و امکان استعلام زمان شارژ مجدد از طریق تلگرام وجود دارد.',
    verifiedDescription:
      'محصول Canker 100 Plus & Toltra-Guard در بسته‌بندی ۵۰ گرمی از شرکت Achiupharma. جهت اطلاع از زمان موجود شدن مجدد، می‌توانید از طریق پشتیبانی تلگرام AZ استعلام بگیرید.',
    ingredientsAndLicense: [
      'وزن بسته‌بندی: ۵۰ گرم',
      'وضعیت موجودی: ناموجود در انبار (امکان استعلام زمان تامین)',
      'شماره سری ساخت: مطابق برچسب کارخانه سازنده',
    ],
    manufacturerCompliance:
      'تولیدکننده: Achiupharma. عرضه داروهای دامپزشکی مشمول مقررات صرفاً به خریداران واجد شرایط قانونی انجام می‌گیرد.',
  },
  {
    id: 'belgawormac-liquid',
    name: 'محلول بلگاورمک (BelgaWormac)',
    detailTitle: 'محلول بلگاورمک (Belgica de Weerd BelgaWormac Liquid)',
    brand: 'Belgica de Weerd',
    category: 'medicine',
    available: true,
    featuredOnHome: false,
    shopOrder: 6,
    popularity: 86,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCoNkOL8-eWvkm-Op-qX1QkbVv7GNzj2XTWjrOTvV16TtLUJUhiYRkUHhxQ6hj9Pivj51ZJkyo3Ugn9AXgvhfWUMbf6HyzD_2y6u9-eSatb0pSBTfUPMQKBVchvSxfrr8yhyf5Sftj3YDJVxn22-UbuZU7q9kF3UbqJgDIt-4_YsA0AIclAUKmijBOK3mtEij8xLDDdM3ePXXzEGzDEmiBp52kW4i5Aw52yctIxbLqBoqPrUgK-tdY-VK-Q',
    alt: 'محلول بلگاورمک',
    searchKeywords: 'محلول بلگاورمک BelgaWormac Liquid Belgica de Weerd',
    packageSize: 'بطری محلول استاندارد کارخانه',
    manufacturer: 'Belgica de Weerd — هلند',
    registrationCode: 'BDW-BWL-01 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'فرآورده مایع BelgaWormac محصول شرکت Belgica de Weerd با بسته‌بندی اصلی کارخانه و مشخصات درج‌شده تولیدکننده.',
    verifiedDescription:
      'محلول BelgaWormac تولید شرکت Belgica de Weerd است و اطلاعات مصرف آن مطابق دستورالعمل رسمی روی بطری اصلی محصول ارائه می‌شود.',
    ingredientsAndLicense: [
      'فرم محصول: محلول مایع قابل مخلوط شدن در آب آشامیدنی',
      'بسته‌بندی: بطری پلمب اصلی Belgica de Weerd',
      'سری ساخت و تاریخ انقضا: درج‌شده روی برچسب بطری',
    ],
    manufacturerCompliance:
      'تولیدکننده: Belgica de Weerd — هلند. پیش از مصرف، دستورالعمل رسمی تولیدکننده یا راهنمایی دامپزشک متخصص را ملاک قرار دهید.',
  },
  {
    id: 'bs-powder',
    name: 'پودر بی‌اس (BS)',
    detailTitle: 'پودر بی‌اس (Belgica de Weerd BS)',
    brand: 'Belgica de Weerd',
    category: 'hygiene',
    available: true,
    featuredOnHome: false,
    shopOrder: 8,
    popularity: 82,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgg4canFcUPj7U7-qbAs1xF6VN5jkuVYd7fig1OF4jIfOYcj8Bw5Zd3dG4ETRBuQ9x2SEJXcEiIjo5ghshAZexiC3ugJXkT93Y3AjnOBBS1DcR67oVu0-Z48GYgudZMpMCwLxNQe3GdifiC8tSME7YLTpTNrTfR-90o0DEZLlCVlBoMamFxyPu4coMOBFfW9LLwPzzP-PMy6WgyuHn7a64v9Bq4PO6iMuPadHsPMm-SpJg9sBCX5C8rio',
    alt: 'بی اس بلژیکا دی ورد',
    searchKeywords: 'بی اس BS Belgica de Weerd بهداشتی مراقبتی',
    packageSize: 'ساشه / بسته‌بندی اصلی کارخانه',
    manufacturer: 'Belgica de Weerd — هلند',
    registrationCode: 'BDW-BS-01 — ثبت دامپزشکی قابل درج',
    shortDescription:
      'محصول مراقبتی و بهداشتی بی‌اس (BS) از برند معتبر Belgica de Weerd در بسته‌بندی اصلی و پلمب کارخانه.',
    verifiedDescription:
      'پودر BS ساخت شرکت Belgica de Weerd جهت مراقبت و حفظ شرایط استاندارد نگهداری کبوتر طبق دستورالعمل رسمی تولیدکننده عرضه می‌شود.',
    ingredientsAndLicense: [
      'فرم محصول: پودر محلول در آب آشامیدنی',
      'بسته‌بندی: ساشه / قوطی استاندارد Belgica de Weerd',
      'سری ساخت: درج‌شده روی بسته‌بندی اصلی',
    ],
    manufacturerCompliance:
      'تولیدکننده: Belgica de Weerd — هلند. در محیط خشک و خنک و دور از دسترس کودکان نگهداری شود.',
  },
];

export function formatPersianNumber(num: number): string {
  return num.toLocaleString('fa-IR');
}

export function getTelegramProductUrl(productName: string): string {
  const message = encodeURIComponent(`سلام، استعلام قیمت محصول: ${productName}`);
  return `${TELEGRAM_SUPPORT_URL}?text=${message}`;
}
