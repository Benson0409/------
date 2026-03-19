import './Footer.css';
export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-col-about">
            <a href="#" className="footer-brand">
              <span className="material-symbols-outlined">child_care</span>
              愛兒家專業保母
            </a>
            <p>自2012年起，透過專業知識與發自內心的關懷，重新定義頂級育兒服務。</p>
            <div className="footer-socials">
              <a href="#" className="footer-social-link"><span className="material-symbols-outlined">public</span></a>
              <a href="#" className="footer-social-link"><span className="material-symbols-outlined">alternate_email</span></a>
              <a href="#" className="footer-social-link"><span className="material-symbols-outlined">share_reviews</span></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4>我們的服務</h4>
            <ul>
              <li><a href="#">新生兒專業照護</a></li>
              <li><a href="#">啟蒙教育保母</a></li>
              <li><a href="#">夜間托育服務</a></li>
              <li><a href="#">旅遊伴遊陪讀</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>育兒資源</h4>
            <ul>
              <li><a href="#">教養知識部落格</a></li>
              <li><a href="#">居家安全手冊</a></li>
              <li><a href="#">媒合流程說明</a></li>
              <li><a href="#">常見問題 FAQ</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>聯絡我們</h4>
            <ul>
              <li><a href="#"><span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>call</span> +886 2 1234 5678</a></li>
              <li><a href="#"><span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>mail</span> hello@angelcare.tw</a></li>
              <li><a href="#" style={{ alignItems: 'flex-start' }}><span className="material-symbols-outlined" style={{ fontSize: '1.2rem', marginTop: '4px' }}>location_on</span> 台北市信義區忠孝東路五段</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div>© 2024 愛兒家專業保母 AngelCare. 版權所有。</div>
          <div className="footer-legal">
            <a href="#">隱私政策</a>
            <a href="#">使用條款</a>
            <a href="#">Cookie 設定</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
