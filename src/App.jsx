import { useState, useEffect } from 'react';
import UrunKarti from './UrunKarti';
import SansliCark from './SansliCark';
import Footer from './Footer';

const PREMIUM_VERITABANI = [
  { id: 101, baslik: "Kaşmir Karışımlı Slim-Fit İtalyan Blazer Ceket", fiyat: 4250, kategori: "Giyim Erkek", gorsel: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80" },
  { id: 102, baslik: "İpek Saten Askılı Kruvaze Gece Elbisesi", fiyat: 5800, kategori: "Giyim Kadın", gorsel: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80" },
  { id: 103, baslik: "Organik Pamuklu Çocuk Örgü Kapüşonlu Hırka", fiyat: 850, kategori: "Giyim Çocuk", gorsel: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80" },
  { id: 104, baslik: "Hakiki Deri Goodyear-Welted Oxford Klasik Ayakkabı", fiyat: 6200, kategori: "Ayakkabı Erkek", gorsel: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80" },
  { id: 105, baslik: "Süet Blok Topuklu Elegant Nude Stiletto", fiyat: 4900, kategori: "Ayakkabı Kadın", gorsel: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80" },
  { id: 106, baslik: "Işıklı Tabanlı Cırtcırtlı Çocuk Koşu Ayakkbısı", fiyat: 1290, kategori: "Ayakkabı Çocuk", gorsel: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80" },
  { id: 107, baslik: "Dolby Atmos Destekli Kablosuz Soundbar Ses Sistemi", fiyat: 14500, kategori: "Ev Elektroniği", gorsel: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80" },
  { id: 108, baslik: "M3 Pro İşlemcili 16GB Ultra-Sleek Alüminyum Laptop", fiyat: 68900, kategori: "Bilgisayar", gorsel: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80" },
  { id: 109, baslik: "120Hz Sıvı Retina Ekranlı Profesyonel Çizim Tableti", fiyat: 24500, kategori: "Tablet", gorsel: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80" },
  { id: 110, baslik: "Titanyum Kasa 5X Optik Zoom Akıllı Telefon", fiyat: 74000, kategori: "Akıllı Telefon", gorsel: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" },
  { id: 111, baslik: "Eğitici Ahşap Mekanik Robotik Kodlama Kiti", fiyat: 1750, kategori: "Oyuncak", gorsel: "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?auto=format&fit=crop&w=600&q=80" },
  { id: 112, baslik: "Skandinav Tarzı El Yapımı Seramik Abajur & Yaşam Seti", fiyat: 1950, kategori: "Ev & Yaşam", gorsel: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80" }
];

const SLAYTLAR = [
  { id: 1, baslik: "MEGA MEGA PAZARYERİ AÇILDI", detay: "Modadan elektroniğe, ayakkabıdan oyuncağa aradığınız her şey tek tıkla kapınızda.", gorsel: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80", etiket: "Büyük Lansman" },
  { id: 2, baslik: "TEKNOLOJİDE DEV DEVRİM", detay: "M3 işlemcili bilgisayarlar ve titanyum kasa telefonlarda vade farksız taksit imkanı.", gorsel: "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?auto=format&fit=crop&w=1600&q=80", etiket: "Gelecek Burada" }
];

function App() {
  const [sepet, setSepet] = useState([]);
  const [sepetAcikMi, setSepetAcikMi] = useState(false);
  const [aktifSlayt, setAktifSlayt] = useState(0);
  const [bildirim, setBildirim] = useState(null);
  const [kalanSaniye, setKalanSaniye] = useState(9912);
  const [aramaMetni, setAramaMetni] = useState('');
  const [seciliKategori, setSeciliKategori] = useState('Hepsi');
  const [favoriler, setFavoriler] = useState([]);

  // Otomatik Slayt Akış Yönetimi
  useEffect(() => {
    const zamanlayici = setInterval(() => {
      sonrakiSlayt();
    }, 6000);
    return () => clearInterval(zamanlayici);
  }, [aktifSlayt]);

  // Geri Sayım Yönetimi
  useEffect(() => {
    if (kalanSaniye <= 0) return;
    const sayac = setInterval(() => setKalanSaniye(p => p - 1), 1000);
    return () => clearInterval(sayac);
  }, [kalanSaniye]);

  // 🛠️ YENİ EKLENEN MANUEL SLIDER KONTROL FONKSİYONLARI
  const sonrakiSlayt = () => {
    setAktifSlayt((onceki) => (onceki === SLAYTLAR.length - 1 ? 0 : onceki + 1));
  };

  const oncekiSlayt = () => {
    setAktifSlayt((onceki) => (onceki === 0 ? SLAYTLAR.length - 1 : onceki - 1));
  };

  const formatZaman = (ts) => {
    const h = Math.floor(ts / 3600).toString().padStart(2, '0');
    const m = Math.floor((ts % 3600) / 60).toString().padStart(2, '0');
    const s = (ts % 60).toString().padStart(2, '0');
    return `${h}s : ${m}d : ${s}s`;
  };

  const bildirimGoster = (mesaj, tip = 'success') => {
    setBildirim({ mesaj, tip });
    setTimeout(() => setBildirim(null), 3000);
  };

  const sepeteEkle = (urunId) => {
    if (!sepet.includes(urunId)) {
      setSepet([...sepet, urunId]);
      const urun = PREMIUM_VERITABANI.find(u => u.id === urunId);
      bildirimGoster(`✨ ${urun.baslik.substring(0, 20)}... sepete eklendi!`, 'success');
    }
  };

  const sepettenCikar = (urunId) => {
    const urun = PREMIUM_VERITABANI.find(u => u.id === urunId);
    setSepet(sepet.filter(id => id !== urunId));
    bildirimGoster(`❌ ${urun.baslik.substring(0, 20)}... sepetten çıkarıldı.`, 'error');
  };

  const favoriToggle = (urunId) => {
    const urun = PREMIUM_VERITABANI.find(u => u.id === urunId);
    if (favoriler.includes(urunId)) {
      setFavoriler(favoriler.filter(id => id !== urunId));
      bildirimGoster(`🤍 ${urun.baslik.substring(0, 20)}... favorilerden kaldırıldı.`, 'error');
    } else {
      setFavoriler([...favoriler, urunId]);
      bildirimGoster(`💖 ${urun.baslik.substring(0, 20)}... favorilere eklendi!`, 'success');
    }
  };

  const girisYapTetikle = () => {
    bildirimGoster("🔒 Giriş kapısı simüle edildi! Güvenli bağlantı paneli hazır.", "success");
  };

  const filtrelenmisUrunler = PREMIUM_VERITABANI.filter((urun) => {
    const katUyum = seciliKategori === 'Hepsi' || urun.kategori === seciliKategori;
    const aramaUyum = urun.baslik.toLowerCase().includes(aramaMetni.toLowerCase());
    return katUyum && aramaUyum;
  });

  const kategoriler = [
    'Hepsi', 'Giyim Erkek', 'Giyim Kadın', 'Giyim Çocuk', 
    'Ayakkabı Erkek', 'Ayakkabı Kadın', 'Ayakkabı Çocuk', 
    'Ev Elektroniği', 'Bilgisayar', 'Tablet', 'Akıllı Telefon', 
    'Oyuncak', 'Ev & Yaşam'
  ];

  const sepetTekiUrunler = PREMIUM_VERITABANI.filter(u => sepet.includes(u.id));
  const toplamFiyat = sepetTekiUrunler.reduce((t, u) => t + u.fiyat, 0);

  return (
    <div className="min-h-screen p-4 md:p-12 max-w-7xl mx-auto relative overflow-x-hidden">
      
      {/* TOAST BİLDİRİM ORKESTRASI */}
      <div className={`fixed top-6 right-6 z-50 transform transition-all duration-500 max-w-sm ${bildirim ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-4 opacity-0 scale-95 pointer-events-none'}`}>
        {bildirim && (
          <div className={`backdrop-blur-md px-5 py-4 rounded-2xl shadow-2xl border flex items-center ${bildirim.tip === 'success' ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/90 border-rose-500/30 text-rose-300'}`}>
            <span className="text-xs font-bold tracking-wide">{bildirim.mesaj}</span>
          </div>
        )}
      </div>

      {/* PREMIUM NAVBAR */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-slate-800/40 pb-6 gap-4">
        <h1 className="text-2xl font-black tracking-widest bg-gradient-to-r from-white via-slate-200 to-sky-400 bg-clip-text text-transparent">
          AVANGARD MARKT
        </h1>
        
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button 
            onClick={girisYapTetikle}
            className="flex items-center gap-2 bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 hover:text-white px-4 py-2.5 rounded-xl text-xs font-extrabold text-slate-400 tracking-wide transition-all active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
            <span>Giriş Yap</span>
          </button>

          <button 
            className="relative bg-slate-900 border border-slate-800 hover:border-rose-500/30 px-4 py-2.5 rounded-xl text-xs font-extrabold text-slate-300 flex items-center gap-2 transition-all active:scale-95 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-slate-400 group-hover:text-rose-400 transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <span>Favorilerim</span>
            <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-black px-2 py-0.5 rounded-md transition-colors min-w-[20px] text-center">
              {favoriler.length}
            </span>
          </button>

          <button 
            onClick={() => setSepetAcikMi(true)} 
            className="bg-slate-900 border border-slate-800 hover:border-sky-500/50 px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all active:scale-95"
          >
            <span>Sepetim</span>
            <span className="bg-sky-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-md min-w-[20px] text-center">{sepet.length}</span>
          </button>
        </div>
      </div>

      {/* 👑 RE-CONSTRUCTED HERO SLIDER (Geri Gelen Ok Butonları ile Birlikte) */}
      <div className="relative group w-full h-[280px] md:h-[400px] rounded-3xl overflow-hidden border border-slate-800/60 mb-6 shadow-2xl">
        {SLAYTLAR.map((slayt, idx) => (
          <div key={slayt.id} className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${idx === aktifSlayt ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
            <img src={slayt.gorsel} alt={slayt.baslik} className="w-full h-full object-cover brightness-[0.3]" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest bg-sky-500 text-slate-950 px-2.5 py-1 rounded-md w-fit">{slayt.etiket}</span>
              <h2 className="text-xl md:text-4xl font-black text-white max-w-xl leading-tight">{slayt.baslik}</h2>
              <p className="text-xs md:text-sm text-slate-400 max-w-md line-clamp-2">{slayt.detay}</p>
            </div>
          </div>
        ))}

        {/* ⬅️ SOL OK BUTONU (Z-30 ile En Üst Katmanda ve Hover Durumunda Görünür) */}
        <button 
          onClick={oncekiSlayt}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-slate-950/60 backdrop-blur-md border border-slate-800/60 p-2.5 rounded-xl text-slate-400 hover:text-white hover:border-sky-500/40 transition-all opacity-0 group-hover:opacity-100 active:scale-90"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* ➡️ SAĞ OK BUTONU (Z-30 ile En Üst Katmanda ve Hover Durumunda Görünür) */}
        <button 
          onClick={sonrakiSlayt}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-slate-950/60 backdrop-blur-md border border-slate-800/60 p-2.5 rounded-xl text-slate-400 hover:text-white hover:border-sky-500/40 transition-all opacity-0 group-hover:opacity-100 active:scale-90"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* FOMO COUNTER BAR */}
      <div className="w-full bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <p className="text-xs font-bold text-slate-300 tracking-wide text-center sm:text-left">
          🔥 Büyük Sezon Alışveriş Festivali Fırsat Kataloğu Kapanıyor!
        </p>
        <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800/60 font-mono text-sm font-black text-sky-400 tracking-widest">
          {formatZaman(kalanSaniye)}
        </div>
      </div>

      {/* 🎰 ŞANSLI ÇARK ALANI */}
      <SansliCark />

      {/* SEARCH & KATEGORİ REYON BARU */}
      <div className="space-y-4 mb-12">
        <input 
          type="text"
          placeholder="Milyonlarca ürün arasında ara (Örn: Laptop, Ceket, Telefon...)"
          value={aramaMetni}
          onChange={(e) => setAramaMetni(e.target.value)}
          className="w-full bg-slate-950 text-slate-200 placeholder-slate-600 border border-slate-800 focus:border-sky-500/50 rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
        />
        
        <div className="flex gap-2 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-slate-800 scroll-smooth focus:outline-none">
          {kategoriler.map((kat) => (
            <button
              key={kat}
              onClick={() => setSeciliKategori(kat)}
              className={`px-4 py-2.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                seciliKategori === kat 
                  ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20' 
                  : 'bg-slate-900 text-slate-400 border border-slate-800/60 hover:text-white'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {/* ÜRÜN REYONU BAŞLIĞI */}
      <div className="text-center mb-8">
        <h2 className="text-xl font-extrabold text-white tracking-tight">
          {seciliKategori === 'Hepsi' ? 'Her Kategoriden Öne Çıkan Yıldız Ürünler' : `${seciliKategori} Mağazası`}
        </h2>
        <div className="w-12 h-0.5 bg-sky-500 mx-auto mt-2.5 rounded-full"></div>
      </div>
      
      {filtrelenmisUrunler.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/10 border border-dashed border-slate-800 rounded-2xl">
          <p className="text-slate-500 text-xs">Aradığınız reyon veya ürün şu an yayında değil.</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center items-stretch">
          {filtrelenmisUrunler.map((urun) => (
            <UrunKarti 
              key={urun.id} 
              urun={urun} 
              urunSepetteMi={sepet.includes(urun.id)} 
              onSepeteEkle={sepeteEkle} 
              urunFavorideMi={favoriler.includes(urun.id)}
              onFavoriToggle={favoriToggle}
            />
          ))}
        </div>
      )}

      {/* SEPET PANELİ */}
      <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity ${sepetAcikMi ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setSepetAcikMi(false)} />
      <div className={`fixed right-0 top-0 h-full w-full sm:w-96 bg-slate-950 border-l border-slate-800 p-6 z-50 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ${sepetAcikMi ? 'translate-x-0' : 'translate-x-full'}`}>
        <div>
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
            <h2 className="text-base font-black text-white uppercase tracking-wider">Alışveriş Sepeti</h2>
            <button onClick={() => setSepetAcikMi(false)} className="text-slate-500 hover:text-white text-xs font-bold">KAPAT ✕</button>
          </div>
          {sepetTekiUrunler.length === 0 ? (
            <p className="text-slate-600 text-xs text-center py-12">Sepetinizde ürün bulunmuyor.</p>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[65vh] pr-1">
              {sepetTekiUrunler.map((urun) => (
                <div key={urun.id} className="flex justify-between items-center bg-slate-900/40 border border-slate-800/80 p-3 rounded-xl">
                  <div className="flex flex-col max-w-[170px]">
                    <span className="text-xs font-bold text-slate-200 line-clamp-1">{urun.baslik}</span>
                    <span className="text-xs text-sky-400 font-extrabold mt-1">{urun.fiyat.toLocaleString('tr-TR')} TL</span>
                  </div>
                  <button onClick={() => sepettenCikar(urun.id)} className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-1 rounded-lg border border-rose-500/20">Kaldır</button>
                </div>
              ))}
            </div>
          )}
        </div>
        {sepetTekiUrunler.length > 0 && (
          <div className="border-t border-slate-800 pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Toplam</span>
              <span className="text-lg font-black text-white">{toplamFiyat.toLocaleString('tr-TR')} TL</span>
            </div>
            <button className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-black py-3 rounded-xl text-xs tracking-widest uppercase transition-all shadow-lg shadow-sky-500/10">
              Siparişi Tamamla
            </button>
          </div>
        )}
      </div>

      {/* PREMIUM FOOTER */}
      <Footer />

    </div>
  );
}

export default App;