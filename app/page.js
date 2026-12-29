import Nav from "@/components/Nav";
import Effects from "@/components/Effects";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import Marquee from "@/components/Marquee";
import Logo from "@/components/Logo";
import Directory from "@/components/Directory";
import { profile, socials, platforms, aiTools, projects, process, manifesto, expertise, expertiseIntro, experience } from "@/lib/data";

const qa = [
  ["What do you build?", `Websites, funnels and online stores for service businesses and brands: sites that earn trust at first glance and bring in calls, bookings and sales.`],
  ["How do you design?", "Conversion first. Clear calls-to-action, quote forms and click-to-call placed exactly where clients look."],
  ["Which platform should I use?", "The one that fits your goals: GoHighLevel, WordPress, Shopify and more, with a clean handover."],
  ["Will it work on phones?", "Every build is responsive and tuned to load quickly on phones, tablets and desktops."],
];

const roman = ["I", "II", "III", "IV"];
const bars = "21131221311213112231121312211312";

function AgentIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="5" r="2.4" />
      <circle cx="5" cy="18" r="2.4" />
      <circle cx="19" cy="18" r="2.4" />
      <circle cx="12" cy="13" r="2.2" fill="currentColor" />
      <path d="M12 7.4v3.4M10.3 14.4l-3.4 2.3M13.7 14.4l3.4 2.3" />
    </svg>
  );
}

function TileHead({ n, t }) {
  return (
    <div className="tile__head">
      <span className="tile__n">{n}</span>
      <h3>{t}</h3>
      <span className="tile__go"><Icon name="arrow" size={16} /></span>
    </div>
  );
}

function Barcode() {
  let x = 0;
  return (
    <svg viewBox={`0 0 ${[...bars].reduce((a, b) => a + +b, 0)} 30`} preserveAspectRatio="none" aria-hidden="true">
      {[...bars].map((w, i) => {
        const r = i % 2 ? null : <rect key={i} x={x} width={w} height="30" />;
        x += +w;
        return r;
      })}
    </svg>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const pullquote = manifesto.split(". ")[0] + ".";

  return (
    <>
      <Effects />
      <Nav />

      <main>
        {/* ================= COVER ================= */}
        <section className="cover" id="top">
          <div className="cover__glow" aria-hidden="true" />
          <h1 className="wrap cover__mast" aria-label={`${profile.name}, ${profile.role}`}>
            <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="mast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f3e6c8" />
                  <stop offset="1" stopColor="#b8975f" />
                </linearGradient>
                <linearGradient id="shine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="260" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                  <animateTransform attributeName="gradientTransform" type="translate" values="-300 0;1100 0;1100 0" keyTimes="0;0.4;1" dur="7s" begin="1.6s" repeatCount="indefinite" />
                </linearGradient>
              </defs>
              <text x="0" y="194" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#mast)">EHTASHAM</text>
              <text x="0" y="194" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#shine)" className="cover__shine">EHTASHAM</text>
            </svg>
          </h1>
          <img className="cover__me" src="/me/cutout.webp" width="590" height="1150" alt={profile.name} fetchPriority="high" />

          <div className="wrap cover__lines">
            <div className="cover__col">
              <p className="cline"><small>Exclusive</small>{projects.length} live websites that turn visitors into clients</p>
              <p className="cline"><small>Inside</small>GoHighLevel funnels, Shopify stores &amp; WordPress builds</p>
              <a href="#contact" className="barcode" aria-label="Start a project">
                <Barcode />
                <span>Start a project <Icon name="arrow" size={14} /></span>
              </a>
            </div>
            <div className="cover__col cover__col--r">
              <p className="cline cline--big">Web designer <em>&amp; developer</em></p>
              <p className="cline"><small>Plus</small>How AI makes every build faster</p>
              <a href="#contents" className="cover__open">Open the issue <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <div className="ticker">
          <Marquee items={platforms} speed={0.6} />
        </div>

        {/* ================= EXPERTISE ================= */}
        <section className="wrap section expert" id="expertise">
          <div className="expert__top">
            <header className="reveal">
              <p className="kicker">Expertise</p>
              <h2 className="title">Websites, funnels <em>&amp; AI automation</em></h2>
            </header>
            <p className="expert__lede scrub reveal">{expertiseIntro}</p>
          </div>
          <ol className="expert__grid">
            {expertise.map((e, i) => (
              <li key={e.title} className="reveal">
                <span className="expert__ghost" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="expert__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <ul className="expert__tags">
                  {e.tags.map((t, j) => (
                    <li key={t} style={{ "--t": j }}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* ================= EXPERIENCE ================= */}
        <section className="wrap section" id="experience">
          <header className="sec-head reveal">
            <p className="kicker">Experience</p>
            <h2 className="title">Where I&apos;ve <em>worked</em></h2>
          </header>
          <ol className="career">
            {experience.map((x) => (
              <li key={x.company} className={`career__row reveal${x.current ? " is-current" : ""}`}>
                <div className="career__when">
                  <span className="career__period">{x.period}</span>
                  <span className="career__note">
                    {x.current && <i aria-hidden="true" />}
                    {x.note}
                  </span>
                </div>
                <div className="career__who">
                  <h3>{x.company}</h3>
                  <p>{x.role}</p>
                </div>
                <p className="career__text">{x.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ================= CONTENTS ================= */}
        <section className="wrap section idx" id="contents">
          <div className="idx__head">
            <div className="reveal">
              <p className="kicker">In this issue</p>
              <h2 className="title">What&apos;s <em>inside</em></h2>
            </div>
            <aside className="idx__letter reveal">
              <p>
                Real, live websites I designed and built for businesses across the US: roofing, moving, limousine and
                automotive. Plus the platforms and tools behind them, and how we can build yours.
              </p>
              <p className="idx__sign">{profile.first}</p>
            </aside>
          </div>

          <div className="idx__grid">
            <a href="#work" className="tile tile--work reveal">
              <TileHead n="01" t="The Work" />
              <div className="tile__fan" aria-hidden="true">
                {projects.map((p) => (
                  <img key={p.url} src={p.thumb} alt="" loading="lazy" />
                ))}
              </div>
              <p className="tile__foot"><b data-count={projects.length}>{projects.length}</b> live client websites</p>
            </a>

            <a href="#services" className="tile tile--dir reveal">
              <TileHead n="02" t="The Directory" />
              <div className="tile__logos">
                {platforms.map((p) => (
                  <span key={p.name} title={p.name}><Logo name={p.logo} size={24} /></span>
                ))}
              </div>
              <p className="tile__foot"><b data-count={platforms.length}>{platforms.length}</b> platforms I build on</p>
            </a>

            <a href="#ai" className="tile tile--ai reveal">
              <TileHead n="03" t="Tools of the Trade" />
              <div className="tile__logos tile__logos--sm">
                {aiTools.map((t) => (
                  <span key={t.name} title={t.name}>{t.logo ? <Logo name={t.logo} size={22} /> : <AgentIcon size={22} />}</span>
                ))}
              </div>
              <p className="tile__foot">AI tools &amp; automation</p>
            </a>

            <a href="#about" className="tile tile--profile reveal">
              <TileHead n="04" t="The Profile" />
              <p className="tile__quote">&ldquo;{pullquote}&rdquo;</p>
            </a>

            <a href="#experience" className="tile tile--exp reveal">
              <TileHead n="05" t="Experience" />
              <ul className="tile__jobs">
                {experience.map((x) => (
                  <li key={x.company}>
                    <span className={x.current ? "is-on" : ""} aria-hidden="true" />
                    <strong>{x.company}</strong>
                    <em>{x.current ? "Current" : x.period}</em>
                  </li>
                ))}
              </ul>
            </a>

            <a href="#process" className="tile tile--made reveal">
              <TileHead n="06" t="How It's Made" />
              <ol className="tile__steps">
                {process.map((st, i) => (
                  <li key={st.n}><i>{roman[i]}</i> {st.title}</li>
                ))}
              </ol>
            </a>

            <a href="#contact" className="tile tile--back reveal">
              <TileHead n="07" t="Back Cover" />
              <div className="tile__icons" aria-hidden="true">
                {["mail", "phone", "linkedin", "instagram", "github"].map((n) => (
                  <span key={n}><Icon name={n} size={18} /></span>
                ))}
              </div>
              <p className="tile__foot">Start a project</p>
            </a>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="features" id="work">
          <div className="wrap">
            <header className="sec-head reveal">
              <p className="kicker">Features</p>
              <h2 className="title">The <em>work</em></h2>
              <p className="sec-note">
                Real, live websites for real businesses.<span className="if-hover"> Hover a screen to scroll through the whole site.</span>
              </p>
            </header>
            {projects.map((p, i) => (
              <ProjectCard key={p.url} project={p} index={i} total={projects.length} />
            ))}
          </div>
        </section>

        {/* ================= DIRECTORY ================= */}
        <section className="wrap section" id="services">
          <header className="sec-head reveal">
            <p className="kicker">The Directory</p>
            <h2 className="title">Platforms I <em>build on</em></h2>
            <p className="sec-note">Seven platforms, one goal: a site that brings in clients.<span className="if-hover"> Hover a name to see what I build on it.</span></p>
          </header>
          <Directory items={platforms} />
        </section>

        {/* ================= TOOLS ================= */}
        <section className="wrap section" id="ai">
          <div className="tools reveal">
            <header className="tools__head">
              <p className="kicker">Tools of the Trade</p>
              <h2 className="title">Built faster <em>with AI</em></h2>
            </header>
            <ul>
              {aiTools.map((t) => (
                <li key={t.name}>
                  <span className="tools__logo">
                    {t.logo ? (
                      <Logo name={t.logo} size={28} />
                    ) : (
                      <AgentIcon size={28} />
                    )}
                  </span>
                  <small>{t.tag}</small>
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= PROFILE ================= */}
        <section className="profile" id="about">
          <div className="wrap profile__grid">
            <div className="profile__intro">
              <p className="kicker reveal">The Profile</p>
              <h2 className="title reveal">Meet the <em>designer</em></h2>
              <blockquote className="pull reveal">&ldquo;{pullquote}&rdquo;</blockquote>
            </div>
            <div className="profile__body">
              <dl className="qa">
                {qa.map(([q, a]) => (
                  <div key={q} className="reveal">
                    <dt>{q}</dt>
                    <dd>{a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section className="wrap section" id="process">
          <header className="sec-head reveal">
            <p className="kicker">How It&apos;s Made</p>
            <h2 className="title">From idea <em>to launch</em></h2>
          </header>
          <ol className="made">
            {process.map((s, i) => (
              <li key={s.n} className="reveal">
                <span>{roman[i]}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ================= BACK COVER ================= */}
        <section className="back" id="contact">
          <div className="wrap back__grid">
            <div className="back__left">
              <p className="kicker reveal">Back Cover</p>
              <h2 className="title reveal">Let&apos;s make <em>the next issue</em> together</h2>
              <ul className="back__list reveal">
                <li><a href={`mailto:${profile.email}`}><Icon name="mail" size={20} /> {profile.email}</a></li>
                <li><a href={`https://wa.me/${profile.phoneRaw}`} target="_blank" rel="noopener noreferrer"><Icon name="phone" size={20} /> {profile.phone}</a></li>
                {socials.map((s) => (
                  <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer"><Icon name={s.icon} size={20} /> {s.name}</a></li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <p className="footer__name" aria-hidden="true">Ehtasham Hameed</p>
          <div className="footer__bar">
            <span>© {year} {profile.name}</span>
            <a href="#top">Back to cover ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
