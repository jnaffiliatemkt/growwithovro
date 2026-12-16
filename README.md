# Grow with Ovro Website
বাংলা ব্লগ — ফ্রিতে অনলাইনে ইনকাম টিপস, প্রবলেম সলিউশন, টেক টিপস। Astro static, Vercel deploy.

## নতুন ভিডিও থেকে অটো ব্লগ
1. `src/pages/blog/<keyword-slug>.astro` ফাইল বানাও (আগের আর্টিকেল কপি করে টাইটেল/ডেসক্রিপশন/বডি/YouTube লিংক বদলাও, schema date আপডেট)।
2. `src/pages/index.astro`-তে নতুন কার্ড যোগ করো, internal link দাও।
3. GitHub-এ push করলেই Vercel অটো ডিপ্লয় করবে। Sitemap অটো তৈরি হয়।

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
অন্যান্য ব্লগের মতো কমপ্যাক্ট কার্ড গ্রিড: মোবাইলে ১ কলাম, ট্যাবলেটে ২, ডেস্কটপে ৩ কলাম। কার্ডে উপরে ছোট আয়ত ছবি (নির্দিষ্ট ছোট উচ্চতা 160px, object-fit:cover — লম্বা/বড় ছবি নয়), তার নিচে ছোট করে ক্যাটাগরি + তারিখ, তারপর টাইটেল (সর্বোচ্চ ২ লাইন), তার নিচে মেটা ডেসক্রিপশন/ছোট সারাংশ (সর্বোচ্চ ৩ লাইন)। নতুন আর্টিকেলের কার্ড এই একই ফরম্যাটে যোগ হবে।

## প্রতিদিন পোস্ট = ব্লগ (Ovro, 2026-12-16)
প্রতিদিন যতটা পোস্ট প্রকাশ হবে — ইমেজ পোস্ট হোক বা ভিডিও — ততটা ব্লগ আর্টিকেল এই সাইটে প্রকাশ হবে। প্রতিটা আর্টিকেল সংশ্লিষ্ট পোস্ট/ভিডিওর একই টপিকে: সব রকম কিওয়ার্ড রিসার্চ, কমপক্ষে ২৫০০ শব্দ, সুপার SEO চেকলিস্ট, ছোট wide কার্ড ছবি (1200x630), কমপ্যাক্ট কার্ড ফরম্যাট, internal linking। ভিডিও আর্টিকেলে ইন্ট্রোর পরে YouTubeEmbed। কোড GitHub repo jnaffiliatemkt/growwithovro-তে push করলেই Vercel অটো deploy হয়; প্রকাশের পর লাইভ যাচাই বাধ্যতামূলক।

নোট (2026-12-16): Ovro অফলাইন থাকলেও অটো পোস্ট/ভিডিও/ব্লগ প্রকাশ চলতে থাকবে — GitHub push ও Vercel deploy-এর পারমিশন দেওয়া আছে।

- 2026-12-16: GitHub push permission (Allow always) requested by Ovro for offline automation.
