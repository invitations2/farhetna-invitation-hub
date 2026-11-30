import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/golden-calla.indexhtml-25d10ddb119d9edf.css?raw";

export const Route = createFileRoute("/golden-calla_/indexhtml-25d10ddb119d9edf")({
  head: () => ({ meta: [{ title: "Fahad \u0026 Mahra · Wedding Invitation" }] }),
  staticData: { importedDocument: { html: { "dir": "ltr", "lang": "en" }, body: { "className": "locked" } } },
  component: Index,
});

function Index() {
  const [activeSlide0, setActiveSlide0] = useState(0);
  const carouselContent0 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<div className="kick rv in">Our moments</div>
<div className="scr rv d1 in">Captured Love</div>
<div className="slider rv d2 in">
  <div className="slides" id="slides" dir="ltr">
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/d69f0935e9516c80.webp" />
      </div>
    </div>
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/d0685ba312784434.webp" />
      </div>
    </div>
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/bff2ada182b25ddf.webp" />
      </div>
    </div>
  </div>
  <button className="arw p" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 3) % 3); }} id="prev" type="button" aria-label="Previous">‹</button>
  <button className="arw n" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 3) % 3); }} id="next" type="button" aria-label="Next">›</button>
</div>
<div className="dots" id="sdots">
  <i className="on" />
  <i />
  <i />
</div>
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<div className="kick rv in">Our moments</div>
<div className="scr rv d1 in">Captured Love</div>
<div className="slider rv d2 in">
  <div className="slides" id="slides" dir="ltr" data-site-import-scroll-position="[0.5,0]">
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/d69f0935e9516c80.webp" />
      </div>
    </div>
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/d0685ba312784434.webp" />
      </div>
    </div>
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/bff2ada182b25ddf.webp" />
      </div>
    </div>
  </div>
  <button className="arw p" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 3) % 3); }} id="prev" type="button" aria-label="Previous">‹</button>
  <button className="arw n" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 3) % 3); }} id="next" type="button" aria-label="Next">›</button>
</div>
<div className="dots" id="sdots">
  <i />
  <i className="on" />
  <i />
</div>
</Fragment>}
{activeSlide0 === 2 && <Fragment key={2}>
<div className="kick rv in">Our moments</div>
<div className="scr rv d1 in">Captured Love</div>
<div className="slider rv d2 in">
  <div className="slides" id="slides" dir="ltr" data-site-import-scroll-position="[1,0]">
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/d69f0935e9516c80.webp" />
      </div>
    </div>
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/d0685ba312784434.webp" />
      </div>
    </div>
    <div className="sl">
      <div>
        <img alt="" loading="lazy" src="/site-assets/bff2ada182b25ddf.webp" />
      </div>
    </div>
  </div>
  <button className="arw p" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 3) % 3); }} id="prev" type="button" aria-label="Previous">‹</button>
  <button className="arw n" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 3) % 3); }} id="next" type="button" aria-label="Next">›</button>
</div>
<div className="dots" id="sdots">
  <i />
  <i />
  <i className="on" />
</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
      <button className="cursor-pointer h-[44px] right-[14px] top-[max(14px,env(safe-area-inset-top))] w-[44px]" id="lg" type="button" aria-label="اللغة / Language">ع</button>
      <button className="off [box-shadow:0_4px_14px_rgba(120,90,40,.2)] cursor-pointer grid h-[48px] place-items-center right-[16px] w-[48px]" id="mu" type="button" aria-label="Music">
        <svg className="pa h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
        <svg className="pl h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </button>
      <div className="flag top-[max(14px,env(safe-area-inset-top))]" id="demoFlag">Demo</div>
      <audio id="bgm" loop preload="none" />
      <div className="cursor-pointer [perspective:1600px]" id="gate" role="button" tabIndex={0} aria-label="Tap the seal to open">
        <div className="door l [box-shadow:0_0_22px_rgba(90,60,30,.18)] top-0 w-1/2" />
        <div className="door r [box-shadow:0_0_22px_rgba(90,60,30,.18)] right-0 top-0 w-1/2" />
        <div className="gseal aspect-[500/487] top-1/2 w-[min(28vw,128px)]">
          <img className="block h-full w-full [filter:drop-shadow(0_6px_10px_rgba(90,60,20,.4))]" src="/site-assets/ef0fc93055d27209.webp" alt="" />
          <span className="items-center flex justify-center whitespace-nowrap [direction:ltr] [text-shadow:0_1px_0_rgba(255,236,190,.7),0_-1px_0_rgba(80,50,10,.5)]" id="ini">F&amp;M</span>
        </div>
        <div className="gtap right-0 text-center top-[calc(50%_+_min(15vw,70px)_+_10px)] [text-shadow:0_0_8px_rgba(255,248,235,.95),0_1px_0_#fff]">Tap the seal to open</div>
      </div>
      <main className="max-w-[520px] overflow-hidden" id="main" aria-hidden="true">
        <section className="min-h-svh" id="hero"><img className="cn tr right-[-14px] top-[-6px] w-[min(48vw,230px)]" src="/site-assets/576a59689c6b4d9d.webp" alt="" /><img className="cn bl w-[min(48vw,230px)]" src="/site-assets/00498685861f9296.webp" alt="" /><div className="frame rv in aspect-[674/900] w-[min(62vw,270px)]"><div className="ph right-[18.5%] top-[21.4%] [filter:grayscale(1)_contrast(1.05)]" style={{ backgroundImage: "url(\"/site-assets/d69f0935e9516c80.webp\")" }} id="heroPh" /><img className="h-full w-full [filter:drop-shadow(0_8px_14px_rgba(90,60,20,.3))]" src="/site-assets/bf56ce8cd0595731.webp" alt="" /></div><div className="inv rv d1 in uppercase">You are invited<br />to celebrate our wedding</div><div className="names rv d1 in whitespace-nowrap" id="names"><span>Fahad</span><i className="align-middle">♡</i><span>Mahra</span></div><svg className="orn rv d2 in block h-[22px] w-[150px]" viewBox="0 0 150 22" fill="none" stroke="currentColor" strokeWidth="1"><path d="M6 11h52M92 11h52" /><path d="M75 3c4 4 4 12 0 16-4-4-4-12 0-16z" fill="currentColor" fillOpacity=".3" /><path d="M60 11c5-5 10-5 15 0-5 5-10 5-15 0zm30 0c-5-5-10-5-15 0 5 5 10 5 15 0z" /><circle cx="54" cy="11" r="1.6" fill="currentColor" /><circle cx="96" cy="11" r="1.6" fill="currentColor" /></svg><div className="when rv d2 in uppercase" id="when"><div>Saturday · 5 December 2026</div><small className="block">at · 7:30 PM</small></div><div className="vsmall rv d3 in uppercase" id="vsmall"><div>Al Yasmine Hall</div><small className="block">New Cairo, Egypt</small></div></section>
        <section id="count">
          <div className="kick rv in">Counting down</div>
          <div className="scr rv d1 in">To Our Forever</div>
          <div className="cd rv d2 in flex gap-[8px] justify-center [direction:ltr]" id="cd">
            <div className="[box-shadow:inset_0_0_0_3px_rgba(255,252,246,.6),inset_0_0_0_4px_rgba(176,138,74,.25)] w-[70px]">
              <b className="block" id="cdD">5</b>
              <span className="uppercase">Days</span>
            </div>
            <div className="[box-shadow:inset_0_0_0_3px_rgba(255,252,246,.6),inset_0_0_0_4px_rgba(176,138,74,.25)] w-[70px]">
              <b className="block" id="cdH">09</b>
              <span className="uppercase">Hours</span>
            </div>
            <div className="[box-shadow:inset_0_0_0_3px_rgba(255,252,246,.6),inset_0_0_0_4px_rgba(176,138,74,.25)] w-[70px]">
              <b className="block" id="cdM">46</b>
              <span className="uppercase">Minutes</span>
            </div>
            <div className="[box-shadow:inset_0_0_0_3px_rgba(255,252,246,.6),inset_0_0_0_4px_rgba(176,138,74,.25)] w-[70px]">
              <b className="block" id="cdS">05</b>
              <span className="uppercase">Seconds</span>
            </div>
          </div>
          <div className="cd-done hidden!" id="cdDone">Today is the day</div>
          <button className="gbtn rv d3 in items-center cursor-pointer inline-flex gap-[8px] min-h-[42px] no-underline uppercase" id="ics" type="button">
            <svg className="h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <rect x="3.5" y="5" width="17" height="15" rx="1.5" />
              <path d="M3.5 10h17M8 3v4M16 3v4" />
            </svg>
            <span>Add to calendar</span>
          </button>
        </section>
        <section id="families">
          <svg className="orn rv in block h-[22px] w-[150px]" viewBox="0 0 150 22" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M6 11h52M92 11h52" />
            <path d="M75 3c4 4 4 12 0 16-4-4-4-12 0-16z" fill="currentColor" fillOpacity=".3" />
            <path d="M60 11c5-5 10-5 15 0-5 5-10 5-15 0zm30 0c-5-5-10-5-15 0 5 5 10 5 15 0z" />
          </svg>
          <div className="kick rv in">With the blessing of our families</div>
          <div className="fam rv d1 in items-center grid gap-[6px] grid-cols-[1fr_auto_1fr]">
            <div className="c">
              <small className="block uppercase">The groom’s family</small>
              <b className="block" id="pG">Khalifa</b>
              <small className="block uppercase">The groom</small>
              <b className="cp block" id="gN">Fahad</b>
            </div>
            <div className="amp">&amp;</div>
            <div className="c">
              <small className="block uppercase">The bride’s family</small>
              <b className="block" id="pB">Ariam</b>
              <small className="block uppercase">The bride</small>
              <b className="cp block" id="bN">Mahra</b>
            </div>
          </div>
          <p className="req rv d2 in">request the pleasure of your company<br />at the wedding of their children</p>
        </section>
        <ImportedSection />
        <section id="moments" data-site-import-carousel-root="0">{carouselContent0}</section>
        <ImportedSection2 />
        <ImportedSection3 />
        <footer className="text-center">
          <a href="/">💌 Design yours with Farhetna</a>
        </footer>
      </main>
      <a className="items-center [box-shadow:rgba(0,0,0,0.35)_0px_6px_16px_-6px,rgba(85,104,74,0.25)_0px_0px_0px_1px_inset] flex gap-[4px] h-[38px] no-underline [backdrop-filter:blur(6px)] [direction:rtl]" style={{ transform: "translateY(0px)", opacity: "1" }} aria-label="Back to designs" href="/indexhtml-213456c5dc963e03#designs" id="fhBack">
        <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
        <span>Designs</span>
      </a>
      <button className="on [box-shadow:rgba(0,0,0,0.25)_0px_6px_16px] cursor-pointer grid h-[42px] place-items-center right-[max(12px,env(safe-area-inset-right))] w-[42px] [backdrop-filter:blur(8px)]" id="fhShare" type="button" aria-label="Share">
        <svg className="fill-none h-[20px] stroke-current w-[20px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 15V3.5M7.5 8 12 3.5 16.5 8" />
          <path d="M7 11H5.5v9.5h13V11H17" />
        </svg>
      </button>

    </>
  );
}

function ImportedSection() {
  return (
    <section id="day">
      <svg className="orn rv in block h-[22px] w-[150px]" viewBox="0 0 150 22" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M6 11h52M92 11h52" />
        <path d="M75 3c4 4 4 12 0 16-4-4-4-12 0-16z" fill="currentColor" fillOpacity=".3" />
        <path d="M60 11c5-5 10-5 15 0-5 5-10 5-15 0zm30 0c-5-5-10-5-15 0 5 5 10 5 15 0z" />
      </svg>
      <div className="kick rv in">The celebration</div>
      <div className="scr rv d1 in">Wedding Day</div>
      <div className="tl max-w-[320px] text-start" id="tl">
        <div className="ti rv in items-center flex gap-[16px]">
          <div className="ic grid flex-none h-[44px] place-items-center w-[44px]">
            <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 3h6l-.8 7a2.2 2.2 0 0 1-4.4 0z" />
              <path d="M12 12v8M9 20h6" />
            </svg>
          </div>
          <div>
            <div className="t">7:30 PM</div>
            <div className="l">Guests Arrival</div>
            <div className="a">وصول المعازيم</div>
          </div>
        </div>
        <div className="ti rv d1 in items-center flex gap-[16px]">
          <div className="ic grid flex-none h-[44px] place-items-center w-[44px]">
            <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="14" r="5" />
              <circle cx="15" cy="14" r="5" />
              <path d="m10.5 5 1.5-2 1.5 2-1.5 2z" />
            </svg>
          </div>
          <div>
            <div className="t">8:30 PM</div>
            <div className="l">The Couple's Entrance</div>
            <div className="a">دخول العرسان</div>
          </div>
        </div>
        <div className="ti rv in items-center flex gap-[16px]">
          <div className="ic grid flex-none h-[44px] place-items-center w-[44px]">
            <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="6" />
              <circle cx="12" cy="12" r="3.5" />
              <path d="M3 5v5a1.5 1.5 0 0 0 3 0V5M4.5 10v9M21 19V5c-1.5.8-2.3 3-2.3 6H21" />
            </svg>
          </div>
          <div>
            <div className="t">9:30 PM</div>
            <div className="l">Dinner</div>
            <div className="a">العشاء</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection2() {
  return (
    <section id="venue">
      <svg className="orn rv in block h-[22px] w-[150px]" viewBox="0 0 150 22" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M6 11h52M92 11h52" />
        <path d="M75 3c4 4 4 12 0 16-4-4-4-12 0-16z" fill="currentColor" fillOpacity=".3" />
        <path d="M60 11c5-5 10-5 15 0-5 5-10 5-15 0zm30 0c-5-5-10-5-15 0 5 5 10 5 15 0z" />
      </svg>
      <div className="kick rv in">The venue</div>
      <div className="vname rv d1 in" id="vName">Al Yasmine Hall</div>
      <div className="vaddr rv d1 in uppercase" id="vAddr">New Cairo, Egypt</div>
      <a className="map rv d2 in aspect-[1.35] [box-shadow:inset_0_0_0_4px_rgba(255,252,246,.8)] block max-w-[360px] overflow-hidden" href={"https://www.google.com/maps/search/?api=1&query=%D9%82%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%2C%20%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3%D8%8C%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9"} id="map" rel="noopener" target="_blank">
        <svg className="h-full w-full" viewBox="0 0 360 266" preserveAspectRatio="xMidYMid slice">
          <rect width="360" height="266" fill="#efe7da" />
          <path d="M-10 120C60 100 110 150 170 130S280 60 370 80" stroke="#c9dbe8" strokeWidth="16" fill="none" />
          <path d="M0 60L360 40M0 230L360 210M60 0L90 266M200 0L180 266M300 0L320 266M0 160L360 175" stroke="#fffaf2" strokeWidth="9" />
          <rect x="24" y="22" width="78" height="52" rx="8" fill="#e2e6cf" />
          <rect x="250" y="176" width="86" height="58" rx="8" fill="#e2e6cf" />
          <path d="M180 148c-14-16-22-27-22-37a22 22 0 0 1 44 0c0 10-8 21-22 37z" fill="#b08a4a" />
          <circle cx="180" cy="111" r="8" fill="#fbf6ec" />
        </svg>
        <span className="chip [box-shadow:0_1px_4px_rgba(0,0,0,.2)]">Open in Google Maps ↗</span>
        <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className="h-[calc(100%_-_8px)] w-[calc(100%_-_8px)]" loading="lazy" title="Map" src={"https://maps.google.com/maps?q=%D9%82%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%2C%20%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3%D8%8C%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9&z=15&output=embed"} />
      </a>
    </section>
  );
}

function ImportedSection3() {
  return (
    <section id="rsvp">
      <div className="kick rv in">Kindly reply</div>
      <div className="scr rv d1 in">Will You Join Us?</div>
      <form className="rv d2 in grid gap-[12px] max-w-[340px] text-start" id="rf" noValidate>
        <div>
          <label className="lbl block uppercase" htmlFor="rn">Full name</label>
          <input className="inp outline-none w-full" id="rn" maxLength={60} autoComplete="name" />
        </div>
        <div className="two grid gap-[10px] grid-cols-[1fr_1fr]">
          <button className="cursor-pointer min-h-[46px]" type="button" aria-pressed="true">Joyfully accept</button>
          <button className="cursor-pointer min-h-[46px]" type="button" aria-pressed="false">Regretfully decline</button>
        </div>
        <div id="cntBox">
          <span className="lbl block uppercase">Guests (including you)</span>
          <div className="step items-center flex gap-[18px]">
            <button className="cursor-pointer h-[40px] w-[40px]" type="button" id="minus">−</button>
            <b className="min-w-[26px] text-center" id="cnt">1</b>
            <button className="cursor-pointer h-[40px] w-[40px]" type="button" id="plus">+</button>
          </div>
        </div>
        <div>
          <label className="lbl block uppercase" htmlFor="rm">A note for the couple — optional</label>
          <textarea className="inp min-h-[80px] outline-none resize-y w-full" id="rm" maxLength={300} />
        </div>
        <button className="send [box-shadow:0_6px_14px_rgba(140,106,50,.25)] cursor-pointer min-h-[48px] uppercase" id="send" type="submit">
          <span>Send reply</span>
        </button>
        <div className="err min-h-[1.2em] text-center" id="err" role="alert" />
      </form>
      <div className="done hidden! max-w-[340px]" id="done" role="status">
        <div className="big" id="dBig" />
        <p id="dSub" />
        <a className="cursor-pointer hidden! no-underline" id="dWa" rel="noopener" target="_blank">Also send on WhatsApp</a>
        <button className="cursor-pointer inline-block no-underline" type="button" id="dEdit">Edit reply</button>
      </div>
      <svg className="orn rv in block h-[22px] w-[150px]" style={{ marginTop: "34px" }} viewBox="0 0 150 22" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M6 11h52M92 11h52" />
        <path d="M75 3c4 4 4 12 0 16-4-4-4-12 0-16z" fill="currentColor" fillOpacity=".3" />
        <path d="M60 11c5-5 10-5 15 0-5 5-10 5-15 0zm30 0c-5-5-10-5-15 0 5 5 10 5 15 0z" />
      </svg>
      <div className="fin rv in" id="fin">Fahad &amp; Mahra</div>
    </section>
  );
}
