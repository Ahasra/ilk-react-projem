import { useState, useEffect } from 'react';
import UrunKarti from './UrunKarti';

function App() {
  // Ürünler başta boş bir dizi olarak başlıyor, internetten gelince dolacak
  const [urunler, setUrunler] = useState([]);
  const [sepet, setSepet] = useState([]);
  // Veri yüklenirken ekranda "Yükleniyor..." yazması için bir durum tutuyoruz
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    // Sayfa ilk açıldığında bu blok otomatik çalışır
    // Canlı test API'sinden ilk 3 ürünü istiyoruz
    fetch('https://fakestoreapi.com/products?limit=3')
      .then((res) => res.json()) // Gelen ham veriyi JSON formatına çeviriyoruz
      .then((data) => {
        // Gelen verileri bizim UrunKarti bileşenine uygun isimlere dönüştürüyoruz
        const modellenenUrunler = data.map((item) => ({
          id: item.id,
          baslik: item.title,
          fiyat: Math.round(item.price * 33), // Dolar fiyatını TL'ye çevirelim :)
          kategori: item.category
        }));

        setUrunler(modellenenUrunler); // Ürünleri hafızaya al
        setYukleniyor(false); // Yüklenme bitti, ekranı aç
      })
      .catch((err) => console.error("Veri çekilirken hata oluştu:", err));
  }, []); // [] işareti: Bu işlem SAYFA İLK AÇILDIĞINDA sadece 1 kere çalışsın demek

  const sepeteEkle = (urunId) => {
    if (!sepet.includes(urunId)) {
      setSepet([...sepet, urunId]);
    }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f4f7f6', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      <h1 style={{ textAlign: 'center', color: '#111', marginBottom: '40px' }}>Canlı API Mağazası</h1>
      
      {/* Eğer veri henüz internetten gelmediyse yükleniyor yazısı göster */}
      {yukleniyor ? (
        <h2 style={{ textAlign: 'center', color: '#666' }}>Ürünler yükleniyor, lütfen bekleyin...</h2>
      ) : (
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {urunler.map((urun) => (
            <UrunKarti 
              key={urun.id} 
              urun={urun} 
              urunSepetteMi={sepet.includes(urun.id)} 
              onSepeteEkle={sepeteEkle} 
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default App;