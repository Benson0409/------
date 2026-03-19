import { Reveal } from './utils';
import './WhyUs.css';

export const WhyUs = () => {
  return (
    <section id="why-us" className="why-us" style={{ backgroundColor: '#fff' }}>
      <div className="container">
        <Reveal className="section-header">
          <h2 className="section-title">為什麼選擇我們</h2>
          <p className="section-subtitle">數千個家庭將最珍貴的寶貝託付給我們，因為我們值得信賴。</p>
        </Reveal>
        
        <div className="why-grid">
          <Reveal className="why-card" style={{ transitionDelay: '100ms' }}>
            <div className="why-icon-pill">
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            <h3>專業證照人員</h3>
            <p>每一位保母都經過嚴格背景調查，並持有國家級專業育兒證照。</p>
          </Reveal>
          
          <Reveal className="why-card" style={{ transitionDelay: '200ms' }}>
            <div className="why-icon-pill">
              <span className="material-symbols-outlined">health_and_safety</span>
            </div>
            <h3>安全至上環境</h3>
            <p>園區設有完善安全防護與急救設備，所有人員皆定期接受CPR訓練。</p>
          </Reveal>
          
          <Reveal className="why-card" style={{ transitionDelay: '300ms' }}>
            <div className="why-icon-pill">
              <span className="material-symbols-outlined">handshake</span>
            </div>
            <h3>適性發展配對</h3>
            <p>我們不只是媒合保母，更是為您尋找最符合家庭育兒理念的成長夥伴。</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
