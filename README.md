# Grow with Ovro Website
বাংলা ব্লগ — ফ্রিতে অনলাইনে ইনকাম টিপস, প্রবলেম সলিউশন, টেক টিপস। Astro static, Vercel deploy.

## নতুন ভিডিও থেকে অটো ব্লগ
1. `src/pages/blog/<keyword-slug>.astro` ফাইল বানাও (আগের আর্টিকেল কপি করে টাইটেল/ডেসক্রিপশন/বডি/YouTube লিংক বদলাও, schema date আপডেট), শেষে `<RelatedArticles currentSlug="<slug>" />` বসাও।
2. `src/data/articles.ts`-এর তালিকার উপরে নতুন এন্ট্রি যোগ করো (সঠিক ক্যাটাগরি/ট্যাগ/কিওয়ার্ডসহ) — হোমপেজ কার্ড, RSS, রিলেভেন্ট সাজেশন আর সব ব্লগের ব্যাকলিংক অটো আসবে, হাতে কার্ড যোগ নয়।
3. সরাসরি Vercel deploy: `python3 ~/workspace/custom-connectors/custom.vercel/bin/deploy.py --build`, তারপর GitHub push: `python3 ~/workspace/custom-connectors/custom.github/bin/push.py --message "<ব্লগ টাইটেল>"`। Sitemap অটো তৈরি হয়। লাইভ যাচাই বাধ্যতামূলক।

## আর্টিকেলে YouTube ভিডিও embed
প্রতিটা ব্লগ আর্টিকেলে ভিডিও embed বাধ্যতামূলক:
1. `import YouTubeEmbed from '../../components/YouTubeEmbed.astro';`
2. ইন্ট্রোর পরে বসাও: `<YouTubeEmbed videoId="<YouTube video ID>" title="<ভিডিওর টাইটেল>" />`
3. Responsive 9:16, lazy load, youtube-nocookie — কম্পোনেন্টেই সেট করা।
4. ভিডিও আপলোডের আগে আর্টিকেল বানালে `const youtubeVideoId = '';` রেখে placeholder দেখাও, আপলোড হলে ID বসিয়ে redeploy করো।

## আর্টিকেল দৈর্ঘ্যের নিয়ম (Ovro, 2026-12-16)
প্রতিটা ব্লগ আর্টিকেল কমপক্ষে ২৫০০ শব্দের পূর্ণ গাইড হবে — ছোট আর্টিকেল চলবে না।
বাধ্যতামূলক সেকশন: হুক ভূমিকা, কেন/প্রেক্ষাপট, ধাপে ধাপে বিস্তারিত (সাব-হেডিংসহ), উদাহরণ, সাধারণ ভুল, কৌশল, ৩০ দিনের কর্মপরিকল্পনা, FAQ (দৃশ্যমান + FAQPage schema), উপসংহার CTA, internal linking, YouTube embed।
কিওয়ার্ড স্বাভাবিকভাবে, বাংলা বানান যাচাই, মিথ্যা আয়ের গ্যারান্টি নয়।

## কিওয়ার্ড রিসার্চ নিয়ম (Ovro, 2026-12-16)
প্রতিটা ব্লগের আগে কিওয়ার্ড রিসার্চ বাধ্যতামূলক: primary, secondary, long-tail, question/FAQ কিওয়ার্ড, Bangla + English/Roman Bangla mix (YouTube/Google autocomplete + ~/workspace/goals/grow-with-ovro-tech-community/files/youtube-keyword-research.md)।
কিওয়ার্ড স্বাভাবিকভাবে বসবে: টাইটেল, মেটা ডেসক্রিপশন, URL slug, H2/H3, ভূমিকা, FAQ (দৃশ্যমান + FAQPage schema)। Keyword stuffing নয়।

## সুপার SEO চেকলিস্ট (Ovro, 2026-12-16)
প্রতিটা আর্টিকেল লাইভের আগে যাচাই: keyword title, meta description, OG (title/description/type/url/image/site_name/locale bn_BD), Twitter card, canonical, robots index,follow, schema Article + FAQPage, sitemap.xml, robots.txt (Sitemap লাইনসহ), internal linking (অন্য আর্টিকেল + হোম), image alt / embed title, heading structure (একটাই H1, H2 সেকশন, H3 সাব), keyword density স্বাভাবিক (stuffing নয়), URL slug কিওয়ার্ড-ভিত্তিক।
Deploy নোট: dist ফাইল create_deployment-এ utf-8 inline, projectSettings framework null, buildCommand/installCommand খালি, outputDirectory "." — নাহলে astro build error হয়।

## Cross-links (2026-12-16)
- Facebook: https://www.facebook.com/1513433458517008
- YouTube: https://youtube.com/@GrowwithOvro
- Website: https://growwithovro.vercel.app
Every article ends with Facebook + YouTube links; every YouTube description includes website + Facebook; every Facebook caption/details comment includes website blog + YouTube links.

## থাম্বনেইল নিয়ম (Ovro, 2026-12-16)
প্রতিটা ভিডিও/ব্লগ/পোস্টে থাম্বনেইল বাধ্যতামূলক সব প্ল্যাটফর্মে: Facebook Reels কভার (Graph API POST /{video-id}/thumbnails, is_preferred=true), YouTube কাস্টম থাম্বনেইল, ব্লগ হোমপেজ কার্ড ছবি + আর্টিকেল hero + og:image (1200x630)। A স্টাইল: plain Indigo Clean gradient, বিশাল bold hook, হলুদ highlight, পরিষ্কার phone mockup। ছবি public/images/-এ রাখো (GitHub snapshot binary push হয় না, Vercel inline deploy-তে base64/upload_file দিয়ে যাবে)।

## ব্লগ কার্ড ছবির আকার (Ovro, 2026-12-16)
ব্লগ কার্ড/hero/og:image ছবি wide ছোট কার্ড আকারের হবে (1200x630), লম্বা (9:16) ভিডিও থাম্বনেইল নয় — লম্বা ছবি কার্ডে বেশি বড় দেখায়। A স্টাইল: plain Indigo Clean gradient, বড় hook, হলুদ highlight, Anek Bangla, ছোট phone mockup। ছবি public/images/*-card.jpg; GitHub snapshot binary push হয় না বলে কোডে absolute URL (grow-with-ovro.vercel.app/images/...) ব্যবহার হয়, ছবি inline Vercel deploy-তে ওই প্রজেক্টে যায়।

## ব্লগ হোমপেজ কার্ড স্টাইল (Ovro, 2026-12-16)
অন্যান্য ব্লগের মতো কমপ্যাক্ট কার্ড গ্রিড: মোবাইলে ১ কলাম, ট্যাবলেটে ২, ডেস্কটপে ৩ কলাম। ওয়েবসাইটে লম্বা/বড় ছবি নয় (Ovro, 2026-12-17: "এখন থেকে এটা মাথায় রাখবি"): কার্ড ছবি ছোট wide, aspect-ratio 1200/630, পুরা ছবি কাটা ছাড়া দেখা যাবে (fixed-height/object-fit:cover দিয়ে স্কয়ারে কাটা নয়); আর্টিকেল hero ছবিও ছোট wide (max-width 610px, max-height 320px, aspect-ratio 1200/630)। কার্ডে ছবির নিচে ছোট করে ক্যাটাগরি + তারিখ, তারপর টাইটেল (সর্বোচ্চ ২ লাইন), তার নিচে মেটা ডেসক্রিপশন/ছোট সারাংশ (সর্বোচ্চ ৩ লাইন)। নতুন আর্টিকেলের কার্ড ডেটা ফাইল থেকে এই একই ফরম্যাটে অটো আসবে।

## প্রতিদিন পোস্ট = ব্লগ (Ovro, 2026-12-16)
প্রতিদিন যতটা পোস্ট প্রকাশ হবে — ইমেজ পোস্ট হোক বা ভিডিও — ততটা ব্লগ আর্টিকেল এই সাইটে প্রকাশ হবে। প্রতিটা আর্টিকেল সংশ্লিষ্ট পোস্ট/ভিডিওর একই টপিকে: সব রকম কিওয়ার্ড রিসার্চ, কমপক্ষে ২৫০০ শব্দ, সুপার SEO চেকলিস্ট, ছোট wide কার্ড ছবি (1200x630), কমপ্যাক্ট কার্ড ফরম্যাট, internal linking। ভিডিও আর্টিকেলে ইন্ট্রোর পরে YouTubeEmbed। কোড GitHub repo jnaffiliatemkt/growwithovro-তে push করলেই Vercel অটো deploy হয়; প্রকাশের পর লাইভ যাচাই বাধ্যতামূলক।

নোট (2026-12-16): Ovro অফলাইন থাকলেও অটো পোস্ট/ভিডিও/ব্লগ প্রকাশ চলতে থাকবে — GitHub push ও Vercel deploy-এর পারমিশন দেওয়া আছে।

- 2026-12-16: GitHub push permission (Allow always) requested by Ovro for offline automation.

## রিলেভেন্ট সাজেশন / সম্পর্কিত আর্টিকেল (Ovro, 2026-12-17)
প্রতিটা ব্লগ আর্টিকেলের শেষে সাজেশনে সবচেয়ে রিলেভেন্ট ব্লগগুলো আগে যাবে — এলোমেলো/শুধু সর্বশেষ নয়।
ব্যবস্থা: সব আর্টিকেলের মেটাডেটা কেন্দ্রীয় ফাইল `src/data/articles.ts`-এ থাকে (slug, title, description, category, date, image, alt, tags, keywords)। হোমপেজ কার্ড, RSS আর সাজেশন — তিনটাই এই ডেটা থেকে তৈরি হয়।
সাজেশনের স্কোরিং (`getRelatedArticles`): একই ক্যাটাগরি (+১০) > মিলে যাওয়া প্রতিটা ট্যাগ (+৪) > মিলে যাওয়া প্রতিটা কিওয়ার্ড (+৩) > টাইটেল/ডেসক্রিপশন/কিওয়ার্ডের শব্দ মিল (সর্বোচ্চ +৫)। স্কোর সমান হলে নতুন আর্টিকেল আগে। বর্তমান আর্টিকেল বাদ, সর্বোচ্চ ৩টা; রিলেভেন্ট কম থাকলে বাকি জায়গা সর্বশেষ আর্টিকেল দিয়ে পূরণ হয়।
নতুন ব্লগ প্রকাশের সময় বাধ্যতামূলক:
1. `src/data/articles.ts`-এর তালিকার উপরে নতুন এন্ট্রি যোগ করো — সঠিক ক্যাটাগরি, অর্থবহ ট্যাগ আর কিওয়ার্ডসহ (কিওয়ার্ড রিসার্চ থেকে)। ট্যাগ/কিওয়ার্ড যত নির্ভুল, সাজেশন তত রিলেভেন্ট।
2. আর্টিকেল ফাইলের শেষে হাতে কার্ড বসাবে না; শুধু `<RelatedArticles currentSlug="<slug>" />` বসাও (import: `../../components/RelatedArticles.astro`)।
3. হোমপেজে হাতে কার্ড যোগ করার দরকার নেই — ডেটা ফাইলে এন্ট্রি দিলেই কার্ড + RSS অটো আসবে।

## সব ব্লগে সব ব্লগের ব্যাকলিংক (Ovro, 2026-12-17)
প্রতিটা আর্টিকেল থেকে বাকি সব আর্টিকেলে internal link থাকবে — কোনো আর্টিকেল বিচ্ছিন্ন থাকবে না।
ব্যবস্থা: `RelatedArticles` কম্পোনেন্টে দুই অংশ — (১) সম্পর্কিত আর্টিকেল: রিলেভ্যান্স অনুযায়ী সর্বোচ্চ ৩টা কার্ড, (২) "সব আর্টিকেল" তালিকা: বাকি সব আর্টিকেলের লিংক (টাইটেল + ক্যাটাগরি + তারিখ)। দুটো মিলিয়ে প্রতিটা আর্টিকেল বাকি সবগুলোতে লিংক করে।
নতুন ব্লগ এলে `src/data/articles.ts`-এ এন্ট্রি যোগ করলেই পুরনো সব আর্টিকেলে তার ব্যাকলিংক অটো যোগ হয়ে যাবে (deploy-এর পর) — পুরনো ফাইল হাতে এডিট করার দরকার নেই। নতুন আর্টিকেলেও একইভাবে বাকি সবগুলোর লিংক থাকবে।
যাচাই: প্রকাশের পর প্রতিটা আর্টিকেল পেজে বাকি সব আর্টিকেলের slug-এর লিংক আছে কিনা দেখো।
