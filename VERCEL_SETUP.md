# Vercel पर मल्टी-डिवाइस (Phone ↔ Laptop) लाइव सिंक सेटअप

अब यह प्रोजेक्ट पूरी तरह **Vercel** के लिए तैयार है — **Supabase की कोई जरूरत नहीं!**  
बैकएंड API: [`api/sync.js`](api/sync.js) (Conflict-free merge: `records + transactions + deletedIds`)।

## चरण 1: Vercel पर प्रोजेक्ट Deploy करें
1. [https://vercel.com](https://vercel.com) खोलें और **Add New → Project** चुनें।
2. GitHub से **`anuragvrm2173/RAMSHOP`** चुनकर **Deploy** दबाएं।

## चरण 2: मुफ्त स्टोरेज (Upstash Redis / Vercel KV) जोड़ें
1. अपने Vercel प्रोजेक्ट के **Storage** टैब में जाएं।
2. **Create Database → Upstash Redis (Free)** चुनें और इस प्रोजेक्ट से **Connect** करें।
   - Vercel अपने आप `KV_REST_API_URL` / `KV_REST_API_TOKEN` (या `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) जोड़ देगा।
3. **Deployments** में जाकर **Redeploy** दबाएं (ताकि नए env vars लागू हों)।

## चरण 3: Phone और Laptop दोनों पर बस "दुकान कोड" डालें
1. अपना लाइव Vercel लिंक (`https://your-app.vercel.app`) फोन और लैपटॉप दोनों में खोलें।
2. **`सेटिंग` → `फोन ↔ लैपटॉप ऑनलाइन सिंक (Vercel)`** में दोनों डिवाइस पर **एक ही दुकान कोड** (जैसे: `ramshop-8472`) डालकर **`ऑनलाइन जोड़ें व सिंक करें`** दबाएं।
3. अब फोन पर जो भी ग्राहक, बकाया, जमा या रसीद सेव होगी, वह **लैपटॉप पर अपने आप दिखेगी**!
   - *(वैकल्पिक)* अतिरिक्त सुरक्षा के लिए Vercel → **Settings → Environment Variables** में `SYNC_SECRET` जोड़ सकते हैं।
