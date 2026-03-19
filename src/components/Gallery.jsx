import { useState } from 'react';
import { Reveal } from './utils';
import './Gallery.css';

export const Gallery = ({ onActivitySelect }) => {
  const [activeFilter, setActiveFilter] = useState('全部');

  const filters = ['全部', '節慶活動', '日常點滴', '戶外教學', '創意藝術'];

  const galleryData = [
    {
      id: 1,
      name: '農曆新年慶祝會',
      date: '2024年2月',
      category: '節慶活動',
      badgeClass: 'badge-festival',
      images: [
        'https://picsum.photos/seed/gal1/500/500',
        'https://picsum.photos/seed/gal2/500/500',
        'https://picsum.photos/seed/gal3/500/500',
        'https://picsum.photos/seed/gal4/500/500',
        'https://picsum.photos/seed/gal5/500/500',
        'https://picsum.photos/seed/gal6/500/500',
        'https://picsum.photos/seed/gal7/500/500',
        'https://picsum.photos/seed/gal8/500/500',
        'https://picsum.photos/seed/gal9/500/500'
      ]
    },
    {
      id: 2,
      name: '元宵節提燈趣',
      date: '2024年2月',
      category: '創意藝術',
      badgeClass: 'badge-art',
      images: [
        'https://picsum.photos/seed/art1/500/500',
        'https://picsum.photos/seed/art2/500/500',
        'https://picsum.photos/seed/art3/500/500',
        'https://picsum.photos/seed/art4/500/500',
        'https://picsum.photos/seed/art5/500/500',
        'https://picsum.photos/seed/art6/500/500',
        'https://picsum.photos/seed/art7/500/500'
      ]
    }
  ];

  const filteredGallery = activeFilter === '全部' 
    ? galleryData 
    : galleryData.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <Reveal className="section-header">
          <h2 className="section-title">成長足跡與節慶活動</h2>
          <p className="section-subtitle">豐富的文化體驗，紀錄孩子在愛兒家的精彩瞬間。</p>
        </Reveal>
        
        <Reveal className="filter-bar">
          {filters.map(filter => (
            <button 
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </Reveal>

        <div className="gallery-list">
          {filteredGallery.map((activity) => (
            <Reveal key={activity.id} className="activity-wrapper">
              <div className="activity-header">
                <div className="activity-info">
                  <h3>{activity.name}</h3>
                  <p>{activity.date}</p>
                </div>
                <div className={`activity-badge ${activity.badgeClass || ''}`}>
                  {activity.category}
                </div>
              </div>

              <div className="activity-images-grid">
                {activity.images.slice(0, 4).map((img, index) => (
                  <div key={index} className="gallery-img-container" onClick={() => onActivitySelect(activity)} style={{ cursor: 'pointer' }}>
                    <img src={img} alt={`${activity.name} 照片 ${index + 1}`} />
                    {index === 3 && activity.images.length > 4 && (
                      <div className="overlay-plus">
                        <span className="overlay-number">+{activity.images.length - 3}</span>
                        <span className="overlay-text">查看更多</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
