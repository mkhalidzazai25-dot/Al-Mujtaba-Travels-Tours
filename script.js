/* =========================================================
   Al Mujtaba Travels – Application Script (vanilla JS)
   1. Config  2. Translations  3. i18n engine  4. Helpers
   5. Navigation  6. Flight form  7. Visa checker
   8. Packages  9. Inquiry form  10. Counters  11. Init
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. CONFIG ---------- */
  var WA_NUMBER = '93786555593'; // Primary WhatsApp number (no "+" for wa.me)
  var currentLang = 'en';

  /* ---------- 2. TRANSLATIONS ----------
     Every key used in index.html (data-i18n) and in the dynamic
     sections (visa checker / packages) lives here: en, ps, fa. */
  var I18N = {
    en: {
      top_address: 'Office #3, Khost Tower, Jada-e-Maiwand, Kabul', top_support: '24/7 Support',
      brand_local: 'د المجتبیٰ سیاحتي شرکت',
      nav_home: 'Home', nav_services: 'Services', nav_visa: 'Visa Checker', nav_packages: 'Hajj & Packages', nav_about: 'About Us', nav_contact: 'Contact', nav_whatsapp: 'WhatsApp Us',
      hero_badge: '15+ Years of Trusted Excellence in Kabul',
      hero_title: "Fly Anywhere in the World with Kabul's Most Trusted Travel Agency",
      hero_sub: 'Best fares on Kam Air, Ariana, Emirates, Turkish Airlines and more. Fast ticketing, visa support and Hajj & Umrah packages – all handled by our friendly team.',
      hero_p1: 'Instant ticket confirmation', hero_p2: 'Honest, competitive prices', hero_p3: '24/7 WhatsApp support',
      f_title: 'Flight Inquiry', f_round: 'Round-Trip', f_oneway: 'One-Way', f_multi: 'Multi-City',
      f_origin: 'From (Origin)', f_dest: 'To (Destination)', f_depart: 'Departure Date', f_return: 'Return Date',
      f_city2: 'Next City (2nd Flight)', f_date2: '2nd Flight Date', f_pax: 'Passengers', f_class: 'Class',
      f_submit: 'Get Best Fare on WhatsApp', f_note: 'No payment now – our agent replies within minutes.',
      e_dest: 'Origin and destination cannot be the same.', e_depart: 'Please choose a departure date.', e_return: 'Return date must be on or after the departure date.',
      e_date2: 'Second flight date must be on or after the first departure.', e_fill: 'Please fill in your name, phone and message.',
      c_kbl: 'Kabul (KBL)', c_hea: 'Herat (HEA)', c_mzr: 'Mazar-i-Sharif (MZR)', c_kdh: 'Kandahar (KDH)', c_dxb: 'Dubai (DXB)', c_ist: 'Istanbul (IST)',
      d_dubai: 'Dubai', d_jeddah: 'Jeddah', d_istanbul: 'Istanbul', d_islamabad: 'Islamabad', d_tehran: 'Tehran', d_delhi: 'Delhi', d_dushanbe: 'Dushanbe', d_tashkent: 'Tashkent', d_kabul: 'Kabul',
      cl_eco: 'Economy', cl_prem: 'Premium Economy', cl_bus: 'Business', cl_first: 'First Class',
      trust1: 'Partner airlines:', trust2: 'Licensed & Trusted Agency', trust3: 'Cooperative Staff, Fast Service',
      svc_eyebrow: 'What We Do', svc_title: 'Complete Travel Services Under One Roof', svc_sub: 'From the first ticket to the last transfer, Al Mujtaba Travels takes care of every detail of your journey.',
      s1_t: 'Airline Ticketing', s1_d: 'Domestic and international tickets at the best available fares with instant confirmation.',
      s2_t: 'Visa Processing', s2_d: 'Professional document review and fast visa processing for popular destinations.',
      v_uae_chip: 'UAE / Dubai', v_iran_chip: 'Iran', v_pak_chip: 'Pakistan', v_tur_chip: 'Turkey', v_ind_chip: 'India', v_ca_chip: 'Central Asia',
      s3_t: 'Hajj & Umrah Packages', s3_d: 'Complete spiritual journeys with comfort and care from Kabul to the Holy Cities.',
      inc_visa: 'Visa processing', inc_direct: 'Direct flights', inc_haram: 'Haram-view hotels', inc_guide: 'Experienced guides',
      s4_t: 'Hotels & Airport Transfers', s4_d: 'Worldwide hotel booking with comfortable, reliable airport pickup and drop-off.', s4_c1: 'Worldwide Hotels', s4_c2: 'Airport Transfers',
      s5_t: 'Domestic Afghanistan Tours', s5_d: 'Discover the natural beauty and heritage of Afghanistan with guided local tours.',
      d_bandeamir: 'Band-e-Amir', d_bamyan: 'Bamyan', d_herat: 'Herat', d_mazar: 'Mazar-i-Sharif', d_kandahar: 'Kandahar',
      s6_t: 'Travel Insurance & Air Cargo', s6_d: 'Travel with peace of mind: insurance cover and reliable air cargo coordination.', s6_c1: 'Travel Insurance', s6_c2: 'Air Cargo',
      visa_eyebrow: 'Visa Checker', visa_title: 'Check Visa Requirements Instantly', visa_sub: 'Select a destination to see required documents, processing time and stay validity.',
      visa_docs: 'Required Documents', visa_time: 'Processing Time', visa_stay: 'Stay Validity', visa_apply: 'Apply on WhatsApp',
      visa_note: 'Indicative information – requirements may change. Contact us for the latest rules.',
      vt_uae: 'UAE (Dubai)', vt_pak: 'Pakistan', vt_iran: 'Iran', vt_tur: 'Turkey', vt_ksa: 'Saudi Arabia (Umrah)', vt_ind: 'India (Medical/Visit)',
      vh_uae: 'UAE (Dubai) Tourist Visa', vh_pak: 'Pakistan Visit Visa', vh_iran: 'Iran Visit Visa', vh_tur: 'Turkey Visa', vh_ksa: 'Saudi Umrah Visa', vh_ind: 'India Medical / Visit Visa',
      doc_passport: 'Original passport (valid 6+ months)', doc_photo: 'Recent passport-size photos (white background)', doc_tazkira: 'Copy of Tazkira (national ID)',
      doc_ticket: 'Confirmed return flight ticket', doc_hotel: 'Hotel booking confirmation', doc_bank: 'Bank statement (last 3 months)',
      doc_invite: 'Invitation or purpose-of-visit letter', doc_vaccine: 'Meningitis vaccination certificate', doc_mahram: 'Mahram proof for women travelers',
      doc_package: 'Umrah package booking (flights + hotels)', doc_medical: 'Invitation letter from Indian hospital', doc_reports: 'Medical reports & prescriptions',
      unit_wd: 'working days', unit_d: 'days', days: 'Days',
      pkg_eyebrow: 'Hajj, Umrah & Tours', pkg_title: 'Featured Travel Packages', pkg_sub: 'Carefully designed packages with transparent pricing. Book in a single WhatsApp message.',
      pf_all: 'All Packages', pf_hajj: 'Hajj & Umrah', pf_intl: 'International Deals', pf_local: 'Afghanistan Tours',
      pk_from: 'Starting from', pk_book: 'Book Now',
      p1_t: 'Executive Umrah Package', p1_s: 'Makkah & Madinah', p2_t: 'Dubai Tourist Getaway', p2_s: 'Dubai, UAE', p3_t: 'Istanbul Cultural Tour', p3_s: 'Istanbul, Turkey', p4_t: 'Bamyan & Band-e-Amir Escape', p4_s: 'Bamyan, Afghanistan',
      inc_flights: 'Return flights', inc_hotel: 'Comfortable hotel stay', inc_hotel4: '4-star hotel', inc_transfers: 'Airport transfers', inc_tour: 'Guided city tour', inc_breakfast: 'Daily breakfast', inc_transport: 'Comfortable transport', inc_meals: 'Meals & camping gear',
      about_eyebrow: 'About Us', about_title: '15+ Years of Connecting Afghans to the World',
      about_p1: 'Based in the heart of Kabul at Jada-e-Maiwand, Al Mujtaba Travels has been the trusted name for families, pilgrims and business travelers for over fifteen years.',
      about_p2: 'Our cooperative team combines deep local knowledge with international standards of service, so your ticket, visa and hotel are always arranged quickly and honestly.',
      about_cta: 'Visit Our Office', st_years: 'Years of Experience', st_travelers: 'Happy Travelers', st_support: 'WhatsApp Support',
      rev_eyebrow: 'Verified Reviews', rev_title: 'What Our Travelers Say', verified: 'Verified Traveler',
      r1_t: 'Very fast ticketing! I got my Kabul to Dubai ticket confirmed within 10 minutes on WhatsApp. Highly recommended.', r1_n: 'Ahmad Shah',
      r2_t: "The staff are very cooperative and polite. They handled our family's Umrah visa and hotel perfectly.", r2_n: 'Mohammad Nasir',
      r3_t: 'Best prices in Kabul and honest advice. They helped me with my Turkey visa and Istanbul flights without any stress.', r3_n: 'Fatima Noori',
      ct_eyebrow: 'Contact', ct_title: 'Visit Us or Message Us Anytime', ct_sub: 'Our Kabul office is open and our WhatsApp is always on.',
      ct_addr: 'Head Office', ct_addr_v: 'Office #3, Khost Tower, Jada-e-Maiwand, Kabul 100106, Afghanistan', ct_phone: 'Phone / WhatsApp', ct_primary: '(Primary)', ct_email: 'Email', ct_fb: 'Follow us on Facebook',
      iq_title: 'Send a Direct Inquiry', iq_sub: 'Your message opens directly in WhatsApp.', iq_name: 'Full Name', iq_phone: 'Phone Number', iq_service: 'Service', iq_msg: 'Message', iq_submit: 'Send via WhatsApp',
      iq_s1: 'Airline Ticket', iq_s2: 'Visa Processing', iq_s3: 'Hajj / Umrah', iq_s4: 'Hotel / Transfer', iq_s5: 'Tour Package', iq_s6: 'Other',
      ft_bio: "Kabul's trusted travel agency for over 15 years – airline tickets, visas, Hajj & Umrah, hotels and tours with honest prices and friendly service.",
      ft_links: 'Quick Links', ft_contact: 'Kabul Office', ft_rights: 'Kabul, Afghanistan.', wa_chat: 'Chat with us',
      page_title: 'Al Mujtaba Travels | Premier Travel Agency in Kabul, Afghanistan'
    },

    ps: {
      top_address: 'دفتر نمبر ۳، خوست ټاور، جاده میوند، کابل', top_support: '۲۴/۷ ملاتړ',
      brand_local: 'د المجتبیٰ سیاحتي شرکت',
      nav_home: 'کور', nav_services: 'خدمتونه', nav_visa: 'د ویزې کتنه', nav_packages: 'حج او کڅوړې', nav_about: 'زموږ په اړه', nav_contact: 'اړیکه', nav_whatsapp: 'واټساپ وکړئ',
      hero_badge: 'په کابل کې د ۱۵+ کلونو باوري تجربه',
      hero_title: 'د کابل له خورا باوري سیاحتي شرکت سره په نړۍ کې هرچیرې الوتنه وکړئ',
      hero_sub: 'د کام ایر، آریانا، امارات، ترکیش ایرلاینز او نورو غوره نرخونه. چټک ټکټ، د ویزې مرسته او د حج او عمرې کڅوړې – ټول زموږ د مینه وال کارکوونکو له خوا.',
      hero_p1: 'د ټکټ سمدستي تایید', hero_p2: 'ریښتیني او سیالي نرخونه', hero_p3: '۲۴/۷ د واټساپ ملاتړ',
      f_title: 'د الوتنې پوښتنه', f_round: 'تګ راتګ', f_oneway: 'یو لوری', f_multi: 'څو ښاره',
      f_origin: 'له (مبدا)', f_dest: 'ته (منزل)', f_depart: 'د تګ نیټه', f_return: 'د راتلو نیټه',
      f_city2: 'بل ښار (دویمه الوتنه)', f_date2: 'د دویمې الوتنې نیټه', f_pax: 'مسافر', f_class: 'درجه',
      f_submit: 'په واټساپ غوره نرخ ترلاسه کړئ', f_note: 'اوس پیسې نشته – زموږ استازی په لږ وخت کې ځواب درکوي.',
      e_dest: 'مبدا او منزل نشي کولای یو شان وي.', e_depart: 'مهرباني وکړئ د تګ نیټه وټاکئ.', e_return: 'د راتلو نیټه باید د تګ له نیټې وروسته وي.',
      e_date2: 'د دویمې الوتنې نیټه باید د لومړۍ له نیټې وروسته وي.', e_fill: 'مهرباني وکړئ نوم، شمېره او پیغام ولیکئ.',
      c_kbl: 'کابل (KBL)', c_hea: 'هرات (HEA)', c_mzr: 'مزار شریف (MZR)', c_kdh: 'کندهار (KDH)', c_dxb: 'دبی (DXB)', c_ist: 'استانبول (IST)',
      d_dubai: 'دبی', d_jeddah: 'جدې', d_istanbul: 'استانبول', d_islamabad: 'اسلام آباد', d_tehran: 'تهران', d_delhi: 'دهلي', d_dushanbe: 'دوشنبه', d_tashkent: 'تاشکند', d_kabul: 'کابل',
      cl_eco: 'اقتصادي', cl_prem: 'پریمیم اقتصادي', cl_bus: 'بزنس', cl_first: 'لومړی درجه',
      trust1: 'همکاره هوايي شرکتونه:', trust2: 'جواز لرونکې او باوري شرکت', trust3: 'همکار کارکوونکي، چټکه خدمت',
      svc_eyebrow: 'موږ څه کوو', svc_title: 'ټول سیاحتي خدمتونه په یو ځای کې', svc_sub: 'د لومړي ټکټ څخه تر وروستي انتقال پورې، المجتبیٰ ټراولز ستاسو د سفر هر جزئیات پاملرنه کوي.',
      s1_t: 'د هوايي ټکټ خدمت', s1_d: 'کورني او نړیوال ټکټونه په غوره نرخونو او سمدستي تایید سره.',
      s2_t: 'د ویزې پروسس', s2_d: 'د اسنادو مسلکي کتنه او مشهورو هیوادونو ته چټکه ویزه.',
      v_uae_chip: 'متحده عربي امارات / دبی', v_iran_chip: 'ایران', v_pak_chip: 'پاکستان', v_tur_chip: 'ترکیه', v_ind_chip: 'هند', v_ca_chip: 'منځنۍ اسیا',
      s3_t: 'د حج او عمرې کڅوړې', s3_d: 'له کابل څخه مقدسو ښارونو ته د آرامۍ او پاملرنې سره بشپړ روحاني سفرونه.',
      inc_visa: 'د ویزې پروسس', inc_direct: 'مستقیمې الوتنې', inc_haram: 'د حرم مخامخ هوټلونه', inc_guide: 'تجربه لرونکي لارښوونکي',
      s4_t: 'هوټلونه او د هوايي ډګر انتقال', s4_d: 'په ټوله نړۍ کې د هوټل بکینګ او د هوايي ډګر آرام او باوري انتقال.', s4_c1: 'نړیوال هوټلونه', s4_c2: 'د هوايي ډګر انتقال',
      s5_t: 'د افغانستان کورني سفرونه', s5_d: 'د لارښود سره د افغانستان طبیعي ښکلا او تاریخي میراث وپېژنئ.',
      d_bandeamir: 'بند امیر', d_bamyan: 'بامیان', d_herat: 'هرات', d_mazar: 'مزار شریف', d_kandahar: 'کندهار',
      s6_t: 'د سفر بیمه او هوايي بار', s6_d: 'په ارامۍ سره سفر وکړئ: د بیمې پوښښ او د هوايي بار باوري همغږي.', s6_c1: 'د سفر بیمه', s6_c2: 'هوايي بار',
      visa_eyebrow: 'د ویزې کتنه', visa_title: 'د ویزې اړتیاوې سمدلاسه وګورئ', visa_sub: 'یو منزل وټاکئ چې اړین اسناد، د پروسس وخت او د پاتې کېدو موده وګورئ.',
      visa_docs: 'اړین اسناد', visa_time: 'د پروسس وخت', visa_stay: 'د پاتې کېدو موده', visa_apply: 'په واټساپ غوښتنه وکړئ',
      visa_note: 'دا معلومات اټکلي دي – اړتیاوې شاید بدلې شي. د وروستیو مقرراتو لپاره موږ سره اړیکه ونیسئ.',
      vt_uae: 'امارات (دبی)', vt_pak: 'پاکستان', vt_iran: 'ایران', vt_tur: 'ترکیه', vt_ksa: 'سعودي عربستان (عمره)', vt_ind: 'هند (درملنه/لیدنه)',
      vh_uae: 'د امارات (دبی) سیاحتي ویزه', vh_pak: 'د پاکستان د لیدنې ویزه', vh_iran: 'د ایران د لیدنې ویزه', vh_tur: 'د ترکیې ویزه', vh_ksa: 'د سعودي د عمرې ویزه', vh_ind: 'د هند د درملنې / لیدنې ویزه',
      doc_passport: 'اصلي پاسپورټ (۶+ میاشتې اعتبار)', doc_photo: 'نوې پاسپورټي عکسونه (سپین شالید)', doc_tazkira: 'د تذکرې کاپي',
      doc_ticket: 'د بیرته راتګ تایید شوی ټکټ', doc_hotel: 'د هوټل د بکینګ تایید', doc_bank: 'د بانک بیان (وروستۍ ۳ میاشتې)',
      doc_invite: 'د بلنې یا د سفر د هدف لیک', doc_vaccine: 'د مننجایټس د واکسین سند', doc_mahram: 'د ښځو لپاره د محرم سند',
      doc_package: 'د عمرې د کڅوړې بکینګ (الوتنه + هوټل)', doc_medical: 'د هندي روغتون بلنه', doc_reports: 'طبي راپورونه او نسخې',
      unit_wd: 'کاري ورځې', unit_d: 'ورځې', days: 'ورځې',
      pkg_eyebrow: 'حج، عمره او سفرونه', pkg_title: 'غوره سفري کڅوړې', pkg_sub: 'په روښانه نرخونو سره په دقت جوړې شوې کڅوړې. یوازې په یو واټساپ پیغام بکینګ وکړئ.',
      pf_all: 'ټولې کڅوړې', pf_hajj: 'حج او عمره', pf_intl: 'نړیوالې وړاندیزونه', pf_local: 'د افغانستان سفرونه',
      pk_from: 'له … پیل', pk_book: 'اوس بکینګ کړئ',
      p1_t: 'اجرایوي عمره کڅوړه', p1_s: 'مکه او مدینه', p2_t: 'د دبی سیاحتي سفر', p2_s: 'دبی، امارات', p3_t: 'د استانبول فرهنګي سفر', p3_s: 'استانبول، ترکیه', p4_t: 'د بامیان او بند امیر سفر', p4_s: 'بامیان، افغانستان',
      inc_flights: 'تګ راتګ الوتنې', inc_hotel: 'آرام هوټل', inc_hotel4: '۴ ستوري هوټل', inc_transfers: 'د هوايي ډګر انتقال', inc_tour: 'د ښار د لارښود سره سفر', inc_breakfast: 'ورځنۍ ناشته', inc_transport: 'آرامه ترانسپورټ', inc_meals: 'خواړه او د کمپ وسایل',
      about_eyebrow: 'زموږ په اړه', about_title: 'د ۱۵+ کلونو راهیسې افغانان له نړۍ سره نښلوو',
      about_p1: 'المجتبیٰ ټراولز د کابل په زړه کې، په جاده میوند کې د پنځلس کلونو راهیسې د کورنیو، زائرینو او سوداګرو لپاره یو باوري نوم دی.',
      about_p2: 'زموږ همکاره ټیم محلي پوهه او نړیوال معیارونه سره یو ځای کوي، نو ستاسو ټکټ، ویزه او هوټل تل په چټکۍ او صداقت سره برابریږي.',
      about_cta: 'زموږ دفتر ته راشئ', st_years: 'د تجربې کلونه', st_travelers: 'خوشاله مسافر', st_support: 'د واټساپ ملاتړ',
      rev_eyebrow: 'تایید شوې نظریې', rev_title: 'زموږ مسافر څه وايي', verified: 'تایید شوی مسافر',
      r1_t: 'ډېر چټک ټکټ! زما د کابل څخه دبی ټکټ په واټساپ کې په ۱۰ دقیقو کې تایید شو. ډېر سپارښتنه کوم.', r1_n: 'احمد شاه',
      r2_t: 'کارکوونکي ډېر همکاره او مؤدب دي. زموږ د کورنۍ د عمرې ویزه او هوټل یې ډېر ښه برابر کړل.', r2_n: 'محمد ناصر',
      r3_t: 'په کابل کې غوره نرخونه او ریښتینې مشوره. د ترکیې ویزه او استانبول الوتنې یې پرته له کومې ستونزې راته برابرې کړې.', r3_n: 'فاطمه نوري',
      ct_eyebrow: 'اړیکه', ct_title: 'راشئ یا هر وخت پیغام راکړئ', ct_sub: 'زموږ د کابل دفتر پرانیستی دی او واټساپ مو تل فعال دی.',
      ct_addr: 'مرکزي دفتر', ct_addr_v: 'دفتر نمبر ۳، خوست ټاور، جاده میوند، کابل ۱۰۰۱۰۶، افغانستان', ct_phone: 'تلیفون / واټساپ', ct_primary: '(اصلي)', ct_email: 'بریښنالیک', ct_fb: 'موږ په فېسبوک تعقیب کړئ',
      iq_title: 'مستقیمه پوښتنه واستوئ', iq_sub: 'ستاسو پیغام په مستقیم ډول په واټساپ کې خلاصیږي.', iq_name: 'بشپړ نوم', iq_phone: 'د تلیفون شمېره', iq_service: 'خدمت', iq_msg: 'پیغام', iq_submit: 'په واټساپ واستوئ',
      iq_s1: 'هوايي ټکټ', iq_s2: 'د ویزې پروسس', iq_s3: 'حج / عمره', iq_s4: 'هوټل / انتقال', iq_s5: 'سفري کڅوړه', iq_s6: 'نور',
      ft_bio: 'د ۱۵+ کلونو راهیسې د کابل باوري سیاحتي شرکت – هوايي ټکټونه، ویزې، حج او عمره، هوټلونه او سفرونه په ریښتینو نرخونو او مینه وال خدمت سره.',
      ft_links: 'چټکې لینکونه', ft_contact: 'د کابل دفتر', ft_rights: 'کابل، افغانستان.', wa_chat: 'موږ سره خبرې وکړئ',
      page_title: 'المجتبیٰ ټراولز | په کابل، افغانستان کې غوره سیاحتي شرکت'
    },

    fa: {
      top_address: 'دفتر شماره ۳، خوست تاور، جاده میوند، کابل', top_support: 'پشتیبانی ۲۴/۷',
      brand_local: 'شرکت سیاحتی المجتبیٰ',
      nav_home: 'خانه', nav_services: 'خدمات', nav_visa: 'بررسی ویزا', nav_packages: 'حج و بسته‌ها', nav_about: 'درباره ما', nav_contact: 'تماس', nav_whatsapp: 'واتساپ کنید',
      hero_badge: 'بیش از ۱۵ سال تجربه معتبر در کابل',
      hero_title: 'با معتبرترین شرکت سیاحتی کابل به هر نقطه جهان پرواز کنید',
      hero_sub: 'بهترین نرخ‌ها در کام ایر، آریانا، امارات، ترکیش ایرلاینز و بیشتر. تکت سریع، کمک در ویزا و بسته‌های حج و عمره – همه توسط تیم مهربان ما.',
      hero_p1: 'تأیید فوری تکت', hero_p2: 'قیمت‌های صادقانه و رقابتی', hero_p3: 'پشتیبانی ۲۴/۷ در واتساپ',
      f_title: 'درخواست پرواز', f_round: 'رفت و برگشت', f_oneway: 'یک‌طرفه', f_multi: 'چند شهره',
      f_origin: 'از (مبدأ)', f_dest: 'به (مقصد)', f_depart: 'تاریخ حرکت', f_return: 'تاریخ برگشت',
      f_city2: 'شهر بعدی (پرواز دوم)', f_date2: 'تاریخ پرواز دوم', f_pax: 'مسافران', f_class: 'درجه',
      f_submit: 'بهترین نرخ را در واتساپ بگیرید', f_note: 'اکنون پرداختی نیست – نماینده ما در چند دقیقه پاسخ می‌دهد.',
      e_dest: 'مبدأ و مقصد نمی‌تواند یکی باشد.', e_depart: 'لطفاً تاریخ حرکت را انتخاب کنید.', e_return: 'تاریخ برگشت باید بعد از تاریخ حرکت باشد.',
      e_date2: 'تاریخ پرواز دوم باید بعد از پرواز اول باشد.', e_fill: 'لطفاً نام، شماره و پیام خود را بنویسید.',
      c_kbl: 'کابل (KBL)', c_hea: 'هرات (HEA)', c_mzr: 'مزار شریف (MZR)', c_kdh: 'کندهار (KDH)', c_dxb: 'دبی (DXB)', c_ist: 'استانبول (IST)',
      d_dubai: 'دبی', d_jeddah: 'جده', d_istanbul: 'استانبول', d_islamabad: 'اسلام‌آباد', d_tehran: 'تهران', d_delhi: 'دهلی', d_dushanbe: 'دوشنبه', d_tashkent: 'تاشکند', d_kabul: 'کابل',
      cl_eco: 'اقتصادی', cl_prem: 'پریمیم اقتصادی', cl_bus: 'بیزنس', cl_first: 'درجه یک',
      trust1: 'شرکت‌های هوایی همکار:', trust2: 'شرکت مجاز و معتبر', trust3: 'کارمندان همکار، خدمات سریع',
      svc_eyebrow: 'کارهای ما', svc_title: 'همه خدمات سفر در یک جا', svc_sub: 'از نخستین تکت تا آخرین انتقال، المجتبیٰ ترول‌ز مراقب همه جزئیات سفر شماست.',
      s1_t: 'تکت هوایی', s1_d: 'تکت‌های داخلی و بین‌المللی با بهترین نرخ و تأیید فوری.',
      s2_t: 'پروسه ویزا', s2_d: 'بررسی حرفه‌ای اسناد و پروسه سریع ویزا برای مقصدهای مشهور.',
      v_uae_chip: 'امارات / دبی', v_iran_chip: 'ایران', v_pak_chip: 'پاکستان', v_tur_chip: 'ترکیه', v_ind_chip: 'هند', v_ca_chip: 'آسیای میانه',
      s3_t: 'بسته‌های حج و عمره', s3_d: 'سفرهای معنوی کامل با آرامش و مراقبت از کابل تا شهرهای مقدس.',
      inc_visa: 'پروسه ویزا', inc_direct: 'پروازهای مستقیم', inc_haram: 'هوتل‌های رو به حرم', inc_guide: 'رهنمایان با تجربه',
      s4_t: 'هوتل و انتقال میدان هوایی', s4_d: 'رزرو هوتل در سراسر جهان و انتقال راحت و مطمئن از میدان هوایی.', s4_c1: 'هوتل‌های جهانی', s4_c2: 'انتقال میدان هوایی',
      s5_t: 'سفرهای داخلی افغانستان', s5_d: 'زیبایی طبیعی و میراث افغانستان را با رهنمای محلی کشف کنید.',
      d_bandeamir: 'بند امیر', d_bamyan: 'بامیان', d_herat: 'هرات', d_mazar: 'مزار شریف', d_kandahar: 'کندهار',
      s6_t: 'بیمه سفر و بار هوایی', s6_d: 'با خاطر آسوده سفر کنید: پوشش بیمه و هماهنگی مطمئن بار هوایی.', s6_c1: 'بیمه سفر', s6_c2: 'بار هوایی',
      visa_eyebrow: 'بررسی ویزا', visa_title: 'شرایط ویزا را فوراً بررسی کنید', visa_sub: 'یک مقصد را انتخاب کنید تا اسناد لازم، زمان پروسه و مدت اقامت را ببینید.',
      visa_docs: 'اسناد مورد نیاز', visa_time: 'زمان پروسه', visa_stay: 'مدت اعتبار اقامت', visa_apply: 'درخواست در واتساپ',
      visa_note: 'این معلومات تقریبی است – شرایط ممکن تغییر کند. برای آخرین مقررات با ما تماس بگیرید.',
      vt_uae: 'امارات (دبی)', vt_pak: 'پاکستان', vt_iran: 'ایران', vt_tur: 'ترکیه', vt_ksa: 'عربستان (عمره)', vt_ind: 'هند (درمانی/دیدار)',
      vh_uae: 'ویزای توریستی امارات (دبی)', vh_pak: 'ویزای دیدار پاکستان', vh_iran: 'ویزای دیدار ایران', vh_tur: 'ویزای ترکیه', vh_ksa: 'ویزای عمره عربستان', vh_ind: 'ویزای درمانی / دیدار هند',
      doc_passport: 'پاسپورت اصلی (اعتبار بیش از ۶ ماه)', doc_photo: 'عکس‌های جدید پاسپورتی (زمینه سفید)', doc_tazkira: 'کاپی تذکره',
      doc_ticket: 'تکت برگشت تأیید شده', doc_hotel: 'تأییدیه رزرو هوتل', doc_bank: 'صورت‌حساب بانکی (۳ ماه اخیر)',
      doc_invite: 'نامه دعوت یا هدف سفر', doc_vaccine: 'سند واکسین مننژیت', doc_mahram: 'سند محرم برای مسافران زن',
      doc_package: 'رزرو بسته عمره (پرواز + هوتل)', doc_medical: 'نامه دعوت از شفاخانه هندی', doc_reports: 'گزارش‌ها و نسخه‌های طبی',
      unit_wd: 'روز کاری', unit_d: 'روز', days: 'روز',
      pkg_eyebrow: 'حج، عمره و سفرها', pkg_title: 'بسته‌های ویژه سفر', pkg_sub: 'بسته‌های دقیق با قیمت شفاف. با یک پیام واتساپ رزرو کنید.',
      pf_all: 'همه بسته‌ها', pf_hajj: 'حج و عمره', pf_intl: 'پیشنهادهای بین‌المللی', pf_local: 'سفرهای افغانستان',
      pk_from: 'شروع از', pk_book: 'همین حالا رزرو کنید',
      p1_t: 'بسته اجرایی عمره', p1_s: 'مکه و مدینه', p2_t: 'سفر توریستی دبی', p2_s: 'دبی، امارات', p3_t: 'سفر فرهنگی استانبول', p3_s: 'استانبول، ترکیه', p4_t: 'سفر بامیان و بند امیر', p4_s: 'بامیان، افغانستان',
      inc_flights: 'پروازهای رفت و برگشت', inc_hotel: 'اقامت در هوتل راحت', inc_hotel4: 'هوتل ۴ ستاره', inc_transfers: 'انتقال میدان هوایی', inc_tour: 'گشت شهری با رهنما', inc_breakfast: 'ناشتای روزانه', inc_transport: 'ترانسپورت راحت', inc_meals: 'غذا و وسایل کمپ',
      about_eyebrow: 'درباره ما', about_title: 'بیش از ۱۵ سال پیوند افغان‌ها با جهان',
      about_p1: 'المجتبیٰ ترول‌ز در قلب کابل، جاده میوند، بیش از پانزده سال است که نام معتبری برای خانواده‌ها، زائران و تاجران است.',
      about_p2: 'تیم همکار ما دانش محلی را با معیارهای بین‌المللی خدمات ترکیب می‌کند تا تکت، ویزا و هوتل شما همیشه سریع و صادقانه آماده شود.',
      about_cta: 'به دفتر ما بیایید', st_years: 'سال تجربه', st_travelers: 'مسافر راضی', st_support: 'پشتیبانی واتساپ',
      rev_eyebrow: 'نظرات تأیید شده', rev_title: 'مسافران ما چه می‌گویند', verified: 'مسافر تأیید شده',
      r1_t: 'تکت‌دهی بسیار سریع! تکت کابل به دبی من در واتساپ ظرف ۱۰ دقیقه تأیید شد. شدیداً توصیه می‌کنم.', r1_n: 'احمد شاه',
      r2_t: 'کارمندان بسیار همکار و مؤدب‌اند. ویزای عمره و هوتل خانواده ما را عالی آماده کردند.', r2_n: 'محمد ناصر',
      r3_t: 'بهترین قیمت‌ها در کابل و مشورت صادقانه. ویزای ترکیه و پروازهای استانبول را بدون هیچ دردسری برایم آماده کردند.', r3_n: 'فاطمه نوری',
      ct_eyebrow: 'تماس', ct_title: 'به دیدن ما بیایید یا هر زمان پیام دهید', ct_sub: 'دفتر ما در کابل باز است و واتساپ ما همیشه فعال است.',
      ct_addr: 'دفتر مرکزی', ct_addr_v: 'دفتر شماره ۳، خوست تاور، جاده میوند، کابل ۱۰۰۱۰۶، افغانستان', ct_phone: 'تلفن / واتساپ', ct_primary: '(اصلی)', ct_email: 'ایمیل', ct_fb: 'ما را در فیسبوک دنبال کنید',
      iq_title: 'ارسال درخواست مستقیم', iq_sub: 'پیام شما مستقیماً در واتساپ باز می‌شود.', iq_name: 'نام کامل', iq_phone: 'شماره تلفن', iq_service: 'خدمت', iq_msg: 'پیام', iq_submit: 'ارسال از طریق واتساپ',
      iq_s1: 'تکت هوایی', iq_s2: 'پروسه ویزا', iq_s3: 'حج / عمره', iq_s4: 'هوتل / انتقال', iq_s5: 'بسته سفر', iq_s6: 'دیگر',
      ft_bio: 'شرکت سیاحتی معتبر کابل برای بیش از ۱۵ سال – تکت هوایی، ویزا، حج و عمره، هوتل و تور با قیمت صادقانه و خدمات دوستانه.',
      ft_links: 'لینک‌های سریع', ft_contact: 'دفتر کابل', ft_rights: 'کابل، افغانستان.', wa_chat: 'با ما گپ بزنید',
      page_title: 'المجتبیٰ ترول‌ز | شرکت برتر سیاحتی در کابل، افغانستان'
    }
  };

  /* ---------- 3. i18n ENGINE ---------- */
  /** Translate a key into the current language (falls back to English). */
  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  }

  /** Apply a language: translate DOM, toggle RTL, re-render dynamic parts. */
  function setLanguage(lang) {
    if (!I18N[lang]) lang = 'en';
    currentLang = lang;
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'en' ? 'ltr' : 'rtl'; // Pashto & Dari are right-to-left
    try { localStorage.setItem('amt_lang', lang); } catch (e) { /* storage unavailable */ }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.title = t('page_title');
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    renderVisa();
    renderPackages();
    // Clear stale validation messages (they may be in the old language)
    document.querySelectorAll('.form-error').forEach(function (e) { e.hidden = true; });
  }

  /* ---------- 4. HELPERS ---------- */
  /** Open WhatsApp with a pre-filled message. */
  function openWhatsApp(message) {
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
  }
  function $(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  /** Date -> yyyy-mm-dd in local time (for <input type="date">). */
  function toInputDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(d, n) { var c = new Date(d.getTime()); c.setDate(c.getDate() + n); return c; }
  /** yyyy-mm-dd -> "Fri, 12 Jan 2026" (always English for the agent). */
  function prettyDate(v) {
    if (!v) return '-';
    var p = v.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  }
  function showError(id, key) { var el = $(id); el.textContent = t(key); el.hidden = false; }

  /* ---------- 5. NAVIGATION ---------- */
  function initNav() {
    var burger = $('hamburger'), nav = $('nav'), bar = $('navbar');
    function closeMenu() { nav.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });

    // Shadow on scroll + active link highlighting
    var links = Array.prototype.slice.call(nav.querySelectorAll('.nav__link'));
    var sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
    function onScroll() {
      bar.classList.toggle('scrolled', window.scrollY > 10);
      var pos = window.scrollY + 140, current = 0;
      sections.forEach(function (s, i) { if (s && s.offsetTop <= pos) current = i; });
      links.forEach(function (l, i) { l.classList.toggle('active', i === current); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { setLanguage(b.getAttribute('data-lang')); });
    });
  }

  /* ---------- 6. FLIGHT INQUIRY FORM ---------- */
  var tripType = 'round';

  function setTripType(type) {
    tripType = type;
    document.querySelectorAll('.trip-tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-trip') === type); });
    var ret = $('fReturn');
    // One-way & multi-city: the return date is disabled
    var disableReturn = type !== 'round';
    ret.disabled = disableReturn;
    if (disableReturn) ret.value = '';
    else if (!ret.value) ret.value = toInputDate(addDays(parseInput($('fDepart').value) || new Date(), 7));
    $('returnField').style.opacity = disableReturn ? '.55' : '1';
    document.querySelectorAll('.multi-only').forEach(function (el) { el.hidden = type !== 'multi'; });
    if (type === 'multi' && !$('fDate2').value) $('fDate2').value = toInputDate(addDays(parseInput($('fDepart').value) || new Date(), 5));
  }
  function parseInput(v) { if (!v) return null; var p = v.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }

  function initFlightForm() {
    var today = new Date(), tomorrow = addDays(today, 1);
    var dep = $('fDepart'), ret = $('fReturn'), d2 = $('fDate2');
    [dep, ret, d2].forEach(function (i) { i.min = toInputDate(today); });
    dep.value = toInputDate(tomorrow);              // default: tomorrow
    ret.value = toInputDate(addDays(tomorrow, 7));  // default: +1 week

    dep.addEventListener('change', function () {
      ret.min = dep.value; d2.min = dep.value;
      if (ret.value && ret.value < dep.value) ret.value = dep.value;
    });
    document.querySelectorAll('.trip-tab').forEach(function (b) {
      b.addEventListener('click', function () { setTripType(b.getAttribute('data-trip')); });
    });

    $('flightForm').addEventListener('submit', function (e) {
      e.preventDefault();
      $('flightError').hidden = true;
      var origin = $('fOrigin').value, dest = $('fDest').value;
      var depart = dep.value, back = ret.value, pax = Math.max(1, Math.min(9, parseInt($('fPax').value, 10) || 1));

      // Validation
      if (origin.indexOf(dest) === 0 || dest === origin) return showError('flightError', 'e_dest');
      if (!depart) return showError('flightError', 'e_depart');
      if (tripType === 'round' && back && back < depart) return showError('flightError', 'e_return');
      if (tripType === 'multi' && d2.value && d2.value < depart) return showError('flightError', 'e_date2');

      // Build a clean summary for WhatsApp
      var typeLabel = { round: 'Round-Trip', oneway: 'One-Way', multi: 'Multi-City' }[tripType];
      var lines = [
        '*Flight Inquiry – Al Mujtaba Travels*',
        '',
        'Trip type: ' + typeLabel,
        'From: ' + origin,
        'To: ' + dest,
        'Departure: ' + prettyDate(depart)
      ];
      if (tripType === 'round') lines.push('Return: ' + prettyDate(back));
      if (tripType === 'multi') {
        lines.push('2nd flight: ' + dest + ' → ' + $('fCity2').value + ' on ' + prettyDate(d2.value));
      }
      lines.push('Passengers: ' + pax, 'Class: ' + $('fClass').value, '', 'Please share the best available fares. Thank you.');
      openWhatsApp(lines.join('\n'));
    });
  }

  /* ---------- 7. VISA CHECKER ---------- */
  // docs reference translation keys; time/stay are numeric strings + unit keys
  var VISAS = [
    { id: 'uae', icon: 'fa-city', en: 'UAE (Dubai) Tourist Visa', docs: ['doc_passport', 'doc_photo', 'doc_tazkira', 'doc_ticket', 'doc_hotel', 'doc_bank'], time: '3–5', timeUnit: 'unit_wd', stay: '30', stayUnit: 'unit_d' },
    { id: 'pak', icon: 'fa-mosque', en: 'Pakistan Visit Visa', docs: ['doc_passport', 'doc_photo', 'doc_tazkira', 'doc_invite', 'doc_bank'], time: '5–7', timeUnit: 'unit_wd', stay: '30–90', stayUnit: 'unit_d' },
    { id: 'iran', icon: 'fa-landmark', en: 'Iran Visit Visa', docs: ['doc_passport', 'doc_photo', 'doc_tazkira', 'doc_invite', 'doc_hotel', 'doc_bank'], time: '7–10', timeUnit: 'unit_wd', stay: '30', stayUnit: 'unit_d' },
    { id: 'tur', icon: 'fa-archway', en: 'Turkey Visa', docs: ['doc_passport', 'doc_photo', 'doc_tazkira', 'doc_ticket', 'doc_hotel', 'doc_bank'], time: '10–15', timeUnit: 'unit_wd', stay: '30', stayUnit: 'unit_d' },
    { id: 'ksa', icon: 'fa-kaaba', en: 'Saudi Arabia Umrah Visa', docs: ['doc_passport', 'doc_photo', 'doc_tazkira', 'doc_vaccine', 'doc_mahram', 'doc_package'], time: '7–10', timeUnit: 'unit_wd', stay: '30', stayUnit: 'unit_d' },
    { id: 'ind', icon: 'fa-hospital', en: 'India Medical / Visit Visa', docs: ['doc_passport', 'doc_photo', 'doc_tazkira', 'doc_medical', 'doc_reports', 'doc_bank'], time: '5–10', timeUnit: 'unit_wd', stay: '60', stayUnit: 'unit_d' }
  ];
  var activeVisa = 'uae';

  function renderVisa() {
    var tabs = $('visaTabs'), panel = $('visaPanel');
    tabs.innerHTML = '';
    VISAS.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'visa__tab' + (v.id === activeVisa ? ' active' : '');
      b.innerHTML = '<i class="fa-solid ' + v.icon + '"></i><span></span>';
      b.lastChild.textContent = t('vt_' + v.id);
      b.addEventListener('click', function () { activeVisa = v.id; renderVisa(); });
      tabs.appendChild(b);
    });

    var v = VISAS.filter(function (x) { return x.id === activeVisa; })[0];
    var docs = v.docs.map(function (k) { return '<li><i class="fa-solid fa-circle-check"></i><span>' + t(k) + '</span></li>'; }).join('');
    panel.innerHTML =
      '<div><h3>' + t('vh_' + v.id) + '</h3><h4>' + t('visa_docs') + '</h4><ul class="visa__docs">' + docs + '</ul></div>' +
      '<div class="visa__facts">' +
        '<div class="fact"><i class="fa-solid fa-clock"></i><div><small>' + t('visa_time') + '</small><strong><bdi>' + v.time + '</bdi> ' + t(v.timeUnit) + '</strong></div></div>' +
        '<div class="fact"><i class="fa-solid fa-calendar-check"></i><div><small>' + t('visa_stay') + '</small><strong><bdi>' + v.stay + '</bdi> ' + t(v.stayUnit) + '</strong></div></div>' +
        '<button type="button" class="btn btn--whatsapp btn--lg" id="visaApply"><i class="fa-brands fa-whatsapp"></i> ' + t('visa_apply') + '</button>' +
        '<p class="visa__note">' + t('visa_note') + '</p>' +
      '</div>';

    $('visaApply').addEventListener('click', function () {
      openWhatsApp('Hello Al Mujtaba Travels,\nI would like to apply for: *' + v.en + '*.\nProcessing time shown: ' + v.time + ' working days.\nPlease advise me on the documents and fees. Thank you.');
    });
  }

  /* ---------- 8. PACKAGES ---------- */
  var PACKAGES = [
    { id: 'p1', cat: 'hajj', img: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80', days: 10, price: 1150, vip: true, en: 'Executive Umrah Package', inc: ['inc_visa', 'inc_direct', 'inc_haram', 'inc_guide'] },
    { id: 'p2', cat: 'intl', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', days: 5, price: 540, en: 'Dubai Tourist Getaway', inc: ['inc_visa', 'inc_flights', 'inc_hotel4', 'inc_transfers'] },
    { id: 'p3', cat: 'intl', img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80', days: 7, price: 790, en: 'Istanbul Cultural Tour', inc: ['inc_flights', 'inc_hotel', 'inc_breakfast', 'inc_tour'] },
    { id: 'p4', cat: 'local', img: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80', days: 4, price: 180, en: 'Bamyan & Band-e-Amir Escape', inc: ['inc_transport', 'inc_hotel', 'inc_guide', 'inc_meals'] }
  ];
  var activeFilter = 'all';

  function renderPackages() {
    var grid = $('pkgGrid');
    grid.innerHTML = '';
    PACKAGES.filter(function (p) { return activeFilter === 'all' || p.cat === activeFilter; }).forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'card pkg';
      card.innerHTML =
        '<div class="pkg__img"><img src="' + p.img + '" alt="' + p.en + '" loading="lazy" />' +
          '<span class="pkg__duration"><i class="fa-regular fa-clock"></i> <bdi>' + p.days + '</bdi> ' + t('days') + '</span>' +
          (p.vip ? '<span class="pkg__vip"><i class="fa-solid fa-crown"></i> VIP</span>' : '') + '</div>' +
        '<div class="pkg__body"><h3>' + t(p.id + '_t') + '</h3>' +
          '<p style="color:var(--muted);font-size:.85rem;margin-bottom:.9rem"><i class="fa-solid fa-location-dot" style="color:var(--gold)"></i> ' + t(p.id + '_s') + '</p>' +
          '<ul class="check-list">' + p.inc.map(function (k) { return '<li><i class="fa-solid fa-check"></i>' + t(k) + '</li>'; }).join('') + '</ul>' +
          '<div class="pkg__foot"><div class="pkg__price"><small>' + t('pk_from') + '</small><strong dir="ltr">$' + p.price.toLocaleString('en-US') + '</strong></div>' +
          '<button type="button" class="btn btn--whatsapp"><i class="fa-brands fa-whatsapp"></i> ' + t('pk_book') + '</button></div></div>';
      card.querySelector('button').addEventListener('click', function () {
        openWhatsApp('Hello Al Mujtaba Travels,\nI would like to book the *' + p.en + '* (' + p.days + ' days, from $' + p.price.toLocaleString('en-US') + ').\nPlease share available dates and details. Thank you.');
      });
      grid.appendChild(card);
    });
  }

  function initPackageFilters() {
    document.querySelectorAll('#pkgFilters .pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        activeFilter = pill.getAttribute('data-filter');
        document.querySelectorAll('#pkgFilters .pill').forEach(function (p) { p.classList.toggle('active', p === pill); });
        renderPackages();
      });
    });
  }

  /* ---------- 9. DIRECT INQUIRY FORM ---------- */
  function initInquiryForm() {
    $('inquiryForm').addEventListener('submit', function (e) {
      e.preventDefault();
      $('inquiryError').hidden = true;
      var name = $('iqName').value.trim(), phone = $('iqPhone').value.trim(), msg = $('iqMsg').value.trim();
      if (!name || !phone || !msg) return showError('inquiryError', 'e_fill');
      openWhatsApp('*New Inquiry – Al Mujtaba Travels*\n\nName: ' + name + '\nPhone: ' + phone + '\nService: ' + $('iqService').value + '\n\nMessage:\n' + msg);
      $('inquiryForm').reset();
    });
  }

  /* ---------- 10. ANIMATED COUNTERS ---------- */
  function initCounters() {
    var els = document.querySelectorAll('[data-count]');
    function run(el) {
      var target = +el.getAttribute('data-count'), suffix = el.getAttribute('data-suffix') || '', start = null, dur = 1600;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 11. INIT ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    $('year').textContent = new Date().getFullYear() < 2026 ? 2026 : new Date().getFullYear();
    initNav();
    initFlightForm();
    initPackageFilters();
    initInquiryForm();
    initCounters();
    setTripType('round');

    var saved = 'en';
    try { saved = localStorage.getItem('amt_lang') || 'en'; } catch (e) { /* ignore */ }
    setLanguage(saved);
  });
})();
