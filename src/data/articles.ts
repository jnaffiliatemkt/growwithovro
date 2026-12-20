// সব ব্লগ আর্টিকেলের কেন্দ্রীয় মেটাডেটা।
// নতুন ব্লগ প্রকাশের সময় এখানে একটা এন্ট্রি যোগ করা বাধ্যতামূলক:
// slug, title, description, category, date, image, tags, keywords।
// হোমপেজ কার্ড, RSS আর প্রতিটা আর্টিকেলের নিচের "সম্পর্কিত আর্টিকেল"
// সাজেশন এই ডেটা থেকেই তৈরি হয় — সাজেশন রিলেভ্যান্স অনুযায়ী সাজানো:
// একই ক্যাটাগরি > মিলে যাওয়া ট্যাগ > মিলে যাওয়া কিওয়ার্ড > টাইটেল/ডেসক্রিপশনের শব্দ মিল।
export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  dateISO: string;
  dateBn: string;
  image: string;
  alt: string;
  tags: string[];
  keywords: string[];
}

// নতুন আর্টিকেল তালিকার উপরে যোগ করো (নতুন আগে)।
export const articles: Article[] = [
  {
    slug: 'passport-size-photo-service-income-bangla',
    title:
      'স্টুডিওতে না গিয়েই পাসপোর্ট সাইজ ছবি? মোবাইলে ফ্রিতে বানানোর সার্ভিস দিয়ে ইনকাম',
    description:
      'Passport size photo Bangla গাইড — passport size chobi banano, job application photo 300x300, photo background change bangla ও mobile diye income শিখে মোবাইলে ফ্রিতে পাসপোর্ট সাইজ ছবি বানানোর সার্ভিস দিয়ে ইনকামের পূর্ণ পথ। মাপ, টুল, ক্লায়েন্ট, প্যাকেজ, প্রাইভেসি, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-20',
    dateBn: '২০ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/passport-size-photo-service-card.jpg',
    alt: 'স্টুডিও ছাড়াই পাসপোর্ট সাইজ ছবি — মোবাইলে ফ্রিতে বানানোর সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'passport size photo',
      'photo editing',
      'job application',
      'client',
    ],
    keywords: [
      'passport size photo bangla',
      'passport size chobi banano',
      'job application photo 300x300',
      'photo background change bangla',
      'passport photo maker free',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'পাসপোর্ট সাইজ ছবি',
      'পাসপোর্ট সাইজ ছবি বানানো',
      'চাকরির আবেদনের ছবি',
      'ছবির ব্যাকগ্রাউন্ড সাদা করা',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'wedding-video-invitation-card-canva-income-bangla',
    title:
      'বিয়ের ভিডিও দাওয়াত কার্ড মোবাইলেই বানিয়ে আয়?! Canva ফ্রি টেমপ্লেটে WhatsApp ভিডিও কার্ড সার্ভিসের পূর্ণ গাইড',
    description:
      'Wedding invitation video Bangla গাইড — digital invitation card bangla, biye r dawat card, canva bangla tutorial ও mobile diye income শিখে মোবাইলে ফ্রিতে বিয়ের ভিডিও দাওয়াত কার্ড বানানোর সার্ভিস দিয়ে ইনকামের পূর্ণ পথ। স্যাম্পল, ক্লায়েন্ট, প্যাকেজ, রেট, সতর্কতা, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-20',
    dateBn: '২০ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/wedding-video-invitation-card-service-card.jpg',
    alt: 'বিয়ের ভিডিও দাওয়াত কার্ড মোবাইলেই বানিয়ে ইনকাম — Canva ফ্রি টেমপ্লেটে WhatsApp ভিডিও কার্ড',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'wedding invitation',
      'video invitation card',
      'digital invitation card',
      'canva design',
      'client',
    ],
    keywords: [
      'wedding invitation video bangla',
      'digital invitation card bangla',
      'biye r dawat card',
      'canva bangla tutorial',
      'whatsapp invitation video',
      'wedding card design bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'বিয়ের ভিডিও দাওয়াত কার্ড',
      'ডিজিটাল দাওয়াত কার্ড',
      'বিয়ের কার্ড বানানো',
      'ক্যানভা বাংলা',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'google-vids-free-ai-video-bangla-guide',
    title:
      'Gmail অ্যাকাউন্টেই ২৫টা AI ভিডিও ফ্রি?! Google Vids বাংলা গাইড — ৩১ জানুয়ারি পর্যন্ত অফার',
    description:
      'Google Vids Bangla গাইড — free ai video bangla, google vids bangla tutorial, ai diye video banano ও text to video ai bangla শিখুন। Gmail অ্যাকাউন্টেই ৩১ জানুয়ারি ২০২৭ পর্যন্ত সর্বোচ্চ ২৫টা AI ভিডিও ফ্রি, প্রম্পট লেখা, Reels-এ ব্যবহার, সতর্কতা, ৩০ দিনের পরিকল্পনা ও FAQসহ পূর্ণ গাইড।',
    category: 'AI টুলস',
    dateISO: '2026-12-20',
    dateBn: '২০ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/google-vids-free-ai-video-card.jpg',
    alt: 'Gmail অ্যাকাউন্টেই ২৫টা AI ভিডিও ফ্রি — Google Vids বাংলা গাইড',
    tags: [
      'ai video',
      'google vids',
      'ai tools',
      'free ai video',
      'text to video',
      'online income',
      'mobile income',
      'ai income',
      'reels',
      'youtube shorts',
    ],
    keywords: [
      'google vids bangla',
      'google vids bangla tutorial',
      'free ai video bangla',
      'ai diye video banano',
      'ai video bangla',
      'text to video ai bangla',
      'ai diye income',
      'ai tools bangla',
      'mobile diye income',
      'online income bangla',
      'এআই ভিডিও',
      'এআই দিয়ে ভিডিও বানানো',
      'ফ্রি এআই ভিডিও',
      'এআই দিয়ে ইনকাম',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'প্রম্পট লেখার নিয়ম',
    ],
  },
  {
    slug: 'digital-business-card-qr-service-income-bangla',
    title:
      'কার্ড হারালেই নম্বর শেষ? মোবাইলে ফ্রিতে QR ডিজিটাল বিজনেস কার্ড বানানোর সার্ভিস দিয়ে ইনকাম',
    description:
      'Digital business card Bangla গাইড — qr code banano bangla, digital business card bangla, visiting card design bangla ও mobile diye income শিখে মোবাইলে ফ্রিতে দোকান ও সেলারদের জন্য QR ডিজিটাল বিজনেস কার্ড বানানোর সার্ভিস দিয়ে ইনকামের পূর্ণ পথ। ক্লায়েন্ট, প্যাকেজ, রেট, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-20',
    dateBn: '২০ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/digital-business-card-qr-service-card.jpg',
    alt: 'কার্ড হারালেই নম্বর শেষ — মোবাইলে ফ্রিতে QR ডিজিটাল বিজনেস কার্ড বানানোর সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'digital business card',
      'qr code',
      'visiting card',
      'small business',
      'client',
    ],
    keywords: [
      'digital business card bangla',
      'qr code banano bangla',
      'visiting card design bangla',
      'business card banano bangla',
      'qr code diye income',
      'mobile diye income',
      'online income bangla',
      'online income bangladesh',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'ডিজিটাল বিজনেস কার্ড',
      'কিউআর কোড বানানো',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
      'ঘরে বসে ইনকাম',
    ],
  },
  {
    slug: 'mobile-pdf-scan-document-service-income-bangla',
    title:
      'কাগজের ছবি ঝাপসা? মোবাইলে ফ্রিতে PDF স্ক্যান সার্ভিস দিয়ে ইনকাম',
    description:
      'PDF scan Bangla গাইড — mobile diye pdf banano, document scan bangla, pdf scan bangla ও mobile diye income শিখে মোবাইলে ফ্রিতে ছাত্র ও চাকরিপ্রার্থীদের ডকুমেন্ট স্ক্যান, মার্জ ও সাইজ কমানোর সার্ভিস দিয়ে ইনকামের পূর্ণ পথ। ক্লায়েন্ট, প্যাকেজ, রেট, গোপনীয়তা, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-20',
    dateBn: '২০ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/mobile-pdf-scan-service-card.jpg',
    alt: 'কাগজের ছবি ঝাপসা — মোবাইলে ফ্রিতে PDF স্ক্যান সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'pdf scan',
      'document scan',
      'client',
      'portfolio',
      'small business',
    ],
    keywords: [
      'pdf scan bangla',
      'mobile diye pdf banano',
      'document scan bangla',
      'mobile scanner bangla',
      'pdf banano bangla',
      'mobile diye income',
      'online income bangla',
      'online income bangladesh',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'পিডিএফ স্ক্যান',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
      'ঘরে বসে ইনকাম',
    ],
  },
  {
    slug: 'dokan-hisab-google-sheet-service-income-bangla',
    title:
      'খাতায় হিসাব হারায়? মোবাইলে ফ্রিতে দোকানের Google Sheet হিসাব সেটআপ সার্ভিস দিয়ে ইনকাম',
    description:
      'Google Sheet Bangla গাইড — dokan hisab, google sheets bangla, hisab rakhar app ও mobile diye income শিখে মোবাইলে ফ্রিতে দোকানের বিক্রি, খরচ, বাকি ও স্টকের হিসাবের শিট সেটআপ সার্ভিস দিয়ে ইনকামের পূর্ণ পথ। ক্লায়েন্ট, প্যাকেজ, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-19',
    dateBn: '১৯ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/dokan-hisab-google-sheet-service-card.jpg',
    alt: 'খাতায় হিসাব হারায় — মোবাইলে ফ্রিতে দোকানের Google Sheet হিসাব সেটআপ সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'google sheets',
      'dokan hisab',
      'small business',
      'online seller',
      'client',
      'portfolio',
    ],
    keywords: [
      'google sheet bangla',
      'dokan hisab',
      'google sheets bangla',
      'hisab rakhar app',
      'dokaner hisab',
      'google sheets bangla tutorial',
      'mobile diye income',
      'online income bangla',
      'online income bangladesh',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'দোকানের হিসাব',
      'বাকির খাতা',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'whatsapp-business-auto-reply-setup-service-income-bangla',
    title:
      'রাতের মেসেজ মিস মানেই বিক্রি শেষ?! WhatsApp Business অটো রিপ্লাই সেটআপ সার্ভিসে ফ্রিতে ইনকাম',
    description:
      'WhatsApp business auto reply Bangla গাইড — whatsapp diye income, mobile diye income ও online income bangla শিখুন। Greeting, Away ও Quick Replies সেটআপ করে অনলাইন সেলারদের সার্ভিস দিয়ে ফ্রিতে ইনকামের পূর্ণ পথ: ক্লায়েন্ট, প্যাকেজ, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-19',
    dateBn: '১৯ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/whatsapp-auto-reply-service-card.jpg',
    alt: 'রাতের মেসেজ মিস মানেই বিক্রি শেষ — WhatsApp Business অটো রিপ্লাই সেটআপ সার্ভিসে ফ্রিতে ইনকাম',
    tags: [
      'whatsapp business',
      'auto reply',
      'mobile income',
      'online income',
      'free income',
      'student income',
      'freelancing',
      'online seller',
      'small business',
      'client',
      'quick reply',
      'customer service',
    ],
    keywords: [
      'whatsapp business auto reply bangla',
      'whatsapp auto reply setup',
      'whatsapp business bangla tutorial',
      'whatsapp diye income',
      'mobile diye income',
      'online income bangla',
      'online income bangladesh',
      'freelancing bangla',
      'ghore bose income',
      'student online income bangladesh',
      'whatsapp quick reply bangla',
      'whatsapp greeting message',
      'whatsapp away message',
      'হোয়াটসঅ্যাপ অটো রিপ্লাই',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ঘরে বসে ইনকাম',
      'ছাত্রদের ইনকাম',
    ],
  },
  {
    slug: 'muse-video-2-ai-video-bangla-guide',
    title:
      'ক্যামেরা ছাড়াই সিনেমা?! এক প্রম্পটে সাউন্ডসহ AI ভিডিও — Muse Video 2 বাংলা গাইড',
    description:
      'AI video Bangla গাইড — Muse Video 2, ai diye video banano, text to video ai Bangla ও ai diye income শিখুন। এক প্রম্পটে সাউন্ডসহ ৩০ সেকেন্ডের AI ভিডিও, প্রম্পট গঠন, সিন ভাগ, কথায় এডিট ও এক্সটেন্ড, Reels-এ ব্যবহার, সতর্কতা, ৩০ দিনের পরিকল্পনা ও FAQসহ পূর্ণ গাইড।',
    category: 'AI টুলস',
    dateISO: '2026-12-19',
    dateBn: '১৯ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/muse-video-2-card.jpg',
    alt: 'ক্যামেরা ছাড়াই সিনেমা — এক প্রম্পটে সাউন্ডসহ AI ভিডিও Muse Video 2 বাংলা গাইড',
    tags: [
      'ai video',
      'muse ai',
      'text to video',
      'ai tools',
      'mobile income',
      'online income',
      'content creation',
      'facebook reels',
      'youtube shorts',
      'video editing',
      'free income',
      'student income',
    ],
    keywords: [
      'ai video bangla',
      'muse video 2',
      'ai diye video banano',
      'text to video ai bangla',
      'ai video maker bangla',
      'prompt diye video banano',
      'ai diye income',
      'mobile diye income',
      'online income bangla',
      'facebook reels ai video',
      'youtube shorts ai video',
      'ghore bose income',
      'এআই ভিডিও বানানো',
      'প্রম্পট দিয়ে ভিডিও',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
    ],
  },
  {
    slug: 'digital-invitation-card-making-service-income-bangla',
    title:
      'কার্ড ছাপাতে হাজার টাকা? মোবাইলে ফ্রিতে ডিজিটাল দাওয়াত কার্ড বানানোর সার্ভিস দিয়ে ইনকাম',
    description:
      'Invitation card Bangla গাইড — digital invitation card Bangla, biye card design, biyer card banano ও canva invitation card শিখে মোবাইলে ফ্রিতে বিয়ে, জন্মদিন ও আকিকার ডিজিটাল দাওয়াত কার্ড বানানোর সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-19',
    dateBn: '১৯ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/digital-invitation-card-service-card.jpg',
    alt: 'কার্ড ছাপাতে হাজার টাকা — মোবাইলে ফ্রিতে ডিজিটাল দাওয়াত কার্ড বানানোর সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'invitation card',
      'wedding card',
      'card design',
      'canva',
      'graphic design',
      'client',
      'portfolio',
    ],
    keywords: [
      'invitation card bangla',
      'digital invitation card bangla',
      'biye card design',
      'biyer card banano',
      'wedding invitation card bangla',
      'canva invitation card',
      'jonmodin card banano',
      'dawat card bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'দাওয়াত কার্ড',
      'বিয়ের কার্ড বানানো',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'youtube-thumbnail-making-service-income-bangla',
    title:
      'ভিডিও ভালো, ক্লিক নেই? মোবাইলে ফ্রিতে YouTube থাম্বনেইল বানানোর সার্ভিস দিয়ে ইনকাম',
    description:
      'Thumbnail banano Bangla গাইড — youtube thumbnail Bangla, mobile diye thumbnail banano, thumbnail maker Bangla ও canva thumbnail Bangla শিখে মোবাইলে ফ্রিতে ছোট ইউটিউবার ও ক্রিয়েটরদের থাম্বনেইল বানানোর সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-19',
    dateBn: '১৯ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/youtube-thumbnail-service-card.jpg',
    alt: 'ভিডিও ভালো ক্লিক নেই — মোবাইলে ফ্রিতে YouTube থাম্বনেইল বানানোর সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'youtube thumbnail',
      'thumbnail design',
      'canva',
      'pixellab',
      'graphic design',
      'content creator',
      'client',
      'portfolio',
    ],
    keywords: [
      'thumbnail banano bangla',
      'youtube thumbnail bangla',
      'mobile diye thumbnail banano',
      'thumbnail maker bangla',
      'canva thumbnail bangla',
      'pixellab thumbnail bangla',
      'youtube thumbnail size',
      'thumbnail design bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'থাম্বনেইল বানানো',
      'ইউটিউব থাম্বনেইল',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'mobile-presentation-slide-making-service-income-bangla',
    title:
      'স্লাইড দেখে সবাই ঘুমায়? মোবাইলে ফ্রিতে প্রেজেন্টেশন স্লাইড বানানোর সার্ভিস দিয়ে ইনকাম',
    description:
      'Presentation banano Bangla গাইড — slide banano mobile, powerpoint Bangla, presentation design Bangla ও google slides Bangla শিখে মোবাইলে ফ্রিতে ছাত্র, শিক্ষক ও ছোট ব্যবসার প্রেজেন্টেশন স্লাইড সাজানোর সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-18',
    dateBn: '১৮ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/presentation-slide-service-card.jpg',
    alt: 'স্লাইড দেখে সবাই ঘুমায় — মোবাইলে ফ্রিতে প্রেজেন্টেশন স্লাইড বানানোর সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'presentation design',
      'slide design',
      'canva',
      'google slides',
      'graphic design',
      'client',
      'portfolio',
    ],
    keywords: [
      'presentation banano bangla',
      'slide banano mobile',
      'powerpoint bangla',
      'presentation design bangla',
      'google slides bangla',
      'canva presentation bangla',
      'presentation slide banano',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'প্রেজেন্টেশন বানানো',
      'স্লাইড বানানো',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'google-form-order-form-sheet-service-income-bangla',
    title:
      'ইনবক্সে অর্ডার, ঠিকানা কোথায়? মোবাইলে ফ্রিতে Google Form অর্ডার ফর্ম ও Sheet সেটআপ সার্ভিস দিয়ে ইনকাম',
    description:
      'Google Form Bangla গাইড — order form Bangla, google sheets Bangla, facebook page order Bangla ও online seller Bangladesh শিখে মোবাইলে ফ্রিতে অনলাইন সেলারদের অর্ডার ফর্ম ও Sheet সেটআপ সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-18',
    dateBn: '১৮ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/google-form-order-service-card.jpg',
    alt: 'ইনবক্সে অর্ডার ঠিকানা কোথায় — মোবাইলে ফ্রিতে Google Form অর্ডার ফর্ম ও Sheet সেটআপ সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'google forms',
      'google sheets',
      'order form',
      'online seller',
      'facebook page',
      'small business',
      'client',
    ],
    keywords: [
      'google form bangla',
      'order form bangla',
      'google sheets bangla',
      'facebook page order bangla',
      'online seller bangladesh',
      'google form order bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'গুগল ফর্ম',
      'অর্ডার ফর্ম',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'facebook-content-calendar-caption-service-income-bangla',
    title:
      'পেজ আছে, পোস্ট নেই? মোবাইলে ফ্রিতে ৩০ দিনের কনটেন্ট ক্যালেন্ডার ও ক্যাপশন প্যাকেজ সার্ভিস দিয়ে ইনকাম',
    description:
      'Content calendar Bangla গাইড — facebook page caption Bangla, caption writing Bangla ও facebook page management Bangla শিখে মোবাইলে ফ্রিতে ছোট ব্যবসার ৩০ দিনের কনটেন্ট ক্যালেন্ডার ও ক্যাপশন প্যাকেজ সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-18',
    dateBn: '১৮ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/content-calendar-service-card.jpg',
    alt: 'পেজ আছে পোস্ট নেই — মোবাইলে ফ্রিতে ৩০ দিনের কনটেন্ট ক্যালেন্ডার ও ক্যাপশন প্যাকেজ সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'content calendar',
      'caption writing',
      'facebook page',
      'social media marketing',
      'local business marketing',
      'small business',
      'client',
    ],
    keywords: [
      'content calendar bangla',
      'facebook page caption bangla',
      'caption writing bangla',
      'facebook page management bangla',
      'social media marketing bangla',
      'ai diye income',
      'local business marketing bangla',
      'small business bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'কনটেন্ট ক্যালেন্ডার',
      'ফেসবুক পেজ ক্যাপশন',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'mobile-cv-making-service-income-bangla',
    title:
      'CV দেখেই বাদ? মোবাইলে ফ্রিতে CV বানানোর সার্ভিস দিয়ে ইনকাম',
    description:
      'CV banano Bangla গাইড — mobile diye CV banano, CV format Bangladesh ও resume banano mobile শিখে মোবাইলে ফ্রিতে চাকরিপ্রার্থীদের CV বানানোর সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-18',
    dateBn: '১৮ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/cv-making-service-card.jpg',
    alt: 'CV দেখেই বাদ — মোবাইলে ফ্রিতে CV বানানোর সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'cv making',
      'resume writing',
      'job seekers',
      'client',
      'portfolio',
    ],
    keywords: [
      'cv banano bangla',
      'mobile diye cv banano',
      'cv format bangladesh',
      'resume banano mobile',
      'cv baniye income',
      'chakrir cv bangla',
      'cv maker bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'সিভি বানানো',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'mobile-product-photo-editing-service-income-bangla',
    title:
      'পণ্যের ছবি দেখে ক্রেতা পালায়? মোবাইলে ফ্রিতে প্রোডাক্ট ছবি এডিট সার্ভিস দিয়ে ইনকাম',
    description:
      'Product photo editing Bangla গাইড — background remove bangla, online shop photo editing ও mobile diye income শিখে মোবাইলে ফ্রিতে অনলাইন বিক্রেতাদের ছবি সাজানোর সার্ভিস দিয়ে ইনকাম করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-18',
    dateBn: '১৮ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/product-photo-editing-card.jpg',
    alt: 'পণ্যের ছবি দেখে ক্রেতা পালায় — মোবাইলে ফ্রিতে প্রোডাক্ট ছবি এডিট সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'product photo editing',
      'background remove',
      'online shop',
      'local business marketing',
      'client',
    ],
    keywords: [
      'product photo editing bangla',
      'background remove bangla',
      'online shop photo editing',
      'photo editing diye income',
      'mobile photo editing bangla',
      'online shop bangla',
      'local business marketing bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'প্রোডাক্ট ছবি এডিট',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'whatsapp-business-catalog-setup-income-bangla',
    title:
      'দোকান আছে, WhatsApp-এ পণ্য নেই? মোবাইলে ফ্রিতে WhatsApp Business ক্যাটালগ সেটআপ সার্ভিস দিয়ে ইনকাম',
    description:
      'WhatsApp Business Bangla গাইড — whatsapp catalog bangla, whatsapp diye business ও local business marketing Bangla শিখে মোবাইলে ফ্রিতে দোকানের ক্যাটালগ সেটআপ সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-17',
    dateBn: '১৭ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/whatsapp-business-catalog-card.jpg',
    alt: 'দোকান আছে WhatsApp-এ পণ্য নেই — মোবাইলে ফ্রিতে WhatsApp Business ক্যাটালগ সেটআপ সার্ভিস দিয়ে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'whatsapp business',
      'whatsapp catalog',
      'local business marketing',
      'online shop',
      'client',
    ],
    keywords: [
      'whatsapp business bangla',
      'whatsapp catalog bangla',
      'whatsapp diye business',
      'whatsapp business setup bangla',
      'online shop bangla',
      'local business marketing bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'হোয়াটসঅ্যাপ বিজনেস',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'qr-code-menu-restaurant-income-bangla',
    title:
      'মেনু কার্ডের জন্য অপেক্ষা? মোবাইলে ফ্রিতে QR কোড মেনু বানিয়ে রেস্টুরেন্ট থেকে ইনকাম',
    description:
      'QR code menu Bangla গাইড — digital menu Bangla ও restaurant marketing Bangla শিখে মোবাইলে ফ্রিতে QR মেনু সেটআপ সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ। ক্লায়েন্ট, রেট, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-17',
    dateBn: '১৭ ডিসেম্বর ২০২৬',
    image: 'https://growwithovro.vercel.app/images/qr-code-menu-card.jpg',
    alt: 'মেনু কার্ডের জন্য অপেক্ষা — মোবাইলে ফ্রিতে QR কোড মেনু বানিয়ে রেস্টুরেন্ট থেকে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'qr menu',
      'digital menu',
      'restaurant marketing',
      'local business marketing',
      'client',
    ],
    keywords: [
      'qr code menu bangla',
      'qr menu restaurant bangladesh',
      'digital menu bangla',
      'restaurant marketing bangla',
      'local business marketing bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'কিউআর কোড মেনু',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'google-business-profile-dokan-map-setup-income-bangla',
    title:
      'দোকান Google-এ নেই? মোবাইলে ফ্রিতে Google Business Profile সেটআপ সার্ভিস দিয়ে ইনকাম',
    description:
      'Google Business Profile Bangla গাইড — google map e dokan add, local SEO Bangla ও local business marketing Bangla শিখে মোবাইলে ফ্রিতে দোকানের Map সেটআপ সার্ভিস দিয়ে mobile diye income করার পূর্ণ পথ, ক্লায়েন্ট, রেট, সাধারণ ভুল ও FAQসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-17',
    dateBn: '১৭ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/google-business-profile-card.jpg',
    alt: 'দোকান Google-এ নেই — মোবাইলে ফ্রিতে Google Business Profile সেটআপ করে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'local seo',
      'google business profile',
      'google map',
      'local business marketing',
      'client',
    ],
    keywords: [
      'google business profile bangla',
      'google map e dokan add',
      'local seo bangla',
      'local business marketing bangla',
      'mobile diye income',
      'online income bangla',
      'freelancing bangla',
      'student online income bangladesh',
      'ghore bose income',
      'গুগল ম্যাপে দোকান',
      'মোবাইল দিয়ে ইনকাম',
      'অনলাইনে ইনকাম',
      'ফ্রিল্যান্সিং বাংলা',
    ],
  },
  {
    slug: 'facebook-reels-income-bangla-monetization-guide',
    title:
      'Facebook Reels-এ ভিউ আছে, টাকা নেই? মনিটাইজেশনের আসল শর্ত ও ইনভাইট পাওয়ার বাস্তব পথ',
    description:
      'Facebook Reels income Bangla — facebook monetization Bangladesh ও facebook page income Bangla-র পূর্ণ গাইড। Content Monetization এখন ইনভাইট-অনলি, বাংলাদেশ ও বাংলা যোগ্য তালিকায়, Reels থেকে ইনকামের আসল শর্ত, সাধারণ ভুল, ৩০ দিনের পরিকল্পনা ও FAQসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-17',
    dateBn: '১৭ ডিসেম্বর ২০২৬',
    image:
      'https://growwithovro.vercel.app/images/facebook-reels-income-card.jpg',
    alt: 'Facebook Reels-এ ভিউ আছে টাকা নেই — মনিটাইজেশনের আসল শর্ত ও ইনভাইট পাওয়ার বাস্তব পথ',
    tags: [
      'facebook reels',
      'facebook monetization',
      'online income',
      'free income',
      'mobile income',
      'content monetization',
      'facebook page',
      'video editing',
      'capcut',
    ],
    keywords: [
      'facebook reels income bangla',
      'facebook monetization bangladesh',
      'facebook page income bangla',
      'reels theke income',
      'ফেসবুক রিলস থেকে ইনকাম',
      'ফেসবুক মনিটাইজেশন',
      'content monetization invite',
      'mobile diye income',
      'online income bangla',
    ],
  },
  {
    slug: 'student-mobile-free-online-income-bangladesh',
    title: 'ছাত্র হয়েও মোবাইলে ইনকাম! পড়াশোনার পাশাপাশি ফ্রিতে শুরু করার ৫টা বাস্তব পথ',
    description:
      'Student online income Bangladesh — mobile diye income ও ghore bose income-এর পূর্ণ গাইড। পড়াশোনার পাশাপাশি মোবাইলে ফ্রিতে শুরু করার ৫টা বাস্তব পথ, ৩০ দিনের পরিকল্পনা ও ক্লায়েন্ট পাওয়ার কৌশলসহ বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-17',
    dateBn: '১৭ ডিসেম্বর ২০২৬',
    image: 'https://growwithovro.vercel.app/images/student-income-card.jpg',
    alt: 'ছাত্র হয়েও মোবাইলে ইনকাম — পড়াশোনার পাশাপাশি ফ্রিতে শুরু করার ৫টা বাস্তব পথ',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'client',
      'portfolio',
      'capcut',
      'canva',
    ],
    keywords: [
      'student online income bangladesh',
      'mobile diye income',
      'ghore bose income',
      'freelancing bangla',
      'ছাত্রদের অনলাইন ইনকাম',
      'মোবাইল দিয়ে ইনকাম',
      'online income bangla',
    ],
  },
  {
    slug: 'windows-update-bipod-naki-nirapod-bangla-guide',
    title: 'Windows আপডেট দিলেই বিপদ? আগে এটা জানুন!',
    description:
      'Windows update Bangla guide — আপডেটের আগে ব্যাকআপ ও প্রস্তুতি, PC slow হলে সমাধান, Pause ও Uninstall করার নিয়মসহ নিরাপদে আপডেট দেওয়ার পূর্ণ গাইড।',
    category: 'টেক টিপস',
    dateISO: '2026-12-16',
    dateBn: '১৬ ডিসেম্বর ২০২৬',
    image: 'https://growwithovro.vercel.app/images/windows-update-card.jpg',
    alt: 'Windows আপডেট দিলেই বিপদ — নিরাপদে আপডেট দেওয়ার বাংলা গাইড',
    tags: ['windows', 'pc', 'computer', 'problem solution', 'tech tips'],
    keywords: [
      'windows update bangla',
      'windows update problem',
      'pc slow solution',
      'windows update pause',
      'windows update uninstall',
      'computer tips bangla',
    ],
  },
  {
    slug: 'mobile-capcut-video-editing-freelancing-income',
    title: 'কম্পিউটার ছাড়াই ফ্রিল্যান্সিং?! মোবাইলে CapCut শিখে ফ্রিতে ইনকাম',
    description:
      'মোবাইল দিয়ে CapCut ভিডিও এডিটিং শিখে ফ্রিল্যান্সিং ইনকামের পূর্ণ গাইড — শেখার রুটিন, পোর্টফোলিও, ক্লায়েন্ট পাওয়ার কৌশল আর রেটসহ ধাপে ধাপে বিস্তারিত, এক টাকাও ইনভেস্ট ছাড়া।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-16',
    dateBn: '১৬ ডিসেম্বর ২০২৬',
    image: 'https://growwithovro.vercel.app/images/capcut-card.jpg',
    alt: 'কম্পিউটার ছাড়াই ফ্রিল্যান্সিং — মোবাইলে CapCut শিখে ফ্রিতে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'video editing',
      'capcut',
      'client',
      'portfolio',
    ],
    keywords: [
      'capcut editing bangla tutorial',
      'mobile diye income',
      'mobile diye freelancing',
      'student online income bangladesh',
      'freelancing bangla',
      'ghore bose income',
      'video editing income',
    ],
  },
  {
    slug: 'mobile-canva-design-sell-income',
    title: 'ডিজাইন শিখতে কম্পিউটার লাগবে না! মোবাইলে Canva শিখে ইনকাম',
    description:
      'মোবাইলে Canva দিয়ে পোস্টার ও থাম্বনেইল ডিজাইন বিক্রি করে ইনকামের পূর্ণ গাইড — শেখার রুটিন, পোর্টফোলিও, ক্লায়েন্ট আর রেটসহ ৫ ধাপে বিস্তারিত।',
    category: 'ফ্রি ইনকাম',
    dateISO: '2026-12-16',
    dateBn: '১৬ ডিসেম্বর ২০২৬',
    image: 'https://growwithovro.vercel.app/images/canva-card.jpg',
    alt: 'ডিজাইন শিখতে কম্পিউটার লাগবে না — মোবাইলে Canva শিখে ফ্রিতে ইনকাম',
    tags: [
      'mobile income',
      'freelancing',
      'online income',
      'free income',
      'student income',
      'graphic design',
      'canva',
      'client',
      'portfolio',
      'thumbnail design',
      'poster design',
    ],
    keywords: [
      'canva bangla tutorial mobile',
      'mobile diye income',
      'canva design sell',
      'student online income bangladesh',
      'freelancing bangla',
      'ghore bose income',
      'thumbnail design bangla',
      'poster design bangla',
    ],
  },
];

const norm = (s: string) => s.trim().toLowerCase();
const normSet = (list: string[]) => new Set(list.map(norm));

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'bangla', 'guide', 'tutorial',
  'কীভাবে', 'করে', 'দিয়ে', 'শিখে', 'পূর্ণ', 'গাইড', 'আর', 'ও',
]);

function tokens(article: Article): Set<string> {
  const text = `${article.title} ${article.description} ${article.keywords.join(' ')}`
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ');
  return new Set(
    text.split(/\s+/).filter((w) => w.length > 2 && !STOPWORDS.has(w)),
  );
}

// রিলেভ্যান্স স্কোর: একই ক্যাটাগরি সবচেয়ে বেশি, তারপর ট্যাগ, কিওয়ার্ড, শব্দ মিল।
export function relevanceScore(current: Article, candidate: Article): number {
  let score = 0;
  if (norm(current.category) === norm(candidate.category)) score += 10;

  const currentTags = normSet(current.tags);
  for (const tag of candidate.tags) if (currentTags.has(norm(tag))) score += 4;

  const currentKeywords = normSet(current.keywords);
  for (const keyword of candidate.keywords) {
    if (currentKeywords.has(norm(keyword))) score += 3;
  }

  const currentTokens = tokens(current);
  let tokenMatches = 0;
  for (const token of tokens(candidate)) {
    if (currentTokens.has(token)) tokenMatches += 1;
  }
  score += Math.min(tokenMatches, 10) * 0.5;

  return score;
}

// বর্তমান আর্টিকেল বাদে সবচেয়ে রিলেভেন্ট আর্টিকেলগুলো আগে;
// স্কোর সমান হলে নতুন আর্টিকেল আগে। রিলেভেন্ট কম থাকলে
// বাকি জায়গা সর্বশেষ আর্টিকেল দিয়ে পূরণ হয় (সাজেশন খালি থাকে না)।
export function getRelatedArticles(currentSlug: string, limit = 3): Article[] {
  const current = articles.find((a) => a.slug === currentSlug);
  if (!current) return articles.slice(0, limit);
  return articles
    .filter((a) => a.slug !== currentSlug)
    .map((article, index) => ({
      article,
      index,
      score: relevanceScore(current, article),
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.article.dateISO.localeCompare(a.article.dateISO) ||
        a.index - b.index,
    )
    .slice(0, limit)
    .map((entry) => entry.article);
}
