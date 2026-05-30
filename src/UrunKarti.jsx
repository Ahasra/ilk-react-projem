// Bu bizim tekil ürün kartı şablonumuz.
// Dışarıdan gelen verileri (props) parantez içinde karşılıyoruz.
function UrunKarti({ urun, urunSepetteMi, onSepeteEkle }) {
  return (
    <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', width: '280px', textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
      
      <span style={{ fontSize: '12px', background: '#e2e8f0', padding: '4px 10px', borderRadius: '20px', alignSelf: 'center', marginBottom: '15px', color: '#4a5568' }}>
        {urun.kategori}
      </span>

      <h3 style={{ fontSize: '18px', color: '#1a1a1a', marginBottom: '12px', height: '50px' }}>{urun.baslik}</h3>
      
      <p style={{ fontWeight: 'bold', fontSize: '20px', color: '#111', marginBottom: '20px' }}>{urun.fiyat} TL</p>

      <button 
        onClick={() => onSepeteEkle(urun.id)}
        style={{
          backgroundColor: urunSepetteMi ? '#2ecc71' : '#111',
          color: 'white',
          padding: '12px',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600',
          marginTop: 'auto',
          transition: 'all 0.3s ease'
        }}
      >
        {urunSepetteMi ? 'Sepette ✓' : 'Sepete Ekle'}
      </button>
    </div>
  );
}

export default UrunKarti;