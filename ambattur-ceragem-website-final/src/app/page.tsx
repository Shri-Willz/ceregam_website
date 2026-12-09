import Link from 'next/link';
import { CTA } from '../components/site';

const productCards = [
  { number: '01', name: 'V4 Master', detail: 'Explore the V4 Master model available at Ambattur Ceragem.' },
  { number: '02', name: 'V6 Master', detail: 'Learn more about the V6 Master and ask our team about the model.' },
  { number: '03', name: 'Ceragem Accessories', detail: 'Discover the Ceramix S1 Mat and Cushion C1.' },
];

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <div className="home-kicker"><span /> WELCOME TO AMBATTUR CERAGEM</div>
          <p className="home-overline">HEALTH AWARENESS · SPINE HEALTH MANAGEMENT</p>
          <h1>Make your health a priority. <em>Every day.</em></h1>
          <p className="home-intro">
            A welcoming place to learn about spine health management, explore the Ceragem range
            and give more attention to your everyday well-being.
          </p>
          <div className="home-actions">
            <Link className="home-primary-btn" href="/visit">Explore your visit <span>↗</span></Link>
            <Link className="home-text-link" href="/about">Discover our story <span>↗</span></Link>
          </div>
          <div className="home-established"><span className="home-established-line" /> ESTABLISHED IN 2007 <span className="home-established-dot">·</span> AMBATTUR, CHENNAI</div>
        </div>
        <div className="home-hero-visual" role="img" aria-label="Bright, welcoming wellness and health centre interior">
          <div className="home-image-caption"><span>OUR PURPOSE</span><strong>Health deserves<br />your attention.</strong></div>
          <div className="home-image-index">01 <i /> 03</div>
        </div>
        <div className="home-hero-side-note">A JOURNEY BUILT ON TRUST AND CUSTOMER CARE</div>
      </section>

      <section className="home-proof" aria-label="About Ambattur Ceragem">
        <div><span className="home-proof-number">2007</span><span className="home-proof-label">Year established</span></div>
        <div><span className="home-proof-title">Customer-first</span><span className="home-proof-label">A welcoming approach</span></div>
        <div><span className="home-proof-title">Health awareness</span><span className="home-proof-label">Knowledge and learning</span></div>
      </section>

      <section className="home-origin">
        <div className="home-section-index"><span>01</span><i /> OUR BEGINNING</div>
        <div className="home-origin-content">
          <p className="home-overline">A PERSONAL STORY. A LASTING PURPOSE.</p>
          <h2>A daughter’s concern became <em>a mission to help others.</em></h2>
          <p>
            Ambattur Ceragem began with founder Seethashanmugam’s concern for her mother, who was
            experiencing severe back pain. After taking her mother to a centre in Chennai and seeing
            an improvement in her health after receiving health management services, she was inspired to make a similar experience
            accessible to more people.
          </p>
          <p>
            That personal experience led her to establish Ambattur Ceragem in 2007, with a focus on
            spine health management, health awareness and customer care.
          </p>
          <Link className="home-underlined-link" href="/about">Read the story behind our centre <span>↗</span></Link>
        </div>
        <div className="home-origin-quote"><span>THE IDEA THAT STARTED IT ALL</span><p>“One personal experience. A purpose to help many.”</p><b>SEETHASHANMUGAM · FOUNDER</b></div>
      </section>

      <section className="home-products">
        <div className="home-products-heading">
          <div><p className="home-overline">EXPLORE THE RANGE</p><h2>Discover Ceragem <em>products.</em></h2></div>
          <p>Get to know the products and accessories available at our centre. Our team can help you learn more about each model.</p>
        </div>
        <div className="home-product-grid">
          {productCards.map((product) => (
            <article className="home-product-card" key={product.number}>
              <span className="home-product-number">{product.number}</span>
              <div className="home-product-mark"><span /></div>
              <h3>{product.name}</h3>
              <p>{product.detail}</p>
              <Link href="/products">Explore product <span>↗</span></Link>
            </article>
          ))}
        </div>
        <div className="home-products-foot"><span>PRODUCT INFORMATION</span><Link href="/products">View all products ↗</Link></div>
      </section>

      <section className="home-approach">
        <div className="home-approach-visual" role="img" aria-label="Calm, organised wellness centre interior">
          <div className="home-approach-stamp">CARE<br /><b>&</b><br />AWARENESS</div>
        </div>
        <div className="home-approach-content">
          <p className="home-overline">THE AMBATTUR CERAGEM APPROACH</p>
          <h2>More than a place. <em>A people-first experience.</em></h2>
          <p className="home-approach-lead">We believe the way people are welcomed, informed and cared for matters.</p>
          <div className="home-approach-point"><span>01</span><div><h3>Spine health management</h3><p>Our centre places a particular focus on spine health management.</p></div></div>
          <div className="home-approach-point"><span>02</span><div><h3>Knowledge and awareness</h3><p>We value sharing health-related knowledge and informative lectures.</p></div></div>
          <div className="home-approach-point"><span>03</span><div><h3>Customer care</h3><p>We aim to create a welcoming, organised environment built on trust and respect.</p></div></div>
          <Link className="home-underlined-link" href="/about">What guides us ↗</Link>
        </div>
      </section>

      <section className="home-welcome">
        <p className="home-overline">A WELCOMING PLACE FOR EVERY GENERATION</p>
        <h2>Health matters at <em>every stage of life.</em></h2>
        <p>We welcome children, adults and senior citizens, men and women, from different walks of life. Our aim is to help every visitor feel comfortable asking questions and learning more about health awareness.</p>
        <Link className="home-primary-btn" href="/visit">Plan your visit <span>↗</span></Link>
      </section>

      <CTA
        title="Take a moment to make health a priority."
        desc="Visit Ambattur Ceragem to learn more about the centre, explore the product range and speak with our team."
      />
    </main>
  );
}
