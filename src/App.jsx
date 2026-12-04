import { useState } from 'react'
import './App.css'

const destinations = [
  {
    number: '01',
    name: 'Cố đô Huế',
    region: 'THỪA THIÊN HUẾ',
    description: 'Theo dòng Hương Giang, chạm vào những lớp trầm tích vàng son.',
    motif: '🏯',
    className: 'hue',
  },
  {
    number: '02',
    name: 'Phố cổ Hội An',
    region: 'QUẢNG NAM',
    description: 'Nơi đèn lồng kể chuyện, mái ngói rêu phong giữ hồn phố Hội.',
    motif: '🏮',
    className: 'hoian',
  },
  {
    number: '03',
    name: 'Vịnh Hạ Long',
    region: 'QUẢNG NINH',
    description: 'Kỳ quan non nước được thời gian khắc họa giữa trời mây.',
    motif: '⛵',
    className: 'halong',
  },
]

const traditions = [
  { icon: '🎭', title: 'Nghệ thuật', detail: 'Rối nước, ca trù & những thanh âm di sản' },
  { icon: '🍵', title: 'Ẩm thực', detail: 'Hương vị quê nhà qua bao thế hệ' },
  { icon: '🧵', title: 'Làng nghề', detail: 'Bàn tay khéo léo dệt nên bản sắc' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#trang-chu" aria-label="Nếp Việt - về đầu trang" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>NẾP VIỆT<small>CHẠM VÀO DI SẢN</small></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Điều hướng chính">
          <a href="#di-san" onClick={closeMenu}>Di sản</a>
          <a href="#hanh-trinh" onClick={closeMenu}>Hành trình</a>
          <a href="#net-dep" onClick={closeMenu}>Nét đẹp Việt</a>
          <a className="nav-cta" href="#hanh-trinh" onClick={closeMenu}>Khám phá <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero" id="trang-chu">
        <div className="hero-copy">
          <p className="eyebrow"><span /> MỘT DẢI NON SÔNG · NGÀN NĂM VĂN HIẾN</p>
          <h1>Việt Nam,<br />đẹp tựa <em>giấc mơ.</em></h1>
          <p className="hero-description">
            Có một Việt Nam dịu dàng trong sắc màu di sản, trong nếp nhà xưa,
            và trong câu chuyện được kể qua bao thế hệ.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#di-san">Bắt đầu hành trình <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#net-dep">Tìm hiểu thêm <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <span>Di sản không chỉ để ngắm nhìn,<br />mà còn để cảm nhận.</span>
          </div>
        </div>
        <div className="hero-art" role="img" aria-label="Minh họa mặt trời trên núi và mái đình Việt">
          <div className="art-sun" />
          <span className="art-label">TỰ HÀO<br />NGUỒN CỘI</span>
          <div className="art-cloud cloud-one">〰</div>
          <div className="art-cloud cloud-two">〰</div>
          <div className="mountain mountain-back" />
          <div className="mountain mountain-front" />
          <div className="temple">
            <div className="temple-roof"><span /></div>
            <div className="temple-body"><i /><i /><i /><i /><i /></div>
            <div className="temple-base" />
          </div>
          <span className="art-caption">CỐ ĐÔ · 19°48′ BẮC</span>
          <span className="art-stamp">越<br />南</span>
        </div>
        <div className="hero-bottom">
          <span>01 — 03</span>
          <span className="bottom-rule" />
          <span>MỘT HÀNH TRÌNH QUA THỜI GIAN</span>
          <a href="#di-san" aria-label="Cuộn xuống khám phá di sản">↓</a>
        </div>
      </section>

      <section className="heritage section-wrap" id="di-san">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> NHỮNG MIỀN DI SẢN</p>
            <h2>Mỗi vùng đất,<br /><em>một câu chuyện.</em></h2>
          </div>
          <p className="section-intro">
            Từ mái đình rêu phong đến miền non nước hữu tình — cùng đi qua
            những điểm chạm làm nên hồn cốt Việt Nam.
          </p>
        </div>
        <div className="destination-grid" id="hanh-trinh">
          {destinations.map((destination) => (
            <article className={`destination-card ${destination.className}`} key={destination.number}>
              <div className="destination-art" aria-hidden="true">
                <span className="destination-number">{destination.number}</span>
                <span className="destination-sun" />
                <span className="destination-motif">{destination.motif}</span>
                <span className="destination-landscape" />
                <span className="destination-region">{destination.region}</span>
              </div>
              <div className="destination-info">
                <div>
                  <h3>{destination.name}</h3>
                  <p>{destination.description}</p>
                </div>
                <a href="#net-dep" aria-label={`Khám phá ${destination.name}`}>↗</a>
              </div>
            </article>
          ))}
        </div>
        <a className="all-destinations" href="#net-dep">Xem thêm những miền di sản <span aria-hidden="true">⟶</span></a>
      </section>

      <section className="culture" id="net-dep">
        <div className="culture-inner">
          <div className="culture-heading">
            <p className="eyebrow"><span /> HƠN CẢ MỘT CHUYẾN ĐI</p>
            <h2>Chạm vào những<br /><em>nét đẹp còn mãi.</em></h2>
            <p>Văn hóa Việt không nằm sau tủ kính. Văn hóa hiện diện trong bữa cơm, tiếng hát, và những điều bình dị ta trao nhau mỗi ngày.</p>
            <a className="button button-light" href="#trang-chu">Lắng nghe câu chuyện <span aria-hidden="true">↗</span></a>
          </div>
          <div className="tradition-list">
            {traditions.map((tradition, index) => (
              <article className="tradition-item" key={tradition.title}>
                <span className="tradition-icon" aria-hidden="true">{tradition.icon}</span>
                <span className="tradition-index">0{index + 1}</span>
                <div>
                  <h3>{tradition.title}</h3>
                  <p>{tradition.detail}</p>
                </div>
                <span className="tradition-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
        <span className="culture-decoration" aria-hidden="true">越</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#trang-chu">
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>NẾP VIỆT<small>CHẠM VÀO DI SẢN</small></span>
        </a>
        <p>Giữ hồn xưa · Kể chuyện nay</p>
        <a href="#trang-chu">VỀ ĐẦU TRANG ↑</a>
      </footer>
    </main>
  )
}

export default App
