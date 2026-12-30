# फोन और लैपटॉप पर लाइव सिंक सेटअप (Supabase — मुफ्त)

अब `cloud-sync.js` **conflict-free multi-device merge** (`records + transactions + deleted_ids`) सपोर्ट करता है।  
एक बार नीचे दिए 2 मिनट के स्टेप्स पूरा करने के बाद **फोन पर सेव किया हुआ डेटा लैपटॉप पर अपने आप दिखेगा** (और लैपटॉप वाला फोन पर!)।

## चरण 1: मुफ्त Supabase प्रोजेक्ट बनाएं
1. [https://supabase.com](https://supabase.com) खोलें और नया प्रोजेक्ट बनाएं।
2. बाईं तरफ **SQL Editor** में जाएं और यह SQL पेस्ट करके **Run** दबाएं:

```sql
create table if not exists public.bakaya_sync_store (
  shop_code text primary key,
  pin_hash text,
  shop_profile jsonb not null default '{}'::jsonb,
  records jsonb not null default '[]'::jsonb,
  deleted_ids jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- यदि आपकी पुरानी टेबल पहले से बनी हुई है, तो यह लाइन भी चला दें:
alter table public.bakaya_sync_store
  add column if not exists deleted_ids jsonb not null default '{}'::jsonb;

alter table public.bakaya_sync_store enable row level security;

-- प्रारंभिक सरल सिंक नीति (अतिरिक्त सुरक्षा के लिए बाद में Supabase Auth जोड़ें)
drop policy if exists "Allow shop sync via anon key" on public.bakaya_sync_store;
create policy "Allow shop sync via anon key"
  on public.bakaya_sync_store
  for all
  using (true)
  with check (true);
```

## चरण 2: फोन और लैपटॉप दोनों में जोड़ें
1. Supabase में **Project Settings → API** खोलकर कॉपी करें:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **Publishable / Anon Key**
2. वेबसाइट के **सेटिंग** टैब → **ऑनलाइन डेटा सिंक (Phone ↔ Laptop)** में वही:
   - प्रोजेक्ट URL
   - Anon Key
   - दुकान कोड (जैसे: `ganesh-jewellers-01`)
   डालकर **ऑनलाइन जोड़ें और सिंक करें** दबाएं।
3. उसी सेक्शन में **दूसरे डिवाइस का सिंक कोड कॉपी करें** बटन दबाकर लैपटॉप पर पेस्ट करके जोड़ सकते हैं!

> **सुरक्षा सूचना:** `shop_code` को छोटा/आसान न रखें — इसे थोड़े कठिन कोड (जैसे `ramshop-8472-jpr`) की तरह रखें और ऐप पर **4–6 अंकों का PIN** भी चालू रखें।
