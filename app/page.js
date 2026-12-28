import Nav from "../components/Nav";
import Reveal from "../components/Reveal";
import Testimonials from "../components/Testimonials";

const IMG = "/img";
const heroImg = `${IMG}/hero.jpg`;

const CATS = [
  {
    kicker: "Intimate Celebrations",
    title: "An experience to remember",
    body: "Celebrate your love in a warm, personal setting with only your closest family and friends. We craft cozy, elegant moments that feel entirely yours — every detail planned so the day feels unhurried.",
    img: `${IMG}/intimate.jpg`,
    grad: "photo--rust",
  },
  {
    kicker: "Cultural Weddings",
    title: "Timeless traditions, expertly planned",
    body: "Bring your time-honoured rituals and rich cultural traditions to life, balanced with current trends — grace and grandeur at every step. Each ceremony flows naturally for families and guests.",
    img: `${IMG}/cultural.jpg`,
    grad: "photo--camel",
  },
  {
    kicker: "Destination Weddings",
    title: "Forget venues. Think destinations.",
    body: "Let your wedding day be an unforgettable getaway. From travel logistics to exquisite styling, we plan every detail so the focus stays on enjoying the celebration — not managing it.",
    img: `${IMG}/destination.jpg`,
    grad: "photo",
  },
  {
    kicker: "Luxury Events",
    title: "An affair beyond expectations",
    body: "A luxurious, stylish celebration shaped with precision and thoughtful detail. Every element is coordinated to ensure the experience feels seamless from the first guest to the last song.",
    img: `${IMG}/luxury.jpg`,
    grad: "photo--ink",
  },
];

const STEPS = ["Requirement Mapping", "Planning", "Designing", "Budget Setting", "Event Execution"];

const SERVICES = [
  ["Invitations", "Designing the beginning of the story"],
  ["Event Planning & Design", "Shaping the celebration from concept to execution"],
  ["Venue & Décor", "Spaces styled with purpose"],
  ["Logistics & Hospitality", "Seamless guest flow and coordination"],
  ["Catering & Service", "Refined dining experiences"],
  ["Sound & Lighting", "Mood-setting soundscapes and light"],
  ["Experiences", "Interactive, artist-led performances"],
  ["Photography", "The day as it unfolds"],
];

const TEAM = [
  [`${IMG}/team1.jpg`, "photo"],
  [`${IMG}/team2.jpg`, "photo--rust"],
  [`${IMG}/team3.jpg`, "photo--camel"],
  [`${IMG}/team4.jpg`, "photo--ink"],
];

const FAQS = [
  ["We don't live nearby. Can you plan everything remotely?", "Yes — most of our celebrations are planned virtually. We hold video meetings to walk through details and present you with the designs, so your event stays stress-free no matter where you are."],
  ["Can you help us track and manage our event budget?", "We provide a detailed breakdown of every line item, helping you make informed decisions and adjust estimates as needed. Everything is kept on schedule and within your agreed budget."],
  ["Can you recreate a look we found on Pinterest or Instagram?", "Of course. Share your pins or mood boards and we will bring them to life while making sure they are realistic for your venue and budget."],
  ["Can you handle custom menus or dietary requests?", "We collaborate with our catering partners to create custom menus — vegan, gluten-free, or a blend of regional cuisines."],
  ["Can you blend two cultures or faiths in one event?", "Yes. We plan multicultural and interfaith celebrations, customising the ceremonies to honour both sides beautifully."],
];

function Photo({ src, alt, grad = "photo", className = "" }) {
  return (
    <div className={`photo ${grad} ${className}`} style={{ position: "relative" }}>
      <img src={src} alt={alt} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Nav />

      {/* HERO */}
      <section className="hero">
        <div className="hero__bg">
          <img src={heroImg} alt="A celebration at dusk" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
        </div>
        <div className="hero__tint" aria-hidden="true"></div>
        <div className="hero__inner">
          <p className="eyebrow">Celebrations, Weddings & Corporate Moments — Planned With Intent</p>
          <h1 className="display">
            Why <span className="lm">settle</span> for <span className="lm">ordinary</span>, when it{" "}
            <span className="uc">can be unforgettable</span>?
          </h1>
          <a className="btn" href="#contact">Begin Your Story</a>
        </div>
        <span className="hero__scroll">Scroll</span>
      </section>

      {/* STATS */}
      <section className="stats" aria-label="By the numbers">
        <div className="stats__grid">
          {[["400+", "Celebrations"], ["4.9/5", "Client Rating"], ["12+", "Years of Craft"], ["25+", "Specialists"]].map(([n, l]) => (
            <div className="stats__item" key={l}>
              <div className="stats__num">{n}</div>
              <div className="stats__label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT / CATEGORIES */}
      <section id="about" className="section">
        <Reveal className="shead">
          <p className="eyebrow">More Than a Moment</p>
          <h2 className="display">
            <span className="lm">A memory</span> <span className="uc">etched</span> <span className="lm">forever</span>
          </h2>
          <p className="lede center" style={{ margin: "1.4rem auto 0" }}>
            We turn your once-in-a-lifetime moment into a celebration where every part of the journey
            feels meaningful, calm, and deeply personal — remembered not just by you, but by everyone
            who shares it with you.
          </p>
        </Reveal>

        <div id="experiences">
          {CATS.map((c, i) => (
            <Reveal key={c.kicker} className={`cat ${i % 2 === 1 ? "cat--rev" : ""}`}>
              <div className="cat__media">
                <Photo src={c.img} alt={c.kicker} grad={c.grad} className="ar-45" />
              </div>
              <div>
                <p className="cat__kicker">{c.kicker}</p>
                <h3 className="display">{c.title}</h3>
                <p>{c.body}</p>
                <a className="linkline" href="#contact">Begin Your Story</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section process">
        <Reveal className="shead">
          <p className="eyebrow">The Journey</p>
          <h2 className="display">
            <span className="lm">How the experience</span> <span className="uc">comes together</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="process__ring">
            {STEPS.map((s, i) => (
              <div style={{ display: "contents" }} key={s}>
                {i > 0 && <span className="arrow" aria-hidden="true">→</span>}
                <div className="step">
                  <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="step__label">{s}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="section">
        <Reveal className="shead">
          <p className="eyebrow">Capabilities</p>
          <h2 className="display">
            <span className="uc">What we create</span>
          </h2>
        </Reveal>
        <div className="svc-grid">
          {SERVICES.map(([t, d]) => (
            <div className="svc" key={t}>
              <h3 className="display">{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section id="journal" className="section">
        <Reveal className="team__intro">
          <div>
            <p className="eyebrow">Meet the Team</p>
            <h2 className="display" style={{ fontSize: "clamp(1.9rem,3.6vw,3rem)" }}>
              <span className="lm">The people behind</span> the <span className="uc">moments</span>
            </h2>
            <p className="lede">
              Our team of 25+ event specialists brings over 12 years of experience in designing,
              planning, and executing memorable celebrations.
            </p>
          </div>
          <div className="gallery" style={{ margin: 0 }}>
            {TEAM.map(([src, g], i) => (
              <Photo key={i} src={src} alt="Event moment" grad={g} className="ar-34" />
            ))}
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testi">
        <Reveal className="shead">
          <p className="eyebrow">Kind Words</p>
          <h2 className="display">
            <span className="uc">Every word.</span> <span className="lm">A reflection of beautiful memories</span>
          </h2>
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="section">
        <Reveal className="shead">
          <p className="eyebrow">Answers</p>
          <h2 className="display">
            <span className="lm">Your what-ifs,</span> <span className="uc">answered</span>
          </h2>
        </Reveal>
        <Reveal className="faq wrap--narrow" style={{ maxWidth: "52rem", margin: "0 auto" }}>
          <div className="faq">
            {FAQS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<span className="plus" aria-hidden="true">+</span></summary>
                <p className="ans">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section id="contact" className="section cta">
        <Reveal>
          <p className="eyebrow">Ready When You Are</p>
          <h2 className="display">
            <span className="lm">Let us make your moment</span> <span className="uc">unforgettable</span>
          </h2>
          <a className="btn" href="mailto:hello@aurelia.events">Begin Your Story</a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="nav__word" style={{ color: "var(--ivory)" }}>
              aurelia<span className="dot" style={{ position: "absolute", top: "-0.42em", left: "50%", transform: "translateX(-50%)", width: "0.34em", height: "0.34em", borderRadius: "50%", background: "var(--red)" }}></span>
            </div>
            <p style={{ fontSize: "0.8rem", opacity: 0.6, marginTop: "0.6rem" }}>
              Event & wedding atelier — blending grandeur with ease.
            </p>
          </div>
          <div>
            <h6>Contact</h6>
            <ul>
              <li><a href="tel:+15550102233">+1 (555) 010-2233</a></li>
              <li><a href="mailto:hello@aurelia.events">hello@aurelia.events</a></li>
            </ul>
          </div>
          <div>
            <h6>Studio</h6>
            <p style={{ fontSize: "0.8rem", opacity: 0.6, margin: 0 }}>
              1200 Celebration Way, Suite 4<br />Austin, TX 78701, USA
            </p>
          </div>
          <div>
            <h6>Quick Links</h6>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#experiences">Experiences</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#journal">Journal</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bar">© 2026 Aurelia Events. Crafted with intent.</div>
      </footer>
    </main>
  );
}
