import { Reveal } from './utils';
import './Testimonials.css';

export const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <Reveal className="section-header">
          <h2 className="section-title">家長的心聲</h2>
        </Reveal>
        
        <div className="testimonials-grid">
          <Reveal className="testimonial-card" style={{ transitionDelay: '100ms' }}>
            <span className="material-symbols-outlined testimonial-quote-icon">format_quote</span>
            <div className="testimonial-text">
              「愛兒家改變了我們的生活。身為一個三個孩子的職業母親，找到一個可以信賴的人是我最大的壓力。現在，保母就像我們的家人一樣。」
            </div>
            <div className="testimonial-author">
              <img src="https://picsum.photos/seed/p1/100/100" className="testimonial-avatar" alt="陳小姐" />
              <div>
                <div className="testimonial-name">陳小姐 (Sarah)</div>
                <div className="testimonial-desc">三個孩子的母親</div>
              </div>
            </div>
          </Reveal>

          <Reveal className="testimonial-card" style={{ transitionDelay: '200ms' }}>
            <span className="material-symbols-outlined testimonial-quote-icon">format_quote</span>
            <div className="testimonial-text">
              「篩選過程非常專業。我們訪談過許多機構，但愛兒家對細節的關注和個人化的媒合方式，讓我們一眼就決定是它了。」
            </div>
            <div className="testimonial-author">
              <img src="https://picsum.photos/seed/p2/100/100" className="testimonial-avatar" alt="張先生" />
              <div>
                <div className="testimonial-name">張先生 (David)</div>
                <div className="testimonial-desc">雙胞胎父親</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
