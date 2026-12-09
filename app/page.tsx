import type { Metadata } from 'next';
import { IosNote, PlayLink } from './LandingClient';

export const metadata: Metadata = {
  metadataBase: new URL('https://katolikupido.com'),
  title: 'Katolikupido: Catholic dating app for Filipino singles',
  description:
    'Love rooted in faith. Meet Catholic singles in the Philippines who share your faith, your values and your diocese. Free on Google Play for Android. 18+ only.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Katolikupido: Love rooted in faith',
    description:
      'The dating app for Filipino Catholics. Meet singles who share your faith. Free on Google Play.',
    url: 'https://katolikupido.com',
    siteName: 'Katolikupido',
    type: 'website',
    images: [{ url: '/landing/og.jpg', width: 1200, height: 630, alt: 'Katolikupido, love rooted in faith' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Katolikupido: Love rooted in faith',
    description: 'The dating app for Filipino Catholics. Free on Google Play.',
    images: ['/landing/og.jpg'],
  },
};

const FONTS =
  'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Playfair+Display:ital,wght@0,600;0,700;1,500&display=swap';

const css = `
html,body{margin:0;background:#0D0508}
.kp{--ink:#0D0508;--wine:#3a0e15;--red:#8B1A1A;--red-lit:#D04A4A;--gold:#C9A84C;--gold-soft:#E6D29B;
  --cream:#FDF6EC;--sand:#F3E6D2;--text:#2E1B18;--muted:#CDB9B2;
  font-family:'Lato',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:17px;line-height:1.65;
  color:var(--cream);background:var(--ink);-webkit-font-smoothing:antialiased}
.kp *,.kp *::before,.kp *::after{box-sizing:border-box}
.kp h1,.kp h2,.kp h3,.kp p,.kp ul,.kp figure{margin:0;padding:0}
.kp ul{list-style:none}
.kp img{display:block;max-width:100%;height:auto}
.kp a{color:inherit}
.kp .wrap{width:min(100% - 2.5rem,1120px);margin-inline:auto}
.kp h1,.kp h2,.kp h3{font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-weight:700;letter-spacing:-.01em}

/* hero */
.kp .hero{background:radial-gradient(ellipse 70% 60% at 78% 28%,#4b121a 0%,#240a0f 48%,var(--ink) 82%);padding:1.5rem 0 4.5rem;overflow:hidden}
.kp .mark{display:inline-flex;align-items:baseline;gap:.55rem;font-family:'Playfair Display',Georgia,serif;font-weight:700;font-size:1.5rem;color:var(--cream);letter-spacing:-.01em}
.kp .mark i{font-style:normal;color:var(--gold);font-size:1.25rem}
.kp .mark b{font-weight:700;color:var(--red-lit)}
.kp .hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:3.5rem;align-items:center;margin-top:3.5rem}
.kp h1{font-size:clamp(2.9rem,7.4vw,5rem);line-height:1.02;font-weight:700}
.kp .lede{margin-top:1.5rem;font-size:1.25rem;line-height:1.55;max-width:30ch;color:var(--cream)}
.kp .tagalog{margin-top:.9rem;max-width:36ch;font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:500;font-size:1.05rem;line-height:1.5;color:var(--gold-soft)}
.kp .cta-row{display:flex;flex-wrap:wrap;align-items:center;gap:1.75rem;margin-top:2.25rem}
.kp .btn{display:inline-flex;align-items:center;gap:.7rem;min-height:56px;padding:.95rem 1.75rem;border-radius:999px;background:var(--gold);color:var(--ink);font-weight:700;font-size:1.125rem;line-height:1.2;text-decoration:none;box-shadow:0 10px 28px rgba(201,168,76,.22);transition:background-color .15s,transform .15s}
.kp .btn:hover{background:#DABB62}
.kp .btn:active{transform:translateY(1px)}
.kp .btn:focus-visible{outline:3px solid var(--cream);outline-offset:3px}
.kp .btn svg{width:1.15em;height:1.15em;flex:none}
.kp .fine{margin-top:1.25rem;font-size:.95rem;color:var(--muted);max-width:52ch}
.kp .kp-ios{margin-top:1rem;padding:.85rem 1rem;border:1px solid rgba(201,168,76,.55);border-radius:12px;color:var(--gold-soft);font-size:.98rem;max-width:44ch}
.kp .kp-ios[hidden]{display:none}
.kp .qr{display:none;align-items:center;gap:1rem}
.kp .qr .tile{background:#fff;padding:6px;border-radius:12px;line-height:0}
.kp .qr img{width:128px;height:128px}
.kp .qr figcaption{max-width:11ch;font-size:.92rem;line-height:1.4;color:var(--muted)}

/* church-window art */
.kp .art{position:relative;width:min(100%,430px);aspect-ratio:430/540;margin-inline:auto;animation:kp-rise .8s cubic-bezier(.2,.7,.2,1) both}
.kp .win{position:absolute;left:0;top:0;width:72%;height:100%;border:1.5px solid var(--gold);border-radius:999px 999px 0 0;outline:1px solid rgba(201,168,76,.4);outline-offset:9px;background:linear-gradient(180deg,#32101a 0%,#14060a 70%);overflow:hidden}
.kp .win .cross{position:absolute;left:50%;top:5.5%;transform:translateX(-50%);color:var(--gold);font-family:'Playfair Display',Georgia,serif;font-size:1.9rem;line-height:1}
.kp .win img{position:absolute;left:7%;top:19%;width:76%}
.kp .art .second{position:absolute;right:0;bottom:-2%;width:44%;border-radius:12%/6.5%;box-shadow:0 26px 54px rgba(0,0,0,.6)}
@keyframes kp-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}

/* features */
.kp .features{background:var(--cream);color:var(--text);padding:5.5rem 0 5rem}
.kp .features h2{font-size:clamp(2rem,4.4vw,3rem);line-height:1.1;color:var(--red);max-width:18ch}
.kp .feature-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.75rem;margin-top:3.25rem}
.kp .feature{border-top:2px solid var(--gold);padding-top:1.35rem}
.kp .feature h3{font-size:1.45rem;line-height:1.2;color:var(--red)}
.kp .feature p{margin-top:.7rem;max-width:34ch}

/* safety */
.kp .safety{background:var(--sand);color:var(--text);padding:4.5rem 0}
.kp .safety-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:3.5rem;align-items:start}
.kp .safety h2{font-size:clamp(1.9rem,4vw,2.6rem);line-height:1.12;color:var(--red)}
.kp .safety ul li{padding:1rem 0;border-bottom:1px solid rgba(139,26,26,.22)}
.kp .safety ul li:first-child{padding-top:0}
.kp .safety ul li:last-child{border-bottom:0}
.kp .safety ul strong{font-weight:700}
.kp .safety .more{display:inline-block;margin-top:1.5rem;color:var(--red);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.kp .safety .more:focus-visible,.kp .foot a:focus-visible{outline:3px solid var(--gold);outline-offset:3px;border-radius:4px}

/* closing call */
.kp .closing{background:var(--red);padding:4.75rem 0}
.kp .closing-grid{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2.5rem}
.kp .closing h2{font-size:clamp(2rem,4.6vw,3.1rem);line-height:1.1;max-width:16ch;color:var(--cream)}
.kp .closing .cta-row{margin-top:0}
.kp .closing .qr figcaption{color:#F0D9D2}

/* footer */
.kp .foot{padding:2.75rem 0 3.25rem;font-size:.92rem;color:var(--muted)}
.kp .foot nav{display:flex;flex-wrap:wrap;gap:.5rem 1.75rem;margin-bottom:1.25rem}
.kp .foot nav a{color:var(--cream);text-decoration:none;border-bottom:1px solid rgba(201,168,76,.5)}
.kp .foot p+p{margin-top:.5rem}
.kp .foot p{max-width:70ch}

@media (min-width:900px){.kp .qr{display:flex}}
@media (max-width:899px){
  .kp .hero-grid{grid-template-columns:1fr;gap:3rem;margin-top:2.5rem}
  .kp .art{width:min(100%,380px)}
  .kp .hero{padding-bottom:3.5rem}
}
@media (max-width:759px){
  .kp .feature-grid{grid-template-columns:1fr;gap:2rem;margin-top:2.25rem}
  .kp .features{padding:4rem 0}
  .kp .safety{padding:3.5rem 0}
  .kp .safety-grid{grid-template-columns:1fr;gap:1.75rem}
  .kp .closing{padding:3.5rem 0}
  .kp .btn{width:100%;justify-content:center}
  .kp .cta-row{gap:1rem}
}
@media (prefers-reduced-motion:reduce){.kp .art{animation:none}.kp .btn{transition:none}}
`;

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M5.2 2.6c-.4.3-.6.8-.6 1.4v16c0 .6.2 1.1.6 1.4l9.4-9.4L5.2 2.6zm10.9 8.1 2.6-2.6-11-6.2 8.4 8.8zM18.7 9.5l-2.6 2.5 2.6 2.5 2.9-1.6c.9-.5.9-1.9 0-2.4L18.7 9.5zM7.7 22.1l11-6.2-2.6-2.6-8.4 8.8z" />
    </svg>
  );
}

function Qr({ label }: { label: string }) {
  return (
    <figure className="qr">
      <div className="tile">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/landing/qr-play.svg" width={128} height={128} alt="QR code that opens Katolikupido on Google Play" />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <link rel="stylesheet" href={FONTS} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="kp">
        <header className="hero">
          <div className="wrap">
            <span className="mark">
              <i aria-hidden="true">✝</i>
              <span>
                Katoli<b>kupido</b>
              </span>
            </span>

            <div className="hero-grid">
              <div>
                <h1>Love rooted in faith.</h1>
                <p className="lede">
                  The dating app for Filipino Catholics. Meet singles who share your faith, your values and your diocese.
                </p>
                <p className="tagalog">
                  Para sa mga Pilipinong Katoliko na naghahanap ng pag-ibig na nakaugat sa pananampalataya.
                </p>

                <div className="cta-row">
                  <PlayLink medium="button" className="btn">
                    <PlayIcon />
                    Get it on Google Play
                  </PlayLink>
                  <Qr label="Scan with your Android phone" />
                </div>
                <p className="fine">Free to download. All features are free right now. For adults 18 and older.</p>
                <IosNote />
              </div>

              <div className="art">
                <div className="win">
                  <span className="cross" aria-hidden="true">✝</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/landing/phone-discover.webp" width={520} height={943} alt="Katolikupido Discover screen showing a profile with diocese, age and a heart, star and pass button" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="second" src="/landing/phone-match.webp" width={520} height={913} alt="Katolikupido match screen: It's a Super Match" loading="lazy" />
              </div>
            </div>
          </div>
        </header>

        <section className="features" aria-labelledby="why">
          <div className="wrap">
            <h2 id="why">A dating app that starts with your faith.</h2>
            <div className="feature-grid">
              <div className="feature">
                <h3>Meet people who share your faith</h3>
                <p>Answer a short faith quiz once. Each profile shows how closely their answers match yours.</p>
              </div>
              <div className="feature">
                <h3>Matches that feel like a blessing</h3>
                <p>Send a heart to someone you like, or a star to stand out. When you both like each other, you can chat.</p>
              </div>
              <div className="feature">
                <h3>Find Catholics in your diocese</h3>
                <p>Every profile shows a diocese, and the Diocese Leaderboard shows where the community is growing.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="safety" aria-labelledby="safe">
          <div className="wrap safety-grid">
            <h2 id="safe">A respectful space for Catholic singles.</h2>
            <div>
              <ul>
                <li>
                  <strong>Adults only.</strong> You must be 18 or older to join.
                </li>
                <li>
                  <strong>Report or block</strong> any profile from inside the app.
                </li>
                <li>
                  <strong>Every report is reviewed</strong> by the Katolikupido team.
                </li>
              </ul>
              <a className="more" href="/child-safety">Read our child safety standards</a>
            </div>
          </div>
        </section>

        <section className="closing" aria-labelledby="go">
          <div className="wrap closing-grid">
            <h2 id="go">Ready to meet someone who shares your faith?</h2>
            <div className="cta-row">
              <PlayLink medium="button_footer" className="btn">
                <PlayIcon />
                Get it on Google Play
              </PlayLink>
              <Qr label="Scan with your Android phone" />
            </div>
          </div>
        </section>

        <footer className="foot">
          <div className="wrap">
            <nav aria-label="Legal">
              <a href="/privacy">Privacy policy</a>
              <a href="/terms">Terms of use</a>
              <a href="/child-safety">Child safety standards</a>
            </nav>
            <p>Katolikupido is an independent app. It is not affiliated with or endorsed by the Catholic Church or any diocese.</p>
            <p>© 2026 Katolikupido. Google Play is a trademark of Google LLC.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
