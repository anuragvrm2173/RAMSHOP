# ऑनलाइन क्लाउड सिंक सेटअप (Supabase)

यह वेबसाइट पहले से **ऑफ़लाइन (PWA)** और **ऑनलाइन क्लाउड सिंक (`cloud-sync.js`)** के लिए तैयार है।  
जब तक आप अपने Supabase प्रोजेक्ट की जानकारी नहीं डालते, तब तक सारा डेटा **केवल आपके डिवाइस (`localStorage`)** में सुरक्षित रहता है।

## चरण 1: मुफ्त Supabase प्रोजेक्ट बनाएं
1. [https://supabase.com](https://supabase.com) पर जाएं और नया प्रोजेक्ट बनाएं।
2. **SQL Editor** खोलें और नीचे दी गई SQL क्वेरी चलाएं:

```sql
create table if not exists public.bakaya_sync_store (
  shop_code text primary key,
  pin_hash text,
  shop_profile jsonb not null default '{}'::jsonb,
  records jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- सुरक्षा के लिए प्रोडक्शन में RLS (Row Level Security) या Edge Function जोड़ना अनुशंसित है।
alter table public.bakaya_sync_store enable row level security;

-- अस्थायी प्रारंभिक परीक्षण नीति (उपयोग से पहले अपनी Auth / Edge Function नीति से बदलें)
create policy "Allow shop sync via anon key"
  on public.bakaya_sync_store
  for all
  using (true)
  with check (true);
```

> **सुरक्षा सूचना:** 4–6 अंकों का PIN केवल सामान्य ऐप लॉक के लिए सुविधाजनक है। सार्वजनिक वेबसाइट पर ग्राहकों के संवेदनशील बकाया डेटा को पूरी तरह सुरक्षित रखने के लिए आगे चलकर Supabase Auth या Edge Function द्वारा सर्वर-साइड सत्यापन जोड़ना सबसे सुरक्षित रहता है।

## चरण 2: वेबसाइट में कनेक्ट करें
1. Supabase के **Project Settings → API** से कॉपी करें:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **Publishable / Anon Key**
2. वेबसाइट के **दुकान / सिंक** टैब में जाएं।
3. **ऑनलाइन क्लाउड सिंक (Supabase)** बॉक्स में:
   - प्रोजेक्ट URL पेस्ट करें
   - Anon Key पेस्ट करें
   - एक छोटा **दुकान कोड / सिंक आईडी** लिखें (जैसे: `ganesh-jewellers-01`)
4. **ऑनलाइन जोड़ें और सिंक करें** दबाएं।

अब दूसरे फोन पर भी यही URL, Anon Key और दुकान कोड डालकर **ऑनलाइन से डेटा लाएं** दबाने से पूरा ग्राहक इतिहास और दुकान विवरण सिंक हो जाएगा।
