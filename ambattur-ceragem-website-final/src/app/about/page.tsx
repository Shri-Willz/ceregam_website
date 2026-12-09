import { Intro, CTA } from '../../components/site';

export default function About() {
  return (
    <main>
      <Intro
        tag="ABOUT AMBATTUR CERAGEM"
        title={<>A journey inspired by family. <em>Built around health.</em></>}
        desc="Our story began with one family's search for better health and grew into a purpose: helping more people make health a priority."
      />

      <section className="story-section">
        <div className="story-label">
          <small>THE STORY BEHIND OUR BEGINNING</small>
          <span>OUR JOURNEY · EST. 2007</span>
        </div>
        <div className="story-copy">
          <h2>A daughter's concern became a <em>mission to help others.</em></h2>
          <p>Every meaningful journey has a story behind it. The story of Ambattur Ceragem began with our founder, <strong>Seethashanmugam</strong>, and her concern for her mother, who was suffering from severe back pain.</p>
          <p>At that time, there was only one centre of this kind in Chennai. Hoping to find a way to help her mother, Seethashanmugam took her to the centre, where she received health management services. After her mother experienced an improvement in her health, the experience left a lasting impression on Seethashanmugam.</p>
          <p>It inspired her to think beyond her own family and consider how more people could have the opportunity to learn about and experience this approach to health management.</p>
          <p>What began as a daughter's effort to help her mother became a larger vision: to create a place where people could explore spine health management, learn about their well-being and give greater importance to their health. Driven by this purpose, she established <strong>Ambattur Ceragem in 2007.</strong></p>
          <blockquote>One personal experience. A purpose to help many.</blockquote>
        </div>
      </section>

      <section className="founder founder-profile">
        <div>
          <small>FOUNDER &amp; DIRECTOR</small>
          <h2>Seethashanmugam</h2>
          <p>The vision behind Ambattur Ceragem began with a personal family experience. Her mother's journey inspired her to establish a centre where more people could learn about spine health management and the importance of everyday health awareness.</p>
          <p>Since establishing the centre in 2007, she has continued to place importance on customer care, trust and creating a welcoming experience for every visitor.</p>
        </div>
        <div className="founder-note">
          <span>THE INSPIRATION</span>
          <p>“A daughter's concern became a vision. That vision became Ambattur Ceragem.”</p>
        </div>
      </section>

      <section className="split">
        <small>OUR STORY TODAY</small>
        <div>
          <h2>Serving people with <em>care and commitment.</em></h2>
          <p>Since 2007, Ambattur Ceragem has continued its journey with a focus on customer care, health awareness and creating a welcoming environment for visitors. We welcome people from different backgrounds and age groups, and aim to help them understand the importance of daily health management.</p>
          <p>Our approach is shaped by the trust of our visitors, the dedication of our staff, informative health lectures, timekeeping and an organised centre experience.</p>
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-heading">
          <small>OUR MISSION</small>
          <h2>Making health awareness part of <em>everyday life.</em></h2>
          <p>We encourage people to take an active interest in their health and understand the value of daily health management.</p>
        </div>
        <div className="mission-list">
          <article><b>01</b><div><h3>Health awareness</h3><p>Encouraging awareness of spine health and general well-being.</p></div></article>
          <article><b>02</b><div><h3>Learning through experience</h3><p>Giving visitors an opportunity to learn about our approach and centre experience.</p></div></article>
          <article><b>03</b><div><h3>Customer care</h3><p>Creating a welcoming environment built on attentive service, trust and respect.</p></div></article>
          <article><b>04</b><div><h3>Sharing knowledge</h3><p>Valuing health-related knowledge and informative lectures for visitors.</p></div></article>
        </div>
      </section>

      <section className="welcome-section">
        <small>WHO WE WELCOME</small>
        <h2>A place for <em>every generation.</em></h2>
        <p>Health matters at every stage of life. We welcome children, young people, adults and senior citizens, both men and women, in a respectful and welcoming environment.</p>
      </section>

      <section className="values-section">
        <div>
          <small>OUR PRINCIPLES</small>
          <h2>The values that <em>guide us.</em></h2>
        </div>
        <div className="cards lightcards">
          <article><b>01</b><h3>Health comes first</h3><p>We believe health deserves attention and care in everyday life.</p></article>
          <article><b>02</b><h3>Prevention through awareness</h3><p>We value understanding health and taking a proactive interest in well-being.</p></article>
          <article><b>03</b><h3>Customer trust</h3><p>We recognise that the trust of our visitors is central to our journey.</p></article>
          <article><b>04</b><h3>Care and respect</h3><p>Every visitor deserves patience, attention and respectful service.</p></article>
          <article><b>05</b><h3>Knowledge sharing</h3><p>We believe sharing knowledge can encourage informed health decisions.</p></article>
          <article><b>06</b><h3>Commitment to service</h3><p>We remain focused on a welcoming and customer-oriented experience.</p></article>
        </div>
      </section>

      <CTA title="Your health is worth making time for." desc="Visit Ambattur Ceragem to meet the team, learn about the centre and explore its approach to spine health management." />
    </main>
  );
}
