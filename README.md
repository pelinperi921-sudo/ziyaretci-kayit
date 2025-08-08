# Ziyaretçi Kayıt Sistemi

Mobil cihazlarda çevrimdışı çalışabilen gerçek zamanlı ziyaretçi kayıt uygulaması.

## Özellikler

- ✅ Çevrimdışı çalışma desteği (LocalStorage)
- ✅ Gerçek zamanlı istatistikler
- ✅ Otomatik büyük harf formatlaması
- ✅ Akıllı plaka formatlaması (34ABC123 → 34 AB 123)
- ✅ Mobil uyumlu tasarım
- ✅ Otomatik giriş/çıkış saati kaydı

## Vercel'e Deployment

### 1. GitHub'a Yükle
```bash
git init
git add .
git commit -m "Ziyaretçi kayıt sistemi"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### 2. Vercel'e Bağla
1. [vercel.com](https://vercel.com) adresine git
2. GitHub ile giriş yap
3. "New Project" → Repo seç
4. Deploy et

### 3. Environment Variables (İsteğe Bağlı)
Vercel dashboard'unda Settings > Environment Variables:
```
NODE_ENV = production
```

## Manuel Kurulum

```bash
npm install
npm run build
npm start
```

## Teknolojiler

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js
- **UI**: shadcn/ui, Radix UI
- **Storage**: In-memory + LocalStorage (offline)
- **Build**: Vite, ESBuild