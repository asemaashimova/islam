import React, { useState } from 'react';

// Аллахтын 99 ысымынын маалымат базасы
const allahNames = [
  { id: 1, arabic: "الرَّحْمَنُ", kg: "Ар-Рахман", meaning: "Өтө ырайымдуу", desc: "Бул дүйнөдө бардык макулуктарды ырыскыландыруучу жана мээрим төгүүчү." },
  { id: 2, arabic: "الرَّحِيمُ", kg: "Ар-Рахим", meaning: "Өзгөчө мээримдүү", desc: "Акыретте момундарга гана мээрим төгүүчү." },
  { id: 3, arabic: "الْمَلِكُ", kg: "Аль-Малик", meaning: "Падыша", desc: "Чыныгы падыша, бардык ааламдын ээси жана башкаруучусу." },
  { id: 4, arabic: "الْقُدُّوسُ", kg: "Аль-Куддус", meaning: "Ыйык", desc: "Кемчиликтерден таза, эң ыйык." },
  { id: 5, arabic: "السَّلَامُ", kg: "Ас-Салям", meaning: "Тынчтык берүүчү", desc: "Өзү аман-эсен жана макулуктарына тынчтык, амандык берүүчү." },
  // ... Калган ысымдарды ушул жерге улап кошсоңуз болот
];

const NamesPage = () => {
  const [selectedName, setSelectedName] = useState(null);

  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)', 
      minHeight: '100vh', 
      padding: '40px 20px',
      fontFamily: "'Segoe UI', Roboto, sans-serif"
    }}>
      {/* Башкы жазуу */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ color: '#ffd700', fontSize: '36px', marginBottom: '10px' }}>Аллахтын 99 Көркөм Ысымы</h1>
        <p style={{ color: '#94a3b8', fontSize: '18px' }}>Ар бир ысымдын маанисин билүү үчүн үстүнө басыңыз</p>
      </div>

      {/* Ысымдардын тизмеси (Grid) */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
        gap: '25px', 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        {allahNames.map((item) => (
          <div 
            key={item.id}
            onClick={() => setSelectedName(item)}
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 215, 0, 0.2)',
              borderRadius: '20px',
              padding: '30px 15px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.border = '1px solid #ffd700';
              e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.border = '1px solid rgba(255, 215, 0, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '32px', color: 'white', marginBottom: '10px', fontWeight: 'bold' }}>
              {item.arabic}
            </div>
            <div style={{ color: '#ffd700', fontSize: '18px', fontWeight: '500' }}>
              {item.kg}
            </div>
          </div>
        ))}
      </div>

      {/* МААЛЫМАТ ТЕРЕЗЕСИ (Modal) */}
      {selectedName && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', 
          zIndex: 9999, backdropFilter: 'blur(5px)'
        }}>
          <div style={{ 
            background: '#1e293b', padding: '40px', borderRadius: '30px', 
            maxWidth: '500px', width: '90%', textAlign: 'center', border: '2px solid #ffd700',
            boxShadow: '0 0 30px rgba(255,215,0,0.2)'
          }}>
            <h1 style={{ fontSize: '70px', color: '#ffd700', margin: '0 0 20px 0' }}>{selectedName.arabic}</h1>
            <h2 style={{ color: 'white', fontSize: '28px', marginBottom: '5px' }}>{selectedName.kg}</h2>
            <p style={{ color: '#ffd700', fontSize: '20px', marginBottom: '20px', opacity: 0.9 }}>
               {selectedName.meaning}
            </p>
            <div style={{ height: '1px', background: 'rgba(255,215,0,0.2)', marginBottom: '20px' }}></div>
            <p style={{ color: '#cbd5e1', lineHeight: '1.8', fontSize: '18px' }}>
              {selectedName.desc}
            </p>
            
            <button 
              onClick={() => setSelectedName(null)}
              style={{
                marginTop: '30px', padding: '12px 50px', borderRadius: '30px',
                background: 'linear-gradient(90deg, #ffd700 0%, #daa520 100%)',
                border: 'none', color: '#0f172a', fontWeight: 'bold', fontSize: '16px', 
                cursor: 'pointer', boxShadow: '0 5px 15px rgba(218,165,32,0.4)'
              }}
            >
              ЖАБУУ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NamesPage;