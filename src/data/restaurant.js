/**
 * ==========================================================================
 *  بيانات المطعم — عدّل من هنا فقط
 * --------------------------------------------------------------------------
 *  كل الاسم / العنوان / أرقام التليفون / السوشيال بتتقرأ من الملف ده.
 *  غيّر أي حاجة هنا وهتتغير في كل مكان في الموقع تلقائيًا.
 *
 *  البيانات دي متاخدة من غلاف المنيو الرسمي.
 *  ⚠️ أي قيمة فيها isPlaceholder: true معناها إنها لسه مبدئية ومحتاجة تتأكد.
 * ==========================================================================
 */

export const restaurant = {
  /* --- الهوية --- */
  name: 'عبد الله بشندي',
  nameLatin: 'ABDELALLAH BASHANDY',
  tagline: 'أكل مصري على أصوله',
  taglineLong: 'طعم مصر… من زمان لحد دلوقتي',
  established: 1948, // مكتوبة على الشعار: SINCE 1948

  /* --- المكان --- */
  location: {
    district: 'المنيرة',
    area: 'القصر العيني',
    city: 'القاهرة',
    address: '31 ش الشيخ علي يوسف',
    /* لينك الاتجاهات — بيفتح بحث جوجل ماب على العنوان.
       لو عندك لينك الفرع الرسمي على Google Maps، حطه مكانه. */
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('مطعم عبدالله بشندي 31 ش الشيخ علي يوسف المنيرة القصر العيني القاهرة'),
  },

  /* --- التواصل ---
     value → اللي بيتكتب للزباين
     href  → اللينك اللي بيفتح لما يدوس (سيبه null عشان يظهر نص من غير لينك)
     note  → سطر صغير جنب البيان (اختياري) */
  contact: {
    phone: {
      value: '27922867',
      href: 'tel:27922867',
      note: null,
      isPlaceholder: false,
    },
    facebook: {
      /* الاسم زي ما هو مكتوب على المنيو — لو عندك لينك الصفحة حطه في href. */
      value: 'مطعم عبدالله بشندي',
      href: null,
      note: null,
      isPlaceholder: false,
    },
    instagram: {
      value: null,
      href: null,
      note: null,
      isPlaceholder: true,
    },
  },

  /* --- المواعيد --- (الطلب أونلاين — نفس src/utils/hours.js) */
  hours: { text: 'كل يوم من 6 الصبح لحد 1 بالليل', isPlaceholder: false },

  /* --- أبلكيشن الموبايل ---
     apkUrl      → ملف الأبلكيشن على الموقع نفسه (public/downloads) — للتحميل المباشر
     playStoreUrl → لينك Google Play أول ما الأبلكيشن ينزل عليه
     طول ما الاتنين null، صفحة /app بتقول «قريب» ومفيش بانر. */
  app: {
    apkUrl: '/downloads/bashandy.apk',
    playStoreUrl: null,
    androidOnly: true,
  },

  /* --- تفاصيل صغيرة بتظهر في الهيرو والفوتر --- */
  microCopy: {
    heroKicker: 'من قلب البلد',
    heroPlace: 'المنيرة — القاهرة',
    /* مكتوبة على غلاف المنيو */
    noBranches: 'ليس لنا فروع أخرى',
  },
}

export default restaurant
