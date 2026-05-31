function UrunKarti({ urun, urunSepetteMi, onSepeteEkle, urunFavorideMi, onFavoriToggle }) {
  return (
    <div className="group relative bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-4 w-72 flex flex-col justify-between hover:border-sky-500/40 hover:shadow-2xl hover:shadow-sky-500/5 hover:-translate-y-1 transition-all duration-300">
      
      {/* Ürün Görsel Alanı */}
      <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 bg-slate-950">
        <img 
          src={urun.gorsel} 
          alt={urun.baslik} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Sol Üst: Kategori Etiketi */}
        <div className="absolute top-2 left-2">
          <span className="text-[10px] font-black tracking-wider uppercase bg-slate-950/80 backdrop-blur-sm text-sky-400 border border-sky-500/20 px-2.5 py-1 rounded-md">
            {urun.kategori}
          </span>
        </div>

        {/* ❤️ Sağ Üst: Premium Favori (Kalp) Butonu */}
        <button 
          onClick={() => onFavoriToggle(urun.id)}
          className="absolute top-2 right-2 z-20 bg-slate-950/60 backdrop-blur-md border border-slate-800/60 p-2 rounded-xl transition-all duration-300 group/heart hover:scale-110 active:scale-90"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            className={`w-4 h-4 transition-colors duration-300 ${
              urunFavorideMi 
                ? 'fill-rose-500 stroke-rose-500 scale-110' 
                : 'fill-transparent stroke-slate-400 group-hover/heart:stroke-rose-400'
            }`}
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>

      {/* Başlık */}
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-200 group-hover:text-sky-400 line-clamp-2 h-10 transition-colors duration-200">
          {urun.baslik}
        </h3>
      </div>
      
      {/* Alt Bölüm: Fiyat ve Buton */}
      <div className="mt-auto pt-3 border-t border-slate-800/60 flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-500 uppercase tracking-widest">Fiyat</span>
          <span className="text-base font-extrabold text-white tracking-tight">
            {urun.fiyat.toLocaleString('tr-TR')} <span className="text-xs font-medium text-slate-400">TL</span>
          </span>
        </div>

        <button 
          onClick={() => onSepeteEkle(urun.id)}
          className={`px-3 py-2 rounded-xl font-bold text-[11px] tracking-wide uppercase transition-all duration-300 ${
            urunSepetteMi 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-default' 
              : 'bg-white text-slate-950 hover:bg-sky-400 hover:text-slate-950 active:scale-95'
          }`}
        >
          {urunSepetteMi ? 'Sepette ✓' : 'Ekle'}
        </button>
      </div>
    </div>
  );
}

export default UrunKarti;