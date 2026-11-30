import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/palace-gate.indexhtml-4494c5b2ab2c703a.css?raw";

export const Route = createFileRoute("/palace-gate_/indexhtml-4494c5b2ab2c703a")({
  head: () => ({ meta: [{ title: "Palace Gate · فرحتنا" }] }),
  staticData: { importedDocument: { html: { "dir": "rtl", "lang": "ar" }, body: { "className": "locked" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="inset-0 overflow-hidden pointer-events-none fixed z-50" id="env" aria-hidden="false">
        <div className="st aspect-[941/1672] left-1/2 absolute top-1/2 w-[max(100vw,100svh*941/1672)]">
          <div className="fl l inset-0 absolute will-change-transform [clip-path:polygon(0_0,49.4%_49.8%,0_67%)] [filter:drop-shadow(6px_0_10px_rgba(80,55,20,.18))]" />
          <div className="fl r inset-0 absolute will-change-transform [clip-path:polygon(100%_0,49.4%_49.8%,100%_67%)] [filter:drop-shadow(0_6px_12px_rgba(80,55,20,.2))]" />
          <div className="fl b inset-0 absolute will-change-transform [clip-path:polygon(0_67%,49.4%_46.4%,100%_67%,100%_100%,0_100%)] [filter:drop-shadow(0_6px_12px_rgba(80,55,20,.2))]" />
          <div className="fl t inset-0 absolute will-change-transform [clip-path:polygon(0_0,100%_0,100%_22.25%,49.41%_51.91%,0_22.97%)] [filter:drop-shadow(0_6px_12px_rgba(80,55,20,.2))]" />
          <div className="aspect-[300/312] cursor-pointer pointer-events-auto w-[31.88%] [filter:drop-shadow(0_8px_12px_rgba(80,55,20,.28))]" id="seal" role="button" tabIndex={0} aria-label="افتح الدعوة" />
          <div className="tap text-[#8a6630] left-0 tracking-[.02em] absolute right-0 text-center top-[57%] transition-opacity duration-500" id="tapT">المسوا الختم لفتح الدعوة</div>
        </div>
      </div>
      <main>
        <section className="hero min-h-[560px] overflow-hidden" id="hero">
          <div className="bg inset-0 absolute" />
          <i className="lightc rounded-[50%] h-[22%] left-[30%] mix-blend-screen absolute right-[30%] top-[4%] transition-opacity duration-2400 ease-[ease] delay-1200" />
          <div className="hn items-center flex-col left-0 absolute right-0 text-center top-[26%]">
            <div className="nm text-transparent [filter:drop-shadow(0_1px_1px_rgba(255,248,230,.7))]" id="hG">Ahmed</div>
            <div className="amp text-[#8f6a32]">&amp;</div>
            <div className="nm text-transparent [filter:drop-shadow(0_1px_1px_rgba(255,248,230,.7))]" id="hB">Mariam</div>
            <div className="nmar gold text-transparent" id="hAr">أحمد &amp; مريم</div>
            <div className="dt text-[#6e4c22] tracking-[.14em] [direction:ltr]" id="hDate">23 . 04 . 2027</div>
            <div className="tm text-[#8a6a3c]" id="hTime">الساعة 8:00 مساءً</div>
          </div>
          <div className="cue items-center bottom-[4.5%] text-[#8a6630] flex-col text-[.8em] left-1/2 absolute transition-opacity duration-1000 ease-[ease] delay-4400 z-2">
            <span id="cueT">اسحبي لتحت</span>
            <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </section>
        <div className="wrap relative w-[min(100%,480px)]">
          <ImportedSection />
          <section className="sec text-center">
            <div className="h rv on text-(--gold)" id="hCd">العد التنازلي للفرح</div>
            <div className="rv on">
              <div className="cd items-start gap-[.35em] justify-center [direction:ltr]" id="cd">
                <div className="min-w-[2.4em]">
                  <b className="text-[#7d5b2c]">144</b>
                  <small className="text-(--mute) text-[.72em] tracking-[.06em]">يوم</small>
                </div>
                <i className="text-[#b4925a]">:</i>
                <div className="min-w-[2.4em]">
                  <b className="text-[#7d5b2c]">09</b>
                  <small className="text-(--mute) text-[.72em] tracking-[.06em]">ساعة</small>
                </div>
                <i className="text-[#b4925a]">:</i>
                <div className="min-w-[2.4em]">
                  <b className="text-[#7d5b2c]">17</b>
                  <small className="text-(--mute) text-[.72em] tracking-[.06em]">دقيقة</small>
                </div>
                <i className="text-[#b4925a]">:</i>
                <div className="min-w-[2.4em]">
                  <b className="text-[#7d5b2c]">46</b>
                  <small className="text-(--mute) text-[.72em] tracking-[.06em]">ثانية</small>
                </div>
              </div>
              <div className="cdDone gold text-transparent" id="cdDone" hidden>النهارده فرحنا 🤍 مستنيينكم</div>
            </div>
            <div className="hg rv on h-[6.6em] relative w-[9.5em]">
              <i className="sand rounded-[2px] h-[24%] left-[49.3%] absolute top-[44%] w-[1.4%]" />
            </div>
          </section>
          <section className="sec text-center" id="secProg">
            <svg className="orn rv on text-[#a07a3e] h-[1.6em] w-[13em]" viewBox="0 0 200 20" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M10 10h66M124 10h66" />
              <path d="M100 2c-4 4-10 4-14 8 4 4 10 4 14 8 4-4 10-4 14-8-4-4-10-4-14-8z" fill="currentColor" fillOpacity=".2" />
              <circle cx="80" cy="10" r="1.6" fill="currentColor" />
              <circle cx="120" cy="10" r="1.6" fill="currentColor" />
            </svg>
            <div className="h rv on text-(--gold)" id="hProg">برنامج الحفل</div>
            <div className="tl on gap-[1.4em]" id="tl">
              <div className="tr items-center grid-cols-[38%_62%] [direction:ltr]" style={{ transitionDelay: "0.5s" }}>
                <b className="text-[#7d5b2c] text-right">16:00</b>
                <span className="text-[#6e4f26] text-left">استقبال الضيوف</span>
              </div>
              <div className="tr items-center grid-cols-[38%_62%] [direction:ltr]" style={{ transitionDelay: "0.85s" }}>
                <b className="text-[#7d5b2c] text-right">17:00</b>
                <span className="text-[#6e4f26] text-left">كتب الكتاب</span>
              </div>
              <div className="tr items-center grid-cols-[38%_62%] [direction:ltr]" style={{ transitionDelay: "1.2s" }}>
                <b className="text-[#7d5b2c] text-right">19:00</b>
                <span className="text-[#6e4f26] text-left">العشاء</span>
              </div>
              <div className="tr items-center grid-cols-[38%_62%] [direction:ltr]" style={{ transitionDelay: "1.55s" }}>
                <b className="text-[#7d5b2c] text-right">20:00</b>
                <span className="text-[#6e4f26] text-left">الحفلة</span>
              </div>
            </div>
          </section>
          <section className="sec text-center">
            <div className="h rv on text-(--gold)" id="hVen">مكان الحفل</div>
            <div className="dv rv on items-center text-[#a07a3e] gap-[.5em] justify-center w-[11em]">
              <b className="flex-1 h-px" />
              <svg className="flex-none" style={{ width: "1.4em", height: "1.4em" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
                <circle cx="12" cy="10" r="2.3" />
              </svg>
              <b className="flex-1 h-px" />
            </div>
            <div className="vn rv on text-[#7d5b2c]" id="vn">قاعة الياسمين</div>
            <div className="sub rv on text-(--mute)" id="vc">القاهرة الجديدة</div>
            <div className="vimg rv on aspect-[4/4.6] rounded-[.9em] w-full" style={{ backgroundImage: "url(\"/site-assets/dddfa888f288ff6e.webp\")" }} id="vimg" />
          </section>
          <section className="sec text-center" id="secDress">
            <div className="h rv on text-(--gold)" id="hDress">الدريس كود</div>
            <div className="guests rv on aspect-[941/830] w-[108%]" />
            <div className="hA rv on text-[#7d5b2c]" id="hCols">الألوان المقترحة</div>
            <div className="sw rv on flex-wrap gap-[.8em] justify-center" id="sw">
              <i className="border-2 border-solid border-[#d4b273] rounded-[50%] h-[2.7em] w-[2.7em]" style={{ background: "rgb(77, 82, 38)" }} />
              <i className="border-2 border-solid border-[#d4b273] rounded-[50%] h-[2.7em] w-[2.7em]" style={{ background: "rgb(163, 155, 107)" }} />
              <i className="border-2 border-solid border-[#d4b273] rounded-[50%] h-[2.7em] w-[2.7em]" style={{ background: "rgb(244, 233, 210)" }} />
              <i className="border-2 border-solid border-[#d4b273] rounded-[50%] h-[2.7em] w-[2.7em]" style={{ background: "rgb(169, 123, 79)" }} />
            </div>
            <div className="sub rv on text-(--mute)" style={{ marginTop: "0.6em" }} id="dNote" />
          </section>
          <ImportedSection2 />
          <section className="sec text-center">
            <div className="h rv on text-(--gold)" id="hMap">Location</div>
            <div className="hA rv on text-[#7d5b2c]" id="mT">موقع الحفل</div>
            <div className="map rv on aspect-[1.5] border-[1.5px] border-solid border-[#d4b273] rounded-[.9em] overflow-hidden relative w-full" id="map">
              <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className="border-0 h-full inset-0 absolute w-full [filter:sepia(.3)_saturate(.85)_brightness(1.03)]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="قاعة الياسمين القاهرة الجديدة" src={"https://maps.google.com/maps?q=%D9%82%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9&z=15&output=embed&hl=ar"} />
            </div>
            <a className="mbtn rv on items-center border-[1.5px] border-solid border-[#c9a463] rounded-[2em] text-[#fff8ea] gap-[.55em] justify-center min-h-[2.9em] no-underline" href={"https://www.google.com/maps/search/?api=1&query=%D9%82%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9"} id="mBtn" rel="noopener" target="_blank">
              <svg className="h-[1.3em] w-[1.3em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z" />
                <path d="M9 4v13.5M15 6.5V20" />
              </svg>
              <span id="mBT">فتح الموقع على خرائط Google</span>
            </a>
          </section>
          <section className="sec close text-center">
            <svg className="orn rv on text-[#a07a3e] h-[1.6em] w-[13em]" viewBox="0 0 200 20" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M10 10h66M124 10h66" />
              <path d="M100 2c-4 4-10 4-14 8 4 4 10 4 14 8 4-4 10-4 14-8-4-4-10-4-14-8z" fill="currentColor" fillOpacity=".2" />
              <circle cx="80" cy="10" r="1.6" fill="currentColor" />
              <circle cx="120" cy="10" r="1.6" fill="currentColor" />
            </svg>
            <div className="ty rv on text-(--gold)">Thank You</div>
            <div className="tym rv on text-[#7d5b2c] whitespace-pre-line" id="tym">نتشرف بحضوركم
      ومشاركتنا هذه اللحظات الخاصة</div>
            <svg className="rings rv on text-[#a07a3e] h-[4.2em] w-[5.5em]" viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="48" cy="58" r="24" />
              <circle cx="74" cy="58" r="24" />
              <path d="M66 26l8-10 8 10-8 8z" fill="rgba(255,250,235,.6)" />
              <g className="sh" strokeWidth="1.6" strokeLinecap="round">
                <path d="M28 22l4 6M22 32l6 3M36 16l1 7" />
              </g>
            </svg>
            <div className="cnames rv on text-(--gold)" id="cn">Ahmed &amp; Mariam</div>
            <div className="foot text-[.82em]">
              <a className="text-(--mute) no-underline [border-bottom:1px_dotted_var(--line)]" href="/">💌 صمّمي دعوتك مع فرحتنا</a>
            </div>
          </section>
        </div>
      </main>
      <button className="ctl border border-solid border-[#b08a4c66] rounded-[50%] text-[#8a6630] cursor-pointer h-[44px] place-items-center fixed right-[14px] top-[max(14px,env(safe-area-inset-top))] w-[44px] z-60 [backdrop-filter:blur(8px)]" id="lg" type="button" aria-label="اللغة / Language">EN</button>
      <button className="ctl off border border-solid border-[#b08a4c66] rounded-[50%] bottom-[max(16px,env(safe-area-inset-bottom))] text-[#8a6630] cursor-pointer h-[44px] left-[14px] place-items-center fixed w-[44px] z-60 [backdrop-filter:blur(8px)]" id="mu" type="button" aria-label="Music">
        <svg className="bars h-[20px] w-[20px]" viewBox="0 0 20 20" fill="currentColor">
          <rect x="3" y="5" width="2" height="11" rx="1" />
          <rect x="7.5" y="3" width="2" height="13" rx="1" />
          <rect x="12" y="6" width="2" height="10" rx="1" />
          <rect x="16" y="4" width="2" height="12" rx="1" />
        </svg>
      </button>
      <div className="flag rounded-[20px] text-white left-[14px] fixed top-[max(14px,env(safe-area-inset-top))] z-60" id="demoFlag">تجربة</div>
      <audio id="bgm" loop preload="none" />
      <a className="items-center rounded-[999px] bottom-[calc(16px_+_env(safe-area-inset-bottom))] text-[#3c4733] gap-[4px] h-[38px] left-[66px] fixed no-underline z-2147483000 [backdrop-filter:blur(6px)] [direction:rtl]" style={{ transform: "translateY(0px)", opacity: "1" }} aria-label="رجوع للتصاميم" href="/indexhtml-213456c5dc963e03#designs" id="fhBack">
        <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
        <span>التصاميم</span>
      </a>
      <button className="on border border-solid border-[#ffffff8c] rounded-[50%] bottom-[calc(84px_+_env(safe-area-inset-bottom))] text-white cursor-pointer h-[42px] place-items-center fixed right-[max(12px,env(safe-area-inset-right))] w-[42px] z-2147483000 [backdrop-filter:blur(8px)] [transition:opacity_0.5s,transform_0.5s]" id="fhShare" type="button" aria-label="مشاركة">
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
    <section className="sec text-center" style={{ paddingTop: "1em" }}>
      <div className="arch rv on aspect-[861/1475] relative w-[92%] [filter:drop-shadow(0_18px_24px_rgba(90,60,20,.16))]">
        <div className="in items-center bottom-[11%] flex-col text-[.92em] gap-[.2em] justify-center left-[11%] absolute right-[11%] top-[19.5%]">
          <div className="bism text-[#8a6630]" id="bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
          <div className="msg whitespace-pre-line" id="msg">يتشرف أهل العروسين بدعوتكم لحضور حفل زفاف
    نجليهما المباركين</div>
          <div className="dv items-center text-[#a07a3e] gap-[.5em] justify-center w-[11em]">
            <b className="flex-1 h-px" />
            <svg className="flex-none" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0l1.2 4.8L12 6 7.2 7.2 6 12 4.8 7.2 0 6l4.8-1.2z" />
            </svg>
            <b className="flex-1 h-px" />
          </div>
          <div className="fn gold text-transparent whitespace-nowrap">
            <span id="fG">أحمد</span>
            <i className="text-[#a98447]">&amp;</i>
            <span id="fB">مريم</span>
          </div>
          <div className="dv items-center text-[#a07a3e] gap-[.5em] justify-center w-[11em]">
            <b className="flex-1 h-px" />
            <svg className="flex-none" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0l1.2 4.8L12 6 7.2 7.2 6 12 4.8 7.2 0 6l4.8-1.2z" />
            </svg>
            <b className="flex-1 h-px" />
          </div>
          <div className="fl2 text-[#7d5b2c]" id="fWhen">الجمعة 23 أبريل 2027 · الساعة 8:00 مساءً</div>
          <div className="fl2 text-[#7d5b2c]" id="fWhere">
            <a className="no-underline [color:inherit]" href={"https://www.google.com/maps/search/?api=1&query=%D9%82%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9"} rel="noopener" target="_blank">قاعة الياسمين</a>
            <small className="text-(--mute) text-[.9em] font-medium">القاهرة الجديدة</small>
          </div>
          <div className="sub text-(--mute)" id="fEnd">وبحضوركم يكتمل فرحنا</div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection2() {
  return (
    <section className="sec text-center" id="rsvp">
      <svg className="orn rv on text-[#a07a3e] h-[1.6em] w-[13em]" viewBox="0 0 200 20" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M10 10h66M124 10h66" />
        <path d="M100 2c-4 4-10 4-14 8 4 4 10 4 14 8 4-4 10-4 14-8-4-4-10-4-14-8z" fill="currentColor" fillOpacity=".2" />
        <circle cx="80" cy="10" r="1.6" fill="currentColor" />
        <circle cx="120" cy="10" r="1.6" fill="currentColor" />
      </svg>
      <div className="h rv on text-(--gold)">RSVP</div>
      <div className="hA rv on text-[#7d5b2c]" id="rT">يرجى تأكيد الحضور</div>
      <div className="rv" id="dlWrap" hidden>
        <span className="dl items-baseline text-[#7d5b2c] gap-[.35em]">
          <span id="rBefore" />
          <b id="dlV" />
        </span>
      </div>
      <div className="rbtns rv on gap-[.7em] w-[min(100%,17em)]" id="rbtns"><button className="rb y items-center border-[1.5px] border-solid border-[#c9a463] rounded-[2em] text-[#fff8ea] cursor-pointer gap-[.55em] justify-center min-h-[3em] transition-transform duration-200" type="button"><svg className="h-[1.3em] w-[1.3em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.7 2.7L16.5 9" /></svg><span id="bY">سأكون حاضرًا</span></button><button className="rb n items-center border-[1.5px] border-solid border-[#c9a463] rounded-[2em] text-[#6e4f26] cursor-pointer gap-[.55em] justify-center min-h-[3em] transition-transform duration-200" type="button"><svg className="h-[1.3em] w-[1.3em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></svg><span id="bN">لن أتمكن من الحضور</span></button></div>
      <form className="rform gap-[.6em] grid-cols-[minmax(0,1fr)] w-[min(100%,17em)]" id="rf" hidden noValidate>
        <label className="fld items-center border border-solid border-[#b08a4c73] rounded-[2em] gap-[.6em] min-h-[2.9em]">
          <input className="border-0 text-(--ink) flex-1 min-w-0 outline-none" id="rn" maxLength={60} autoComplete="name" placeholder="الاسم بالكامل" />
        </label>
        <div className="fld items-center border border-solid border-[#b08a4c73] rounded-[2em] gap-[.6em] min-h-[2.9em]" id="cntBox">
          <span className="text-(--mute) flex-1 text-start" id="lG">عدد الحضور</span>
          <span className="stp items-center gap-[.6em] [direction:ltr]">
            <button className="border border-solid border-[#b08a4c80] rounded-[50%] text-[#7d5b2c] cursor-pointer text-[1.1em] h-[2em] w-[2em]" type="button" id="minus">−</button>
            <b className="text-[#7d5b2c] min-w-[1em] text-center" id="cnt">1</b>
            <button className="border border-solid border-[#b08a4c80] rounded-[50%] text-[#7d5b2c] cursor-pointer text-[1.1em] h-[2em] w-[2em]" type="button" id="plus">+</button>
          </span>
        </div>
        <div className="text-[#a14a4a] text-[.9em] min-h-[1em]" id="err" role="alert" />
        <button className="send border-0 rounded-[2em] text-white cursor-pointer min-h-[2.9em]" id="send" type="submit">إرسال الرد</button>
      </form>
      <div className="ok items-center flex-col gap-[.3em]" id="ok" hidden role="status">
        <svg className="text-[#9a7536] h-[2.6em] w-[2.6em]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="24" cy="24" r="21" />
          <path d="m15 24.5 6 6 12-13" />
        </svg>
        <b className="text-[#7d5b2c]" id="okB" />
        <p className="text-(--mute) text-[.92em] leading-[1.7] max-w-[17em]" id="okP" />
        <button className="border border-solid border-[#c9a463] rounded-[2em] text-[#7d5b2c] cursor-pointer" type="button" id="okE">تعديل الرد</button>
      </div>
    </section>
  );
}
