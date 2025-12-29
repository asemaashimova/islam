import React, { useState, useEffect, useCallback } from 'react';
// import './TasbihCounter.css'; // CSS стилдерин импорттоо
import '../styles/TasbihCounter.css'; // Папкадан чыгып, styles папкасына кирүү

const TasbihCounter = () => {
  // Санды браузердин локалдык сактагычынан (localStorage) жүктөө
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('zikirCount');
    return savedCount ? parseInt(savedCount, 10) : 0;
  });

  // Ар бир эсеп өзгөргөндө санды сактоо
  useEffect(() => {
    localStorage.setItem('zikirCount', count.toString());
  }, [count]);

  // Зикирди чакыруу функциясы
  const incrementCount = useCallback(() => {
    setCount(prevCount => {
      const newCount = prevCount + 1;
      
      // Мобилдик түзмөктөрдө кыска дирилдеме
      if (navigator.vibrate) {
         navigator.vibrate(50); 
      }

      // 100, 200, 300 ж.б. жеткенде эскертүү (үн же анимация)
      if (newCount % 100 === 0 && newCount !== 0) {
        // Чыныгы долбоордо бул жерге үн кошушуңуз керек (мисалы: new Audio('/sounds/success.mp3').play();)
        alert(`МаашаАллах! Сиз ${newCount} зикирге жеттиңиз!`);
      }
      
      return newCount;
    });
  }, []);

  // Кайра баштоо функциясы
  const resetCount = useCallback(() => {
    if (window.confirm("Эсептегичти нөлгө түшүрүүнү каалайсызбы?")) {
      setCount(0);
    }
  }, []);

  return (
    <div className="tasbih-page">
      <h2>Күнүмдүк Зикир (Электрондук Тасбих 📿)</h2>
      
      <div className="zikir-title">
         {/* Учурда чакырылып жаткан зикирдин атын көрсөтүү */}
         <h3>СУБХАНАЛЛАХ ВА БИХАМДИХИ</h3>
      </div>

      {/* 💥 Эсептегич Дисплей */}
      <div className="counter-display">{count}</div>
      
      {/* ➕ Чакыруу Баскычы (Эң чоң) */}
      <button 
        className="tap-button" 
        onClick={incrementCount}
        // Узак басканда демейки контексттик менюну өчүрүү
        onContextMenu={(e) => e.preventDefault()}
      >
        <span className="button-icon">➕</span>
        <span className="button-text">Зикир Чакыруу</span>
      </button>

      {/* 🔁 Кайра Баштоо Баскычы */}
      <button 
        className="reset-button" 
        onClick={resetCount}
      >
        Кайра Баштоо (0)
      </button>

      <p className="note">Сиздин зикириңиз автоматтык түрдө сакталат.</p>
    </div>
  );
};

export default TasbihCounter;