import { useState, useEffect } from 'react';

const HEDIYELER = [
  { text: "1000 TL'ye 100 TL İndirim", color: "#0f172a", code: "AVN-100TL" },
  { text: "Kargo Bedava", color: "#0284c7", code: "AVN-BEDAVA" },
  { text: "Sepette %5 İndirim", color: "#0f172a", code: "AVN-PERCENT5" },
  { text: "Sepette %10 İndirim", color: "#e11d48", code: "AVN-PERCENT10" },
  { text: "150 TL Hediye Çeki", color: "#0f172a", code: "AVN-150CEK" },
  { text: "100 TL Hediye Çeki", color: "#0284c7", code: "AVN-100CEK" },
  { text: "50 TL Hediye Çeki", color: "#0f172a", code: "AVN-50CEK" }
];

function SansliCark() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [kazanan, setKazanan] = useState(null);
  const [kuponSuresi, setKuponSuresi] = useState(900); // 15 dakika (900 saniye) FOMO sayacı
  const [sayacAktif, setSayacAktif] = useState(false);

  // Kupon Geri Sayım Yönetimi
  useEffect(() => {
    let timer;
    if (sayacAktif && kuponSuresi > 0) {
      timer = setInterval(() => setKuponSuresi(p => p - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [sayacAktif, kuponSuresi]);

  const formatKuponZamani = (saniye) => {
    const m = Math.floor(saniye / 60).toString().padStart(2, '0');
    const s = (saniye % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const carkiCevir = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setKazanan(null);
    setSayacAktif(false);
    setKuponSuresi(900);

    // Rastgele bir ödül seç
    const randomIndex = Math.floor(Math.random() * HEDIYELER.length);
    
    // Kusursuz fizik hesabı: Her dilim 51.42 derecedir (360 / 7)
    const segmentAngle = 360 / HEDIYELER.length;
    // Çarkın tam okun ucuna (en üste) gelmesini sağlayacak hedef açı hesabı
    const targetAngle = 360 - (randomIndex * segmentAngle);
    
    // En az 5 tam tur atsın (5 * 360) + hedef açıya gitsin
    const yeniAci = rotation + (360 * 6) + targetAngle - (rotation % 360);

    setRotation(yeniAci);

    setTimeout(() => {
      setIsSpinning(false);
      setKazanan(HEDIYELER[randomIndex]);
      setSayacAktif(true);
    }, 4000); // 4 saniye boyunca nefes kesen dönüş animasyonu
  };

  return (
    <div className="w-full bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 md:p-8 mb-12 shadow-2xl relative overflow-hidden group">
      
      {/* Arka plan siber parıltı süslemesi */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-sky-500/15 transition-all duration-700" />
      
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* SOL TARAF: BAŞLIK VE TEORİK BİLGİ */}
        <div className="flex-1 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
            🎰 AVANGARD CLUB ÖZEL
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Kuantum Şans Çarkı
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-md">
            Her ayın 15'inde Avangard Markt üyelerine özel tanımlanan **Kuantum Çevrim Hakkı** ile sepette dev indirimler, nakit hediye çekleri ve ücretsiz kargo fırsatları anında hesabınızda!
          </p>
          <div className="text-[11px] text-slate-500 font-bold border-l-2 border-slate-700 pl-3">
            📅 Bir sonraki otomatik yenilenme: <span className="text-slate-300">15 Haziran 2026</span>
          </div>
        </div>

        {/* ORTA TARAF: DEV CAFCAFLI ÇARK DÜZENEĞİ */}
        <div className="relative flex items-center justify-center w-[300px] h-[300px]">
          
          {/* Çarkı Gösteren Üst Sabit Ok (İndikatör) */}
          <div className="absolute top-[-12px] z-30 text-rose-500 drop-shadow-[0_0_10px_rgba(225,29,72,0.8)] filter">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
              <path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v16.19l6.22-6.22a.75.75 0 111.06 1.06l-7.5 7.5a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 111.06-1.06l6.22 6.22V3a.75.75 0 01.75-.75z" clipRule="evenodd" />
            </svg>
          </div>

          {/* Dönen Çark Gövdesi */}
          <div 
            style={{ 
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? 'transform 4s cubic-bezier(0.1, 0.8, 0.3, 1)' : 'none'
            }}
            className="w-full h-full rounded-full border-4 border-slate-800 shadow-[0_0_40px_rgba(56,189,248,0.15)] relative overflow-hidden bg-slate-950 flex items-center justify-center"
          >
            {HEDIYELER.map((item, idx) => {
              const degree = 360 / HEDIYELER.length;
              return (
                <div 
                  key={idx}
                  style={{ 
                    transform: `rotate(${idx * degree}deg)`,
                    transformOrigin: '50% 100%',
                    height: '50%',
                    top: '0'
                  }}
                  className="absolute w-[80px] flex flex-col items-center pt-4 text-center"
                >
                  <span 
                    style={{ color: idx % 2 === 0 ? '#38bdf8' : '#f43f5e' }}
                    className="text-[9px] font-black uppercase tracking-tight leading-none select-none max-w-[65px] block transform rotate-0"
                  >
                    {item.text.split(" ").map((w,i)=><span key={i} className="block">{w}</span>)}
                  </span>
                  {/* Sektör Ayrım Çizgisi */}
                  <div className="absolute right-[-10px] top-0 h-full w-[1px] bg-slate-800/60 transform rotate-[25deg] origin-bottom" />
                </div>
              );
            })}
          </div>

          {/* Merkez Tetikleyici Parlak Buton */}
          <button 
            onClick={carkiCevir}
            disabled={isSpinning}
            className={`absolute z-20 w-16 h-16 rounded-full font-black text-[11px] uppercase tracking-widest border transition-all flex items-center justify-center text-center ${
              isSpinning 
                ? 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed animate-pulse' 
                : 'bg-white text-slate-950 border-white hover:bg-sky-400 hover:text-slate-950 shadow-xl shadow-sky-500/20 active:scale-95'
            }`}
          >
            {isSpinning ? '...' : 'ÇEVİR'}
          </button>
        </div>

        {/* SAĞ TARAF: KAZANMA VE FOMO KUPON KARTI PANELLERİ */}
        <div className="flex-1 w-full flex flex-col items-center lg:items-end justify-center min-h-[160px]">
          {isSpinning && (
            <div className="text-center lg:text-right space-y-2">
              <p className="text-xs font-bold text-sky-400 tracking-wider animate-bounce">Kuantum Dalgaları Hesaplanıyor...</p>
              <p className="text-[10px] text-slate-500">Şans algoritması döndürülüyor.</p>
            </div>
          )}

          {!isSpinning && !kazanan && (
            <div className="text-center lg:text-right border border-dashed border-slate-800 rounded-2xl p-6 bg-slate-950/20">
              <p className="text-xs font-bold text-slate-500">Henüz çark çevrilmedi.</p>
              <p className="text-[10px] text-slate-600 mt-1">Butona basarak aylık şansınızı hemen deneyin.</p>
            </div>
          )}

          {kazanan && (
            <div className="w-full max-w-sm bg-gradient-to-br from-slate-950 to-slate-900 border border-sky-500/30 rounded-2xl p-5 shadow-2xl space-y-4 animate-fade-in relative overflow-hidden">
              {/* Sol Sol Üst Köşede Neon Süs */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-500 via-rose-500 to-sky-500" />
              
              <div className="text-center">
                <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">TEBRİKLER KAZANDINIZ</span>
                <h3 className="text-base font-extrabold text-white mt-2 tracking-tight">{kazanan.text}</h3>
              </div>

              {/* Dinamik FOMO Kupon Alanı */}
              <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-xl flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-[8px] text-slate-500 uppercase tracking-widest">Kupon Kodu</span>
                  <span className="text-xs font-mono font-black text-sky-400 tracking-wider select-all">{kazanan.code}</span>
                </div>
                {/* Dakika Sayacı */}
                <div className="flex flex-col items-end">
                  <span className="text-[8px] text-rose-400 uppercase tracking-widest font-bold">Kalan Süre</span>
                  <span className="text-xs font-mono font-black text-rose-500 tracking-widest">
                    {kuponSuresi > 0 ? formatKuponZamani(kuponSuresi) : "SÜRE DOLDU"}
                  </span>
                </div>
              </div>
              <p className="text-[9px] text-slate-500 text-center leading-normal">
                Kupon kodu kopyalanabilir haldedir. Süre bitmeden ödeme ekranında kullanarak ödülünüzü aktif edin!
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default SansliCark;