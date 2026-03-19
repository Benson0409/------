import { useEffect } from 'react';
import './ActivityDetail.css';
import { Reveal } from './utils';

export const ActivityDetail = ({ activity, onBack }) => {
  // Scroll to top when view opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!activity) return null;

  return (
    <div className="activity-detail-page bg-cream">
      {/* Detail Header */}
      <header className="detail-header">
        <button onClick={onBack} className="back-btn">
          <span className="material-symbols-outlined">arrow_back</span>
          返回首頁
        </button>
        <div className="brand-logo">
          <span className="material-symbols-outlined brand-icon">child_care</span>
          愛兒家專業保母
        </div>
      </header>

      {/* Hero Header */}
      <section className="detail-hero">
        <div className="container">
          <div className="detail-hero-image-wrapper">
            <img 
              src={activity.images[0] || "https://picsum.photos/seed/hero/1200/600"} 
              alt={activity.name} 
              className="detail-hero-image"
            />
            <div className="detail-hero-content">
              <span className={`activity-badge ${activity.badgeClass || ''}`}>{activity.category}</span>
              <h1 className="detail-title">{activity.name}</h1>
              <p className="detail-date">{activity.date}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Insights (Improved UX/Text contrast) */}
      <section className="activity-insights">
        <div className="container">
          <Reveal className="insights-grid">
            <div className="insights-text-col">
              <h2>活動紀錄與觀察</h2>
              <p>
                在 {activity.name} 中，我們特別設計了結合傳統文化與感官探索的遊戲。
                孩子們透過實際操作體驗，不僅能了解節慶的意義，更能在過程中訓練手部小肌肉的發展與專注力。
              </p>
              <p>
                愛兒家始終深信，最好的教育融入在生活體驗之中。在舒適且安全的無毒環境下，每個孩子都能用自己的步伐，開心地探索這個豐富的世界。
              </p>
            </div>
            
            <div className="insights-card-col">
              <div className="insight-highlight-card">
                <span className="material-symbols-outlined insight-quote-icon">tips_and_updates</span>
                <h3>活動亮點</h3>
                <ul className="insight-bullet">
                  <li><strong>感官體驗：</strong> 透過色彩與材質的觸摸刺激大腦發展。</li>
                  <li><strong>文化教育：</strong> 讓孩子自然接觸節慶的故事與意義。</li>
                  <li><strong>群體互動：</strong> 學習分享與同儕合作，建立正向社交。</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Masonry Photo Gallery */}
      <section className="detail-gallery">
        <div className="container">
          <Reveal className="section-header">
            <h2 className="section-title">精彩瞬間</h2>
          </Reveal>
          
          <div className="masonry-grid">
            {activity.images.map((img, index) => (
              <Reveal key={index} className="masonry-item" style={{ transitionDelay: `${(index % 4) * 100}ms` }}>
                <img src={img} alt={`${activity.name} 照片 ${index + 1}`} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
