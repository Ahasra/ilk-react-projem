function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800/60 bg-slate-950/40 backdrop-blur-md pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* 1. Kolon: Marka ve Güvenlik Vizyonu */}
        <div className="space-y-4">
          <h3 className="text-lg font-black tracking-widest text-white">
            AVANGARD MARKT
          </h3>
          <p className="text-xs leading-relaxed text-slate-500">
            Türkiye'nin yeni nesil premium pazar yeri mimarisi. En seçkin giyim, ayakkabı, teknoloji ve yaşam ürünleri tek bir çatı altında.
          </p>
          {/* Güvenlik Rozeti */}
          <div className="flex items-center gap-2 pt-2 text-emerald-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z" />
            </svg>
            <span className="text-[11px] font-bold uppercase tracking-wider">256-Bit SSL Güvenli Altyapı</span>
          </div>
        </div>

        {/* 2. Kolon: Kurumsal Linkler */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest text-slate-200">Kurumsal</h4>
          <ul className="space-y-2 text-xs font-medium">
            <li><a href="#" className="hover:text-sky-400 transition-colors">Hakkımızda</a></li>
            <li><a href="#" className="hover:text-sky-400 transition-colors">Kariyer & Operational Roller</a></li>
            <li><a href="#" className="hover:text-sky-400 transition-colors">Sürdürülebilirlik</a></li>
            <li><a href="#" className="hover:text-sky-400 transition-colors">Yatırımcı İlişkileri</a></li>
          </ul>
        </div>

        {/* 3. Kolon: Müşteri Deneyimi */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest text-slate-200">Müşteri İlişkileri</h4>
          <ul className="space-y-2 text-xs font-medium">
            <li><a href="#" className="hover:text-sky-400 transition-colors">Yardım Merkezi (SSS)</a></li>
            <li><a href="#" className="hover:text-sky-400 transition-colors">Kolay İade & Değişim</a></li>
            <li><a href="#" className="hover:text-sky-400 transition-colors">Kargo ve Teslimat Takibi</a></li>
            <li><a href="#" className="hover:text-sky-400 transition-colors">Kullanım Koşulları & KVKK</a></li>
          </ul>
        </div>

        {/* 4. Kolon: İletişim ve Adres Bilgileri */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest text-slate-200">İletişim Merkez Ofis</h4>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Avangard Dijital Pazar Yeri ve Teknolojileri A.Ş.<br />
            Merkez Ofis: Milas / Muğla
          </p>
          <p className="text-xs font-bold text-slate-300">
            destek@avangardmarkt.com
          </p>
        </div>

      </div>

      {/* Alt Çizgi Ödeme Altyapısı Ögeleri */}
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-slate-600 font-medium">
          © 2026 AVANGARD MARKT. Tüm hakları saklıdır. Designed with Premium Architecture.
        </p>
        
        {/* Güvenli Ödeme Logoları Simülasyonu */}
        <div className="flex items-center gap-3 opacity-40 hover:opacity-70 transition-opacity duration-300">
          <span className="text-[10px] font-black tracking-widest border border-slate-800 px-2 py-1 rounded bg-slate-900 text-slate-400">VISA</span>
          <span className="text-[10px] font-black tracking-widest border border-slate-800 px-2 py-1 rounded bg-slate-900 text-slate-400">MASTERCARD</span>
          <span className="text-[10px] font-black tracking-widest border border-slate-800 px-2 py-1 rounded bg-slate-900 text-slate-400">TROY</span>
          <span className="text-[10px] font-black tracking-widest border border-slate-800 px-2 py-1 rounded bg-slate-900 text-slate-400">AMEX</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;