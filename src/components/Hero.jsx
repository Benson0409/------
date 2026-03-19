import { Reveal } from './utils';
import './Hero.css';

export const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <Reveal className="hero-content">
          <span className="hero-subtitle">卓越育兒品質</span>
          <h1>給孩子最溫暖的守護，<br/>讓家長百分百放心</h1>
          <p>提供頂級、個人化的托育服務，守護您最珍愛的家庭成員。透過愛兒家專業保母，體驗截然不同的安心感。</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">預約參觀</a>
            <a href="#why-us" className="btn-outline">認識我們的保母</a>
          </div>
        </Reveal>
        
        <Reveal className="hero-image-wrapper">
          <img 
            src="https://picsum.photos/seed/hero/600/600" 
            alt="Premium Childcare Aesthetic" 
          />
          <div className="floating-card">
            <div className="floating-card-title">100%</div>
            <div className="floating-card-text">嚴格背景審核與專業證照認證</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
