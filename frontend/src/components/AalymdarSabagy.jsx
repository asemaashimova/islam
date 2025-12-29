// import React from 'react';

// function AalymdarSabagy() {
//   return (
//     <div className="sabak-container">
//         <h1>Аалымдардын Сабактары</h1>
//         <p>Кыргызстандын алдыңкы аалымдарынын тандалма видео сабактарына кош келиңиз.</p>
        
//         <div className="video-list">
            
//             {/* ------------------------------------------- */}
//             {/* 1-САБАК: Шилтемени өзүңүздүн видеоңузга алмаштырыңыз! */}
//             {/* ------------------------------------------- */}
//             <div className="video-item">
//                 <h3>1. Ыймандын Мааниси жана Өзгөчөлүгү</h3>
//                 <div className="youtube-embed-wrapper">
//                     <iframe 
//                         width="100%" 
//                         height="315" 
//                         src="https://www.youtube.com/embed/Siz_din_A3n?rel=0" 
//                         frameBorder="0" 
//                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
//                         allowFullScreen>
//                     </iframe>
//                 </div>
//             </div>
            
//             {/* ------------------------------------------- */}
//             {/* 2-САБАК: Шилтемени өзүңүздүн видеоңузга алмаштырыңыз! */}
//             {/* ------------------------------------------- */}
//             <div className="video-item">
//                 <h3>2. Ата-Энеге Кызмат Кылуу</h3>
//                 <div className="youtube-embed-wrapper">
//                     <iframe 
//                         width="100%" 
//                         height="315" 
//                         src="https://www.youtube.com/embed/qU3gDk1_LqA?rel=0" 
//                         frameBorder="0" 
//                         allowFullScreen>
//                     </iframe>
//                 </div>
//             </div>
            
//             {/* Керек болсо, дагы видеолорду ушул структурада кошуп улантыңыз */}
            
//         </div>
//     </div>
//   );
// }

// // export default AalymdarSabagy;

// import React from 'react';
// // Эгер Tailwind CSS колдонсоңуз, бул класстар иштейт. Болбосо, стилдерди өзүңүзгө ылайыкташтырыңыз.

// function AalymdarSabagy() {
//   return (
//     <div className="sabak-container p-6 lg:p-10 bg-dark-blue min-h-screen text-white">
//         <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-[#d4af37]">Аалымдардын Сабактары</h1>
//         <p className="text-white/80 mb-8">Кыргызстандын алдыңкы аалымдарынын тандалма видео сабактары.</p>
        
//         <div className="video-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
//             {/* ------------------------------------------- */}
//             {/* 1-САБАК: Сиз берген шилтеме (Даяр) */}
//             {/* ------------------------------------------- */}
//             <div className="video-item glass-card p-4">
//                 <h3 className="text-xl font-semibold mb-3 text-white/90">1. НИЕТИҢДИ ОНДО! ШЕЙИТ,ААЛЫМ,БАЙ ТУУРАЛУУ ХАДИС( Шейх Чубак ажы)</h3>
//                 <div className="youtube-embed-wrapper">
//                     {/* Ютуб embed кодуңуз: src="https://www.youtube.com/embed/t6YQH8sUe3U" */}
//                     <iframe 
//                         width="100%" 
//                         height="315" 
//                         src="https://www.youtube.com/embed/t6YQH8sUe3U?rel=0" 
//                         title="Имандын негизи"
//                         frameBorder="0" 
//                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
//                         allowFullScreen>
//                     </iframe>
//                 </div>
//             </div>
            
//             {/* ------------------------------------------- */}
//             {/* 2-САБАК ҮЛГҮСҮ (Керек болсо өзгөртүңүз) */}
//             {/* ------------------------------------------- */}
//             <div className="video-item glass-card p-4">
//                 <h3 className="text-xl font-semibold mb-3 text-white/90">2. СООДА САТЫК маселеси (Шейх Чубак ажы)</h3>
//                 <div className="youtube-embed-wrapper">
//                      {/* https://youtu.be/g7ZE4mn6vuc */}
//                      <iframe 
//                         width="100%" 
//                         height="315" 
//                         src="https://www.youtube.com/embed/g7ZE4mn6vuc"
//                         title="Тагдырга Ыйман Келтирүү"
//                         frameBorder="0" 
//                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
//                         allowFullScreen>
//                     </iframe>
//                 </div>
//             </div>
            
//             {/* Керек болсо, дагы видеолорду ушул структурада кошуп улантыңыз */}
            
//         </div>
//     </div>
//   );
// }

// export default AalymdarSabagy;


import React, { useState } from 'react';
// Сиздин долбоордо колдонулган стилдерди же Tailwind CSS класстарын колдонуңуз

// Видеолордун тизмеси. Ар бир видеого "topic" (тема) кошулду.
const SCHOLAR_VIDEOS = [
    {
        id: 1,
        title: "1. НИЕТИНДИ ОНДО  (Чубак ажы Жалилов)",
        src: "https://www.youtube.com/embed/t6YQH8sUe3U?rel=0",
        topic: "ИЛИМ" // 👈 Жаңы тема
    },
    {
        id: 2,
        title: "2. ӨЗГӨРҮҮНҮ ӨЗҮҢДӨН БАШТА! ",
        src: "",
        topic: "ИЛИМ" // 👈 Жаңы тема
    },
    {
        id: 3,
        title: "3. Билим алуунун пазилети",
        src: "https://www.youtube.com/embed/Siz_din_A3n?rel=0", // Үлгү шилтеме
        topic: "БИЛИМ" // 👈 Жаңы тема
    },
    {
        id: 4,
        title: "4. Садаканын берекеси жана пайдасы",
        src: "https://www.youtube.com/embed/qU3gDk1_LqA?rel=0", // Үлгү шилтеме
        topic: "САДАКА" // 👈 Жаңы тема
    },
    {
        id: 5,
        title: "5. Үй-бүлө маселеси",
        src: "https://www.youtube.com/watch?v=XHwF4lkm3Sw&pp=ygUZ0YPQudCx0YPQu9C-INC80LDRgdC70LXQtQ%3D%3D", // Үлгү шилтеме
        topic: "Үй-бүлө маселеси" // 👈 Жаңы тема
    }

];

// Тандалган темалардын тизмеси
const TOPICS = [
    "Баары",
    "ИЛИМ",
    "БИЛИМ",
    "САДАКА МАСЕЛЕСИ",
    "УЙ-БУЛО МАСЕЛЕСИ",
];

function AalymdarSabagy() {
    // Демейки тема катары "Баары" тандалат
    const [selectedTopic, setSelectedTopic] = useState('Баары');

    // Тандалган темага дал келген видеолорду фильтрлөө
    const filteredVideos = SCHOLAR_VIDEOS.filter(video => 
        selectedTopic === 'Баары' || video.topic === selectedTopic
    );

    // Баскычтын стилин аныктоочу функция
    const getButtonClasses = (topic) => {
        const baseClasses = "px-4 py-2 rounded-full font-semibold transition-all duration-300 shadow-lg whitespace-nowrap";
        if (topic === selectedTopic) {
            // Тандалган баскыч
            return `${baseClasses} bg-[#d4af37] text-dark-blue hover:bg-[#c2a032]`;
        } else {
            // Тандалбаган баскыч
            return `${baseClasses} bg-white/10 text-white hover:bg-white/20`;
        }
    };

    return (
        <div className="sabak-container p-6 lg:p-10 bg-dark-blue min-h-screen text-white">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-[#d4af37]">Аалымдардын Сабактары</h1>
            <p className="text-white/80 mb-8">Кыргызстандын алдыңкы аалымдарынын тандалма видео сабактары.</p>
            
            {/* 👇👇👇 ТЕМА БОЮНЧА БАСКЫЧТАР (ФИЛЬТР) 👇👇👇 */}
            <div className="flex flex-wrap gap-3 mb-12">
                {TOPICS.map(topic => (
                    <button 
                        key={topic}
                        className={getButtonClasses(topic)}
                        onClick={() => setSelectedTopic(topic)}
                    >
                        {topic}
                    </button>
                ))}
            </div>
            
            {/* ВИДЕО ТИЗМЕСИ */}
            <div className="video-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredVideos.length > 0 ? (
                    filteredVideos.map(video => (
                        <div key={video.id} className="video-item glass-card p-4">
                            <h3 className="text-xl font-semibold mb-3 text-white/90">{video.id}. {video.title}</h3>
                            <div className="youtube-embed-wrapper">
                                <iframe 
                                    width="100%" 
                                    height="315" 
                                    src={video.src}
                                    title={video.title}
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen>
                                </iframe>
                            </div>
                            <p className="mt-3 text-sm text-[#d4af37] font-medium">Тема: {video.topic}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-white/60 text-lg col-span-full">Тандалган тема боюнча видео сабактар табылган жок.</p>
                )}
            </div>
            
        </div>
    );
}

export default AalymdarSabagy;