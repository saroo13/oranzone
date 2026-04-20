import { useEffect, useRef, useState } from 'react';
import StoreButtons from './StoreButtons';
import styles from './Hero.module.css';

const TYPED_TEXT = 'Everyday Support & Social Events,';

// Splash(2.8s) + 4 app screens (4.5s each) = total cycle
const SPLASH_MS  = 2800;
const SCREEN_MS  = 4500;
const TOTAL_SCREENS = 4;
const CYCLE_MS   = SPLASH_MS + SCREEN_MS * TOTAL_SCREENS; // ≈20.8s

// Status bar SVGs reused across screens
function StatusBar({ time = '9:41' }) {
  return (
    <div className={styles.statusBar}>
      <span className={styles.statusTime}>{time}</span>
      <div className={styles.statusIcons}>
        <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
          <rect x="0" y="5" width="2" height="4" rx="0.5" fill="currentColor" opacity="0.4"/>
          <rect x="3" y="3" width="2" height="6" rx="0.5" fill="currentColor" opacity="0.6"/>
          <rect x="6" y="1" width="2" height="8" rx="0.5" fill="currentColor" opacity="0.8"/>
          <rect x="9" y="0" width="2" height="9" rx="0.5" fill="currentColor"/>
        </svg>
        <svg width="22" height="11" viewBox="0 0 22 11" fill="currentColor">
          <rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke="currentColor" strokeOpacity="0.35" fill="none"/>
          <rect x="2" y="2" width="13" height="7" rx="1.5" fill="currentColor"/>
          <path d="M20 3.5v4a2 2 0 0 0 0-4Z" fill="currentColor" opacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

// Each nav item: path array + optional extras
const NAV_ITEMS = [
  // Home
  { paths: ['M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z','M9 22V12h6v10'] },
  // Compass / explore
  { paths: ['M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z','M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z'] },
  // People / community
  { paths: ['M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'], extras: [<circle key="c1" cx="9" cy="7" r="4"/>, <path key="p2" d="M23 21v-2a4 4 0 0 0-3-3.87"/>, <path key="p3" d="M16 3.13a4 4 0 0 1 0 7.75"/>] },
  // Shield check
  { paths: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'], extras: [<polyline key="pl" points="9 12 11 14 15 10"/>] },
];
function NAV_ICONS(activeIdx) {
  return NAV_ITEMS.map(({ paths, extras }, i) => (
    <div key={i} className={`${styles.navBtn} ${i === activeIdx ? styles.navBtnActive : ''}`}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths.map((d, j) => <path key={j} d={d} />)}
        {extras}
      </svg>
      {i === activeIdx && <div className={styles.navDot} />}
    </div>
  ));
}

export default function Hero() {
  const typedRef = useRef(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCycle(c => c + 1), CYCLE_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = typedRef.current;
    if (!el) return;
    el.textContent = '';
    let i = 0;
    const interval = setInterval(() => {
      el.textContent += TYPED_TEXT[i];
      i++;
      if (i >= TYPED_TEXT.length) clearInterval(interval);
    }, 55);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`${styles.hero} section`} id="home">
      <div className="container">
        <div className={styles.inner}>

          {/* ── Left: Copy ── */}
          <div>
            <h1 className={styles.title}>
              <span className={`g-text ${styles.typedLine}`} ref={typedRef} />
              <span className={styles.cursor} aria-hidden="true" />
              <br />
              <span className={styles.subLine}>Made Easy.</span>
            </h1>
            <p className={styles.desc}>
              Book trusted and validated companions for daily help, city travel,
              and social events. Designed for actual demands — safe, organised,
              and always human.
            </p>
            <div className={styles.actions}>
              <StoreButtons />
            </div>
            <div className={styles.stats}>
              <div><span className={styles.statNum}>10K+</span><span className={styles.statLabel}>Active Users</span></div>
              <div><span className={styles.statNum}>500+</span><span className={styles.statLabel}>Verified Companions</span></div>
              <div><span className={styles.statNum}>4.9 ★</span><span className={styles.statLabel}>App Rating</span></div>
            </div>
          </div>

          {/* ── Right: iPhone 17 Pro – Cosmic Orange ── */}
          <div className={styles.visual}>
            <div className={styles.phoneGlow} />

            {/* Outer titanium shell */}
            <div className={styles.phone}>

              {/* Side hardware buttons */}
              <div className={styles.btnAction} />      {/* Action button left */}
              <div className={styles.btnVolUp} />       {/* Volume up left */}
              <div className={styles.btnVolDown} />     {/* Volume down left */}
              <div className={styles.btnPower} />       {/* Power right */}

              {/* Screen bezel */}
              <div className={styles.bezel}>
                {/* Dynamic Island */}
                <div className={styles.dynamicIsland} />

                {/* Screen content */}
                <div className={styles.screen} key={cycle}>

                {/* ══ SPLASH ══ */}
                <div className={styles.splash}>

                  {/* ── Ring + logo + toggle icon (centered block) ── */}
                  <div className={styles.splashCenter}>
                    {/* Concentric rings centred on this container */}
                    <div className={`${styles.splashRing} ${styles.r1}`} />
                    <div className={`${styles.splashRing} ${styles.r2}`} />
                    <div className={`${styles.splashRing} ${styles.r3}`} />

                    {/* Heart ↔ Location-pin toggle icon above logo */}
                    <div className={styles.splashIconToggle}>
                      {/* Heart – orange */}
                      <svg className={`${styles.splashTopIcon} ${styles.iconHeart}`}
                           viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                              fill="#F98F11" />
                      </svg>
                      {/* Location pin – green */}
                      <svg className={`${styles.splashTopIcon} ${styles.iconPin}`}
                           viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"
                              fill="#22c55e" />
                      </svg>
                    </div>

                    {/* Logo – centred on the rings */}
                    <div className={styles.splashLogoWrap}>
                      <img src="/Applogo.png" alt="Oranzone" className={styles.splashLogo} />
                      <div className={styles.splashShimmer} />
                    </div>
                  </div>

                  <div className={styles.splashName}>Oranzone</div>
                  <div className={styles.splashTag}>Where moments find company</div>
                  <div className={styles.splashBar}>
                    <div className={styles.splashBarFill} />
                  </div>
                </div>

                {/* ══ SCREEN A — Morning Moments (elderly care, subtle) ══ */}
                <div className={`${styles.appScreen} ${styles.sA}`}>
                  <StatusBar time="7:15" />
                  <div className={styles.appHeader}>
                    <div>
                      <div className={styles.appGreet}>A quiet morning 🌤</div>
                      <div className={styles.appCity}>
                        <svg width="8" height="11" viewBox="0 0 10 13" fill="none"><path d="M5 0C2.79 0 1 1.79 1 4c0 3 4 9 4 9s4-6 4-9c0-2.21-1.79-4-4-4Zm0 5.5A1.5 1.5 0 1 1 5 2.5a1.5 1.5 0 0 1 0 3Z" fill="var(--g1)"/></svg>
                        Connaught Place, Delhi
                      </div>
                    </div>
                    <div className={styles.appAvatarSmall} />
                  </div>

                  {/* mood ring */}
                  <div className={styles.moodBanner}>
                    <div className={styles.moodIcon}>☀️</div>
                    <div>
                      <div className={styles.moodTitle}>Peaceful &amp; Unhurried</div>
                      <div className={styles.moodSub}>Perfect for a morning outing</div>
                    </div>
                    <div className={styles.moodScore}>8.4</div>
                  </div>

                  <div className={styles.appLabel}>Suggested for today</div>
                  <div className={styles.appCard} style={{'--ci':0}}>
                    <div className={styles.appCardIcon} data-color="warm">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/></svg>
                    </div>
                    <div className={styles.appCardInfo}>
                      <div className={styles.appCardName}>Morning Garden Walk</div>
                      <div className={styles.appCardSub}>Lodi Garden · 6:30 AM</div>
                      <div className={styles.moodTags}><span className={styles.moodTag}>Calm</span><span className={styles.moodTag}>Outdoors</span></div>
                    </div>
                    <div className={styles.appCardArrow}>›</div>
                  </div>
                  <div className={styles.appCard} style={{'--ci':1}}>
                    <div className={styles.appCardIcon} data-color="warm">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 2h13l4 4v16H3z"/><path d="M7 2v4h8"/><path d="M7 13h8M7 17h5"/></svg>
                    </div>
                    <div className={styles.appCardInfo}>
                      <div className={styles.appCardName}>Clinic Visit</div>
                      <div className={styles.appCardSub}>AIIMS · 10:00 AM</div>
                      <div className={styles.moodTags}><span className={styles.moodTag}>Assisted</span><span className={styles.moodTag}>Caring</span></div>
                    </div>
                    <div className={styles.appCardArrow}>›</div>
                  </div>

                  <div className={styles.appPopup} style={{'--pd':'4.6s'}}>
                    <div className={styles.popupDot} />
                    <div><div className={styles.popupTitle}>Your 7 AM slot is ready</div><div className={styles.popupSub}>Someone's looking forward to it</div></div>
                  </div>
                  <div className={styles.appNav}>{NAV_ICONS(0)}</div>
                </div>

                {/* ══ SCREEN B — Tonight's Scene (events, curiosity) ══ */}
                <div className={`${styles.appScreen} ${styles.sB}`}>
                  <StatusBar time="8:47" />
                  <div className={styles.nightBanner}>
                    <div className={styles.nightBannerGlow} />
                    <div className={styles.nightBannerText}>
                      <div className={styles.nightTitle}>Tonight looks good 🌆</div>
                      <div className={styles.nightSub}>3 experiences opening near you</div>
                    </div>
                    <div className={styles.nightBadge}>Fri</div>
                  </div>

                  <div className={styles.appLabel}>In your city this evening</div>
                  <div className={styles.eventCard} style={{'--ci':0}}>
                    <div className={styles.eventCardLeft}>
                      <div className={styles.eventTime}>8 PM</div>
                      <div className={styles.eventTimeLine} />
                    </div>
                    <div className={styles.eventCardBody}>
                      <div className={styles.eventName}>Rooftop Gathering</div>
                      <div className={styles.eventPlace}>Hauz Khas Village</div>
                      <div className={styles.moodTags}><span className={styles.moodTag}>Vibrant</span><span className={styles.moodTag}>Social</span></div>
                    </div>
                    <div className={styles.eventSpots}>4 left</div>
                  </div>
                  <div className={styles.eventCard} style={{'--ci':1}}>
                    <div className={styles.eventCardLeft}>
                      <div className={styles.eventTime}>9 PM</div>
                      <div className={styles.eventTimeLine} />
                    </div>
                    <div className={styles.eventCardBody}>
                      <div className={styles.eventName}>Cultural Evening</div>
                      <div className={styles.eventPlace}>India Gate Lawns</div>
                      <div className={styles.moodTags}><span className={styles.moodTag}>Festive</span><span className={styles.moodTag}>Together</span></div>
                    </div>
                    <div className={styles.eventSpots}>7 left</div>
                  </div>
                  <div className={styles.eventCard} style={{'--ci':2}}>
                    <div className={styles.eventCardLeft}>
                      <div className={styles.eventTime}>10 PM</div>
                    </div>
                    <div className={styles.eventCardBody}>
                      <div className={styles.eventName}>Jazz &amp; Conversations</div>
                      <div className={styles.eventPlace}>Khan Market Terrace</div>
                      <div className={styles.moodTags}><span className={styles.moodTag}>Chill</span><span className={styles.moodTag}>Music</span></div>
                    </div>
                    <div className={styles.eventSpots}>2 left</div>
                  </div>

                  <div className={styles.appPopup} style={{'--pd':'4.6s'}}>
                    <div className={styles.popupDot} style={{background:'#a78bfa'}} />
                    <div><div className={styles.popupTitle}>Rooftop spot saved ✨</div><div className={styles.popupSub}>Your evening is coming together</div></div>
                  </div>
                  <div className={styles.appNav}>{NAV_ICONS(1)}</div>
                </div>

                {/* ══ SCREEN C — Who's Around? (discovery, trust) ══ */}
                <div className={`${styles.appScreen} ${styles.sC}`}>
                  <StatusBar time="11:20" />
                  <div className={styles.appHeader}>
                    <div>
                      <div className={styles.appGreet}>People nearby 📍</div>
                      <div className={styles.appCity}>
                        <svg width="8" height="11" viewBox="0 0 10 13" fill="none"><path d="M5 0C2.79 0 1 1.79 1 4c0 3 4 9 4 9s4-6 4-9c0-2.21-1.79-4-4-4Zm0 5.5A1.5 1.5 0 1 1 5 2.5a1.5 1.5 0 0 1 0 3Z" fill="var(--g1)"/></svg>
                        South Delhi
                      </div>
                    </div>
                    <div className={styles.filterPill}>Within 3 km</div>
                  </div>

                  {/* radar */}
                  <div className={styles.radar}>
                    <div className={`${styles.radarRing} ${styles.rr1}`} />
                    <div className={`${styles.radarRing} ${styles.rr2}`} />
                    <div className={`${styles.radarRing} ${styles.rr3}`} />
                    <div className={styles.radarSweep} />
                    {/* Center dot = you */}
                    <div className={styles.radarCenter} />
                    <div className={styles.radarCenterRipple} />
                    {/* Location pin 1 */}
                    <div className={`${styles.radarPin} ${styles.rp1}`}>
                      <div className={styles.radarPinRipple} />
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="#22c55e"/>
                      </svg>
                    </div>
                    {/* Location pin 2 */}
                    <div className={`${styles.radarPin} ${styles.rp2}`}>
                      <div className={styles.radarPinRipple} />
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="#22c55e"/>
                      </svg>
                    </div>
                    {/* Location pin 3 — orange accent */}
                    <div className={`${styles.radarPin} ${styles.rp3}`}>
                      <div className={styles.radarPinRipple} style={{borderColor:'rgba(249,143,17,0.6)'}} />
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="var(--g1)"/>
                      </svg>
                    </div>
                  </div>

                  <div className={styles.nearRow}>
                    <div className={styles.nearChip}><div className={styles.nearDot} />Ananya · 1.2 km</div>
                    <div className={styles.nearChip}><div className={styles.nearDot} style={{background:'#60a5fa'}} />Vikram · 2.4 km</div>
                  </div>

                  <div className={styles.trustStrip}>
                    <div className={styles.trustItem}><span>🛡️</span> ID Verified</div>
                    <div className={styles.trustItem}><span>⭐</span> 4.9 Rated</div>
                    <div className={styles.trustItem}><span>📍</span> Live Track</div>
                  </div>

                  <div className={styles.appPopup} style={{'--pd':'4.6s'}}>
                    <div className={styles.popupDot} style={{background:'#60a5fa'}} />
                    <div><div className={styles.popupTitle}>Ananya is 1.2 km away</div><div className={styles.popupSub}>Available in the next hour</div></div>
                  </div>
                  <div className={styles.appNav}>{NAV_ICONS(2)}</div>
                </div>

                {/* ══ SCREEN D — Your Circle (warmth, rating reveal) ══ */}
                <div className={`${styles.appScreen} ${styles.sD}`}>
                  <StatusBar time="6:55" />
                  <div className={styles.appHeader}>
                    <div>
                      <div className={styles.appGreet}>Moments that matter 💛</div>
                      <div className={styles.appCity}>
                        <svg width="8" height="11" viewBox="0 0 10 13" fill="none"><path d="M5 0C2.79 0 1 1.79 1 4c0 3 4 9 4 9s4-6 4-9c0-2.21-1.79-4-4-4Zm0 5.5A1.5 1.5 0 1 1 5 2.5a1.5 1.5 0 0 1 0 3Z" fill="var(--g1)"/></svg>
                        Dwarka, Delhi
                      </div>
                    </div>
                    <div className={styles.appAvatarSmall} />
                  </div>

                  <div className={styles.circleCard}>
                    <div className={styles.circleAvatar} />
                    <div className={styles.circleInfo}>
                      <div className={styles.circleName}>Meena, 67</div>
                      <div className={styles.circleSub}>Walked 2.4 km · Sector 14 Park</div>
                      <div className={styles.circleStars}>★★★★★ <span className={styles.circleRating}>5.0</span></div>
                    </div>
                    <div className={styles.circleCheck}>✓</div>
                  </div>

                  <div className={styles.memoryStrip}>
                    <div className={styles.memoryDot} />
                    <div className={styles.memoryLine} />
                    <div className={styles.memoryDot} />
                    <div className={styles.memoryLine} />
                    <div className={styles.memoryDot} />
                  </div>
                  <div className={styles.memoryLabels}>
                    <span>Mar 12</span><span>Apr 2</span><span>Today</span>
                  </div>

                  <div className={styles.appLabel} style={{marginTop:'6px'}}>Upcoming</div>
                  <div className={styles.appCard} style={{'--ci':0}}>
                    <div className={styles.appCardIcon} data-color="warm">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    </div>
                    <div className={styles.appCardInfo}>
                      <div className={styles.appCardName}>Sunday Garden Time</div>
                      <div className={styles.appCardSub}>Apr 20 · 7:00 AM · Sector 9 Park</div>
                      <div className={styles.moodTags}><span className={styles.moodTag}>Recurring</span><span className={styles.moodTag}>Favourite</span></div>
                    </div>
                    <div className={styles.appCardArrow}>›</div>
                  </div>

                  <div className={styles.appPopup} style={{'--pd':'4.6s'}}>
                    <div className={styles.popupDot} style={{background:'#f59e0b'}} />
                    <div><div className={styles.popupTitle}>Sunday is confirmed 🌿</div><div className={styles.popupSub}>Same time, same warmth</div></div>
                  </div>
                  <div className={styles.appNav}>{NAV_ICONS(0)}</div>
                </div>{/* /sD */}

                </div>{/* /screen */}
              </div>{/* /bezel */}
            </div>{/* /phone */}

          </div>

        </div>
      </div>
    </section>
  );
}
