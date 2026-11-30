import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/blush-swan.indexhtml-3b4a39d162d5f737.css?raw";

export const Route = createFileRoute("/blush-swan_/indexhtml-3b4a39d162d5f737")({
  head: () => ({ meta: [{ title: "حسام و ميرنا · دعوة فرح" }] }),
  staticData: { importedDocument: { html: { "dir": "rtl", "lang": "ar" }, body: { "className": "locked" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="bg -z-1" aria-hidden="true" />
      <div className="inset-0 overflow-hidden pointer-events-none fixed z-40 [@media(prefers-reduced-motion:reduce)]:hidden" id="petals" aria-hidden="true" />
      <button className="ctl rounded-[50%] [box-shadow:0_4px_14px_rgba(60,70,50,.12)] text-(--sage3) cursor-pointer grid h-[44px] tracking-[.04em] place-items-center fixed right-[14px] top-[max(14px,env(safe-area-inset-top))] w-[44px] z-60 [backdrop-filter:blur(8px)] [border:1px_solid_var(--line)]" id="lg" type="button" aria-label="اللغة / Language">EN</button>
      <button className="ctl off rounded-[50%] bottom-[max(16px,env(safe-area-inset-bottom))] [box-shadow:0_4px_14px_rgba(60,70,50,.12)] text-(--sage3) cursor-pointer grid h-[44px] left-[14px] place-items-center fixed w-[44px] z-60 [backdrop-filter:blur(8px)] [border:1px_solid_var(--line)]" id="mu" type="button" aria-label="Music">
        <svg className="bars h-[20px] w-[20px]" viewBox="0 0 20 20" fill="currentColor">
          <rect x="3" y="5" width="2" height="11" rx="1" />
          <rect x="7.5" y="3" width="2" height="13" rx="1" />
          <rect x="12" y="6" width="2" height="10" rx="1" />
          <rect x="16" y="8" width="2" height="8" rx="1" />
        </svg>
      </button>
      <div className="flag rounded-[20px] text-white left-[14px] fixed top-[max(14px,env(safe-area-inset-top))] z-60" id="demoFlag">تجربة</div>
      <audio id="bgm" loop preload="none" />
      <div className="cursor-pointer inset-0 overflow-hidden fixed z-50 [perspective:1700px] [transition:background-color_1s]" id="gate" role="button" tabIndex={0} aria-label="المسوا الختم لفتح الدعوة">
        <div className="veil inset-0 absolute transition-opacity duration-2600 ease-[ease] delay-1200" />
        <div className="g-top left-1/2 absolute text-center top-[max(calc(50%_-_min(90vw,calc(80svh*.688),470px)*.7705_-_10px),14px)] transition-opacity duration-500 w-[min(92vw,470px)] z-4">
          <div className="nm text-[#9b5a65]">حسام و ميرنا</div>
          <div className="dt text-[#a07f84] tracking-[.24em] [direction:ltr]">17.04.2027</div>
        </div>
        <div className="card aspect-[1080/1570] left-1/2 absolute top-1/2 w-[min(90vw,calc(80svh*.688),470px)] [container-type:inline-size]">
          <div className="door l h-full left-[1.8%] absolute top-0 w-1/2 [filter:drop-shadow(0_1.2cqw_2.4cqw_rgba(70,60,40,.22))] [transition:transform_4.2s_cubic-bezier(.45,.02,.25,1),opacity_1.4s_ease_2.8s]">
            <img className="block h-full select-none w-full [-webkit-user-drag:none]" src="/site-assets/7c16c163f6823e7e.webp" alt="" fetchPriority="high" />
          </div>
          <div className="door r h-full absolute right-[1.8%] top-0 w-1/2 [filter:drop-shadow(0_1.2cqw_2.4cqw_rgba(70,60,40,.22))] [transition:transform_4.2s_cubic-bezier(.45,.02,.25,1),opacity_1.4s_ease_2.8s]">
            <img className="block h-full select-none w-full [-webkit-user-drag:none]" src="/site-assets/144ea41f234bbe67.webp" alt="" fetchPriority="high" />
          </div>
          <div className="seal left-[calc(50%_-_36cqw)] absolute top-[calc(50%_-_17.4cqw)] w-[72cqw] z-3 [clip-path:inset(-5%_50.3%_-5%_-5%)] [transition:transform_1.1s_cubic-bezier(.55,0,.75,.3),opacity_.5s_ease_.7s]">
            <img className="block w-full [filter:drop-shadow(0_.8cqw_1.4cqw_rgba(120,60,70,.25))]" src="/site-assets/4dc005a5b8e4f892.webp" alt="" />
          </div>
          <div className="seal hr left-[calc(50%_-_36cqw)] absolute top-[calc(50%_-_17.4cqw)] w-[72cqw] z-3 [clip-path:inset(-5%_-5%_-5%_49.7%)] [transition:transform_1.1s_cubic-bezier(.55,0,.75,.3),opacity_.5s_ease_.7s]">
            <img className="block w-full [filter:drop-shadow(0_.8cqw_1.4cqw_rgba(120,60,70,.25))]" src="/site-assets/4dc005a5b8e4f892.webp" alt="" />
          </div>
          <div className="gini left-0 absolute right-0 text-center top-[calc(100%_+_3cqw)] transition-opacity duration-600 z-3">
            <span className="text-transparent inline-block tracking-[.12em] [direction:ltr] [filter:drop-shadow(.15cqw_.3cqw_.1cqw_rgba(120,60,60,.45))_drop-shadow(-.08cqw_-.1cqw_0_rgba(255,250,235,.8))]">H &amp; M</span>
          </div>
        </div>
        <div className="g-tap bottom-[max(14px,env(safe-area-inset-bottom))] text-(--sage3) left-1/2 absolute text-center transition-opacity duration-500 w-[min(92vw,470px)] z-4 [animation:pulse_2.4s_ease-in-out_infinite]">المسوا الختم لفتح الدعوة</div>
      </div>
      <main className="max-w-[520px] min-h-svh overflow-hidden relative" id="main" aria-hidden="true">
        <ImportedSection />
        <ImportedSection2 />
        <ImportedSection3 />
        <ImportedSection4 />
        <ImportedSection5 />
        <ImportedSection6 />
        <section className="relative text-center" id="closing">
          <h2 className="rv in text-(--sage3) whitespace-pre-line z-1">بكل الحب
      لضيوفنا الغاليين</h2>
          <svg className="orn rv d1 in text-(--sage2) block h-[14px] w-[120px] z-1" viewBox="0 0 120 14" fill="none" stroke="currentColor" strokeWidth=".9">
            <path d="M8 7h40M72 7h40" />
            <path d="M60 2c3 3 3 7 0 10-3-3-3-7 0-10zM50 7c4-3 7-3 10 0-3 3-6 3-10 0zm20 0c-4-3-7-3-10 0 3 3 6 3 10 0z" fill="currentColor" fillOpacity=".25" />
          </svg>
          <div className="cl rv d2 in text-[#6b4e53] max-w-[30ch] z-1" id="cl">
            <p className="whitespace-pre-line">وجودكم هو اللي بيكمّل فرحتنا.</p>
            <p className="whitespace-pre-line">يا ريت تشرّفونا في المعاد عشان متفوتكوش أي لحظة.</p>
            <p className="whitespace-pre-line">الدعوة خاصة بالأسماء المذكورة فقط.</p>
            <p className="whitespace-pre-line">دعواتكم الحلوة هي أجمل هدية لينا.</p>
          </div>
        </section>
        <ImportedSection7 />
        <footer className="text-(--mute) text-[13px] relative text-center z-2">
          <a className="text-(--sage3)" href="/">💌 صمّمي دعوتك مع فرحتنا</a>
        </footer>
      </main>
      <a className="items-center rounded-[999px] bottom-[calc(16px_+_env(safe-area-inset-bottom))] [box-shadow:rgba(0,0,0,0.35)_0px_6px_16px_-6px,rgba(85,104,74,0.25)_0px_0px_0px_1px_inset] text-[#3c4733] flex gap-[4px] h-[38px] left-[14px] fixed no-underline z-2147483000 [backdrop-filter:blur(6px)] [direction:rtl]" style={{ transform: "translateY(0px)", opacity: "1" }} aria-label="رجوع للتصاميم" href="/indexhtml-213456c5dc963e03#designs" id="fhBack">
        <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
        <span>التصاميم</span>
      </a>
      <button className="on border border-solid border-[#ffffff8c] rounded-[50%] bottom-[calc(84px_+_env(safe-area-inset-bottom))] [box-shadow:rgba(0,0,0,0.25)_0px_6px_16px] text-white cursor-pointer grid h-[42px] place-items-center fixed right-[max(12px,env(safe-area-inset-right))] w-[42px] z-2147483000 [backdrop-filter:blur(8px)] [transition:opacity_0.5s,transform_0.5s]" id="fhShare" type="button" aria-label="مشاركة">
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
    <section className="h-svh max-w-none min-h-[560px] overflow-hidden relative text-center" id="hero">
      <div className="lk inset-0 z-1 [transition:transform_5s_cubic-bezier(.2,.7,.2,1)]" />
      <div className="shine bottom-0 left-0 mix-blend-screen pointer-events-none right-0 top-[52%] z-1 [animation:shine_7s_linear_infinite]" />
      <div className="htx left-0 right-0 text-center top-[17%] z-1 [transition:opacity_1.8s_ease_4s,transform_2s_ease_4s]">
        <div className="hk text-[#a0606b]">بكل الحب، هنتجوز</div>
        <div className="hn text-[#8d4b57] [text-shadow:0_2px_14px_rgba(255,255,255,.7)]">
          <span>حسام</span>
          <span className="amp text-[#c19a5b] inline"> و </span>
          <span>ميرنا</span>
        </div>
        <div className="hd text-[#8d5a62]">١٧ أبريل ٢٠٢٧</div>
      </div>
      <div className="swim aspect-[900/386] left-1/2 top-3/5 w-[min(88vw,430px)] z-1">
        <img className="sw l block left-0 absolute top-0 w-1/2 [filter:drop-shadow(0_18px_14px_rgba(150,80,90,.18))] [transition:transform_6s_cubic-bezier(.25,.6,.3,1)_2.2s,opacity_2s_ease_2.2s]" src="/site-assets/e3ff5b1f010d0eb8.webp" alt="" />
        <img className="sw r block absolute right-0 top-0 w-1/2 [filter:drop-shadow(0_18px_14px_rgba(150,80,90,.18))] [transition:transform_6s_cubic-bezier(.25,.6,.3,1)_2.2s,opacity_2s_ease_2.2s]" src="/site-assets/0b279cb9218292a1.webp" alt="" />
        <i className="rp a border-[1.5px] border-solid border-[#ffffff8c] rounded-[50%] bottom-[-6%] h-[22%] left-1/2 absolute w-[90%] [animation:ripple_4.5s_ease-out_infinite] [animation-delay:6s]!" />
        <i className="rp b border-[1.5px] border-solid border-[#ffffff8c] rounded-[50%] bottom-[-6%] h-[22%] left-1/2 absolute w-[90%] [animation:ripple_4.5s_ease-out_infinite] [animation-delay:8.25s]!" />
      </div>
      <div className="more bottom-[max(18px,env(safe-area-inset-bottom))] text-[#8d4b57] left-0 right-0 text-center transition-opacity duration-1000 z-3">
        <span>مرّروا لتحت للتفاصيل</span>
        <svg className="block h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}

function ImportedSection2() {
  return (
    <section className="relative text-center" id="date"><h2 className="rv in text-(--sage3) whitespace-pre-line z-1">احفظوا الموعد</h2><svg className="orn rv d1 in text-(--sage2) block h-[14px] w-[120px] z-1" viewBox="0 0 120 14" fill="none" stroke="currentColor" strokeWidth=".9"><path d="M8 7h40M72 7h40" /><path d="M60 2c3 3 3 7 0 10-3-3-3-7 0-10zM50 7c4-3 7-3 10 0-3 3-6 3-10 0zm20 0c-4-3-7-3-10 0 3 3 6 3 10 0z" fill="currentColor" fillOpacity=".25" /></svg><button className="tap2 rv d2 in border-0 cursor-pointer block z-1 [color:inherit]" type="button" aria-label="calendar">{"\n      "}<div className="cal h-[158px] relative w-[150px] [perspective:600px]"><span className={"\x72ing a rounded-[6px] h-[22px] left-[36px] absolute top-[-8px] w-[10px] z-3"} /><span className={"\x72ing b rounded-[6px] h-[22px] absolute right-[36px] top-[-8px] w-[10px] z-3"} /><div className="base rounded-[16px] [box-shadow:0_12px_26px_rgba(150,80,90,.18)] inset-0 overflow-hidden absolute"><b className="text-white block h-[44px]">أبريل</b><span className="text-[#8d4b57] block">١٧</span><em className="text-[#9a8285] block">٢٠٢٧</em></div><div className="pg2 rounded-[16px] [box-shadow:0_12px_26px_rgba(150,80,90,.18)] flex flex-col inset-0 overflow-hidden absolute z-2 [transition:transform_1.1s_cubic-bezier(.5,0,.2,1),opacity_.3s_ease_.8s]"><b className="text-white block h-[44px]">احفظوا الموعد</b><i className="text-[#c98790] grid flex-1 place-items-center">♡</i></div></div>{"\n      "}<span className="hint text-(--sage3) block [animation:pulse_2.2s_ease-in-out_infinite]">المسوا الكالندر 👆</span>{"\n    "}</button><div className="box grid grid-rows-[0fr] z-1 [transition:grid-template-rows_.9s_cubic-bezier(.2,.8,.2,1)]" id="bDate"><div className="overflow-hidden transition-opacity duration-800 ease-[ease] delay-250"><div className="wday text-(--sage2) tracking-[.06em]" style={{ marginTop: "18px" }}>السبت</div><div className="at text-(--ink)">الساعة ٧:٠٠ مساءً</div><div style={{ marginTop: "22px" }}><div className="cdt rv text-(--ink)">باقي على يومنا</div><div className="cd rv d1 flex gap-[9px] justify-center [direction:ltr]" id="cd"><div className="rounded-[12px] [box-shadow:0_4px_12px_rgba(80,90,70,.06)] w-[70px] [border:1px_solid_var(--line)]"><b className="text-(--sage3) block" id="cdD">١٣٨</b><span className="text-(--mute)">يوم</span></div><div className="rounded-[12px] [box-shadow:0_4px_12px_rgba(80,90,70,.06)] w-[70px] [border:1px_solid_var(--line)]"><b className="text-(--sage3) block" id="cdH">٠٨</b><span className="text-(--mute)">ساعة</span></div><div className="rounded-[12px] [box-shadow:0_4px_12px_rgba(80,90,70,.06)] w-[70px] [border:1px_solid_var(--line)]"><b className="text-(--sage3) block" id="cdM">١٧</b><span className="text-(--mute)">دقيقة</span></div><div className="rounded-[12px] [box-shadow:0_4px_12px_rgba(80,90,70,.06)] w-[70px] [border:1px_solid_var(--line)]"><b className="text-(--sage3) block" id="cdS">٥٠</b><span className="text-(--mute)">ثانية</span></div></div><div className="cd-done text-(--peony2) hidden!" id="cdDone">النهارده الفرح</div><div className="calbox rv d2"><button className="btn items-center rounded-[30px] text-(--sage3) cursor-pointer inline-flex gap-[8px] justify-center min-h-[44px] no-underline transition-transform duration-150 [border:1px_solid_var(--sage2)]" type="button" id="ics"><svg className="flex-none h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg><span>أضف للتقويم</span></button><a className="gl text-(--sage2) block text-[14px]" href={"https://calendar.google.com/calendar/render?action=TEMPLATE&text=%D9%81%D8%B1%D8%AD%20%D8%AD%D8%B3%D8%A7%D9%85%20%D9%88%20%D9%85%D9%8A%D8%B1%D9%86%D8%A7&dates=20270418T020000Z/20270418T070000Z&location=%D9%82%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%20-%20%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3%D8%8C%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9"} id="gcal" rel="noopener" target="_blank">Google Calendar</a></div></div></div></div></section>
  );
}

function ImportedSection3() {
  return (
    <section className="relative text-center" id="program"><h2 className="rv in text-(--sage3) whitespace-pre-line z-1">برنامج الحفل</h2><svg className="orn rv d1 in text-(--sage2) block h-[14px] w-[120px] z-1" viewBox="0 0 120 14" fill="none" stroke="currentColor" strokeWidth=".9"><path d="M8 7h40M72 7h40" /><path d="M60 2c3 3 3 7 0 10-3-3-3-7 0-10zM50 7c4-3 7-3 10 0-3 3-6 3-10 0zm20 0c-4-3-7-3-10 0 3 3 6 3 10 0z" fill="currentColor" fillOpacity=".25" /></svg><button className="tap2 rv d2 in border-0 cursor-pointer block z-1 [color:inherit]" type="button" aria-label="clock"><div className="clk [box-shadow:0_12px_26px_rgba(150,80,90,.18),inset_0_0_0_6px_#f0d2d5,inset_0_0_0_7px_#d9b56b]"><i className="h rounded-[3px] bottom-1/2 h-[34px] left-1/2 absolute w-[5px]" /><i className="mi rounded-[3px] bottom-1/2 h-[48px] left-1/2 absolute w-[3px]" /></div><span className="hint text-(--sage3) block [animation:pulse_2.2s_ease-in-out_infinite]">المسوا الساعة 👆</span></button><div className="box grid grid-rows-[0fr] z-1 [transition:grid-template-rows_.9s_cubic-bezier(.2,.8,.2,1)]" id="bProg"><div className="overflow-hidden transition-opacity duration-800 ease-[ease] delay-250"><div className="tl max-w-[350px]" id="tl"><div className="ti rv items-center grid grid-cols-[61%_39%] min-h-[96px] text-start"><div className="tx"><div className="t text-(--ink)">٧:٠٠ مساءً</div><div className="l text-(--mute) text-[16px] leading-[1.35]">استقبال الضيوف</div></div><div className="ic flex justify-center"><svg className="text-(--ink) h-[58px] w-[58px]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round"><path d="M14 6h9l-1.2 12.5a3.4 3.4 0 0 1-6.6 0z" transform="rotate(-14 18 14)" /><path d="M17 21v12m-4 0h8" transform="rotate(-14 18 14)" /><path d="M27 8h9l-1.2 12.5a3.4 3.4 0 0 1-6.6 0z" transform="rotate(14 31 16)" /><path d="M31 23v12m-4 0h8" transform="rotate(14 31 16)" /><path d="M24 2v4M19 4l2 3M29 4l-2 3" /><circle cx="15" cy="12" r=".6" /><circle cx="33" cy="14" r=".6" /></svg></div></div><div className="ti rv d1 items-center grid grid-cols-[61%_39%] min-h-[96px] text-start"><div className="tx"><div className="t text-(--ink)">٧:٣٠ مساءً</div><div className="l text-(--mute) text-[16px] leading-[1.35]">دخول العروسين</div></div><div className="ic flex justify-center"><svg className="text-(--ink) h-[58px] w-[58px]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round"><circle cx="17" cy="8" r="3" /><path d="M13 14h8l1 14h-3l-1 16m-4-16-1 16m-1-16h-3l1-14" /><circle cx="32" cy="9" r="3" /><path d="M29.5 9.5c-.5 3 .3 4 1 4.5M30 15h4l1.5 9 5 20H23.5l5-20z" /><path d="M29 9c-3 4-4 10-4 10" /></svg></div></div><div className="ti rv items-center grid grid-cols-[61%_39%] min-h-[96px] text-start"><div className="tx"><div className="t text-(--ink)">٨:٠٠ مساءً</div><div className="l text-(--mute) text-[16px] leading-[1.35]">الرقصة الأولى</div></div><div className="ic flex justify-center"><svg className="text-(--ink) h-[58px] w-[58px]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round"><circle cx="19" cy="7" r="3" /><circle cx="30" cy="9" r="3" /><path d="M19 11c-2 4-2 8 0 12l-4 9 4 12m0-21 4 8-1 13" /><path d="M30 13c1 3 0 6-2 8l-6-6m8 6 2 7 6 2-4 4-7-1" /><path d="M8 18c2-1 3 0 3 2m29-8c1.5-.5 2.5.5 2 2" /></svg></div></div><div className="ti rv d1 items-center grid grid-cols-[61%_39%] min-h-[96px] text-start"><div className="tx"><div className="t text-(--ink)">٩:٠٠ مساءً</div><div className="l text-(--mute) text-[16px] leading-[1.35]">العشاء</div></div><div className="ic flex justify-center"><svg className="text-(--ink) h-[58px] w-[58px]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round"><path d="M6 36h36M8 36a16 16 0 0 1 32 0" /><circle cx="24" cy="18" r="2" /><path d="M11 40h26" /><path d="M18 8c-1.5-2 1.5-3 0-5m6 5c-1.5-2 1.5-3 0-5m6 5c-1.5-2 1.5-3 0-5" /></svg></div></div><div className="ti rv items-center grid grid-cols-[61%_39%] min-h-[96px] text-start"><div className="tx"><div className="t text-(--ink)">١٠:٠٠ مساءً</div><div className="l text-(--mute) text-[16px] leading-[1.35]">تقطيع التورتة</div></div><div className="ic flex justify-center"><svg className="text-(--ink) h-[58px] w-[58px]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round"><path d="M8 42h32M10 42V32h28v10M14 32v-8h20v8M18 24v-6h12v6" /><path d="M10 36c3 2 5 2 7 0s5-2 7 0 5 2 7 0 5-2 7 0" /><path d="M24 18v-4m0-4c1.2 1 1.2 2.6 0 3.4-1.2-.8-1.2-2.4 0-3.4z" /></svg></div></div></div></div></div></section>
  );
}

function ImportedSection4() {
  return (
    <section className="relative text-center" id="place"><h2 className="rv in text-(--sage3) whitespace-pre-line z-1">مكان الحفل</h2><svg className="orn rv d1 in text-(--sage2) block h-[14px] w-[120px] z-1" viewBox="0 0 120 14" fill="none" stroke="currentColor" strokeWidth=".9"><path d="M8 7h40M72 7h40" /><path d="M60 2c3 3 3 7 0 10-3-3-3-7 0-10zM50 7c4-3 7-3 10 0-3 3-6 3-10 0zm20 0c-4-3-7-3-10 0 3 3 6 3 10 0z" fill="currentColor" fillOpacity=".25" /></svg><button className="tap2 rv d2 in border-0 cursor-pointer block z-1 [color:inherit]" type="button" aria-label="map">{"\n      "}<div className="mapc rounded-[18px] [box-shadow:0_12px_26px_rgba(150,80,90,.16)] h-[140px] overflow-hidden relative w-[200px]"><svg className="m h-full inset-0 absolute w-full" viewBox="0 0 200 140" fill="none" stroke="#efcfd3" strokeWidth="7" strokeLinecap="round"><path d="M-10 40 C40 30 70 70 120 60S190 30 220 45" /><path d="M60 -10 C70 40 50 90 80 150" /><path d="M150 -10 C140 50 170 90 150 150" stroke="#f3dcdf" strokeWidth="5" /><circle cx="30" cy="105" r="14" fill="#f6e3e5" stroke="none" /><circle cx="175" cy="110" r="10" fill="#f6e3e5" stroke="none" /></svg><span className="wave border-2 border-solid border-[#d18f99] rounded-[50%] h-[14px] left-1/2 absolute top-[78px] w-[40px]" /><span className="pinx left-1/2 absolute top-[18px] w-[46px] [animation:hover_1.8s_ease-in-out_infinite] [transition:transform_.7s_cubic-bezier(.3,1.6,.5,1)]"><svg className="block w-full [filter:drop-shadow(0_6px_5px_rgba(120,50,60,.3))]" viewBox="0 0 24 30"><path d="M12 29s9-8.4 9-15.6A9 9 0 0 0 3 13.4C3 20.6 12 29 12 29z" fill="#c9737f" /><circle cx="12" cy="12.5" r="3.6" fill="#fff" /></svg></span></div>{"\n      "}<span className="hint text-(--sage3) block [animation:pulse_2.2s_ease-in-out_infinite]">المسوا الدبوس 👆</span>{"\n    "}</button><div className="box grid grid-rows-[0fr] z-1 [transition:grid-template-rows_.9s_cubic-bezier(.2,.8,.2,1)]" id="bPlace"><div className="overflow-hidden transition-opacity duration-800 ease-[ease] delay-250"><div className="arch rounded-tl-[170px] rounded-tr-[170px] rounded-br-[16px] rounded-bl-[16px] [box-shadow:inset_0_0_0_6px_rgba(255,255,255,.35),0_10px_30px_rgba(80,90,70,.08)] max-w-[330px] [border:1px_solid_var(--line)]" style={{ marginTop: "20px" }}><div className="vn text-(--ink)">قاعة الياسمين</div><div className="va text-(--mute)">التجمع الخامس، القاهرة</div><a className="btn fill items-center border-[#b9727d]! rounded-[30px] [box-shadow:0_6px_16px_rgba(155,90,101,.25)] text-white cursor-pointer inline-flex gap-[8px] justify-center min-h-[44px] no-underline transition-transform duration-150 [border:1px_solid_var(--sage2)]" href={"https://www.google.com/maps/search/?api=1&query=%D9%82%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%20%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3%D8%8C%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9"} id="mapBtn" rel="noopener" target="_blank"><svg className="flex-none h-[17px] w-[17px]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s7-6.6 7-12.2A7 7 0 0 0 5 9.8C5 15.4 12 22 12 22zm0-9.5a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4z" /></svg><span>افتح الخريطة</span></a></div><div className="wait text-(--sage3)">مستنيينكم تنوّروا فرحتنا</div></div></div></section>
  );
}

function ImportedSection5() {
  return (
    <section className="relative text-center" id="album">
      <h2 className="rv in text-(--sage3) whitespace-pre-line z-1">لحظاتنا</h2>
      <svg className="orn rv d1 in text-(--sage2) block h-[14px] w-[120px] z-1" viewBox="0 0 120 14" fill="none" stroke="currentColor" strokeWidth=".9">
        <path d="M8 7h40M72 7h40" />
        <path d="M60 2c3 3 3 7 0 10-3-3-3-7 0-10zM50 7c4-3 7-3 10 0-3 3-6 3-10 0zm20 0c-4-3-7-3-10 0 3 3 6 3 10 0z" fill="currentColor" fillOpacity=".25" />
      </svg>
      <div className="alb rv d2 in gap-[14px] overflow-x-auto z-1 [scroll-snap-type:x_mandatory] [scrollbar-width:none]" id="alb">
        <figure className="aspect-[3/4] border-[5px] border-solid border-site-import-muted rounded-tl-[160px] rounded-tr-[160px] rounded-br-[14px] rounded-bl-[14px] [box-shadow:0_0_0_1px_var(--line),0_12px_26px_rgba(70,80,60,.16)] flex-[0_0_66%] overflow-hidden [scroll-snap-align:center]">
          <img className="block h-full object-cover w-full" src="/site-assets/f039247827a601ea.webp" alt="" loading="lazy" />
        </figure>
        <figure className="aspect-[3/4] border-[5px] border-solid border-site-import-muted rounded-tl-[160px] rounded-tr-[160px] rounded-br-[14px] rounded-bl-[14px] [box-shadow:0_0_0_1px_var(--line),0_12px_26px_rgba(70,80,60,.16)] flex-[0_0_66%] overflow-hidden [scroll-snap-align:center]">
          <img className="block h-full object-cover w-full" src="/site-assets/b6320221e38242ec.webp" alt="" loading="lazy" />
        </figure>
        <figure className="aspect-[3/4] border-[5px] border-solid border-site-import-muted rounded-tl-[160px] rounded-tr-[160px] rounded-br-[14px] rounded-bl-[14px] [box-shadow:0_0_0_1px_var(--line),0_12px_26px_rgba(70,80,60,.16)] flex-[0_0_66%] overflow-hidden [scroll-snap-align:center]">
          <img className="block h-full object-cover w-full" src="/site-assets/9660dbf78d8c2444.webp" alt="" loading="lazy" />
        </figure>
        <figure className="aspect-[3/4] border-[5px] border-solid border-site-import-muted rounded-tl-[160px] rounded-tr-[160px] rounded-br-[14px] rounded-bl-[14px] [box-shadow:0_0_0_1px_var(--line),0_12px_26px_rgba(70,80,60,.16)] flex-[0_0_66%] overflow-hidden [scroll-snap-align:center]">
          <img className="block h-full object-cover w-full" src="/site-assets/9f4292013177aba8.webp" alt="" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

function ImportedSection6() {
  return (
    <section className="relative text-center" id="dress"><h2 className="rv in text-(--sage3) whitespace-pre-line z-1">ألوان الحفل</h2><svg className="orn rv d1 in text-(--sage2) block h-[14px] w-[120px] z-1" viewBox="0 0 120 14" fill="none" stroke="currentColor" strokeWidth=".9"><path d="M8 7h40M72 7h40" /><path d="M60 2c3 3 3 7 0 10-3-3-3-7 0-10zM50 7c4-3 7-3 10 0-3 3-6 3-10 0zm20 0c-4-3-7-3-10 0 3 3 6 3 10 0z" fill="currentColor" fillOpacity=".25" /></svg><button className="tap2 rv d2 in border-0 cursor-pointer block z-1 [color:inherit]" type="button" aria-label="dress">{"\n      "}<div className="drs h-[150px] relative w-[120px]"><svg className="h-full w-full [animation:sway2_2.6s_ease-in-out_infinite] [filter:drop-shadow(0_10px_14px_rgba(150,80,90,.22))] [transition:transform_.6s_cubic-bezier(.3,1.5,.5,1)]" viewBox="0 0 120 150"><path d="M48 6c0 8 4 14 12 14s12-6 12-14l8 4-4 26c10 10 14 22 14 36l22 70H8l22-70c0-14 4-26 14-36L40 10z" fill="#ecbcc2" /><path d="M44 36c10 6 22 6 32 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".7" /><path d="M30 78 20 142M90 78l10 64M60 60v82" stroke="#fff" strokeWidth="1.4" opacity=".45" /><circle cx="60" cy="40" r="3" fill="#d9b56b" /></svg></div>{"\n      "}<span className="hint text-(--sage3) block [animation:pulse_2.2s_ease-in-out_infinite]">المسوا الفستان 👆</span>{"\n    "}</button><div className="box grid grid-rows-[0fr] z-1 [transition:grid-template-rows_.9s_cubic-bezier(.2,.8,.2,1)]" id="bDress"><div className="overflow-hidden transition-opacity duration-800 ease-[ease] delay-250"><div className="pal text-(--ink)" style={{ marginTop: "14px" }} id="palT">ألوان باستيل هادية</div><div className="text-(--mute) text-[16px]">بلاش · شامبين · لافندر</div><div className="dots flex flex-wrap gap-[16px] justify-center max-w-[330px]" id="dots"><div className="dot [box-shadow:0_8px_18px_rgba(70,70,60,.16),0_0_0_3px_rgba(255,255,255,.75),0_0_0_4px_var(--line)] h-[84px] overflow-hidden w-[84px]" style={{ background: "linear-gradient(118deg, rgb(213, 166, 169) 0%, rgb(242, 212, 214) 17%, rgb(232, 180, 184) 31%, rgb(200, 155, 158) 44%, rgb(239, 203, 205) 60%, rgb(232, 180, 184) 74%, rgb(209, 162, 166) 88%, rgb(238, 199, 202) 100%)" }} /><div className="dot [box-shadow:0_8px_18px_rgba(70,70,60,.16),0_0_0_3px_rgba(255,255,255,.75),0_0_0_4px_var(--line)] h-[84px] overflow-hidden w-[84px]" style={{ background: "linear-gradient(118deg, rgb(224, 211, 177) 0%, rgb(248, 240, 218) 17%, rgb(243, 229, 192) 31%, rgb(209, 197, 165) 44%, rgb(247, 237, 211) 60%, rgb(243, 229, 192) 74%, rgb(219, 206, 173) 88%, rgb(246, 236, 208) 100%)" }} /><div className="dot [box-shadow:0_8px_18px_rgba(70,70,60,.16),0_0_0_3px_rgba(255,255,255,.75),0_0_0_4px_var(--line)] h-[84px] overflow-hidden w-[84px]" style={{ background: "linear-gradient(118deg, rgb(179, 163, 207) 0%, rgb(220, 210, 238) 17%, rgb(195, 177, 225) 31%, rgb(168, 152, 194) 44%, rgb(213, 200, 234) 60%, rgb(195, 177, 225) 74%, rgb(176, 159, 203) 88%, rgb(210, 197, 233) 100%)" }} /></div><p className="dnote text-(--ink) max-w-[28ch]">يسعدنا تكونوا معانا بألوان باستيل هادية</p></div></div></section>
  );
}

function ImportedSection7() {
  return (
    <section className="relative text-center" id="rsvp">
      <h2 className="rv in text-(--sage3) whitespace-pre-line z-1">هتشاركونا فرحتنا؟</h2>
      <p className="sub rv d1 in text-(--mute) z-1" style={{ marginTop: "10px" }}>يسعدنا تأكيدكم في أقرب وقت</p>
      <button className="tap2 rv d2 in border-0 cursor-pointer block z-1 [color:inherit]" type="button" aria-label="envelope">
        <div className="env2 h-[146px] relative w-[220px] [perspective:700px]">
          <div className="bk rounded-[12px] [box-shadow:0_14px_28px_rgba(150,80,90,.22)] inset-0 absolute" />
          <div className="lt rounded-[8px] text-[#c98790] grid h-[120px] left-[12px] place-items-center absolute right-[12px] top-[12px] [transition:transform_1s_cubic-bezier(.3,0,.2,1)_.5s]">بكل الحب</div>
          <div className="fr rounded-[12px] inset-0 absolute z-2 [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]" />
          <div className="fl h-[88px] left-0 absolute right-0 top-0 z-3 [clip-path:polygon(0_0,100%_0,50%_100%)] [transition:transform_.8s_ease,z-index_0s_.4s]" />
          <img className="sl left-1/2 absolute top-[44px] transition-opacity duration-400 w-[150px] z-4 [clip-path:circle(13%_at_50%_32%)]" src="/site-assets/4dc005a5b8e4f892.webp" alt="" />
        </div>
        <span className="hint text-(--sage3) block [animation:pulse_2.2s_ease-in-out_infinite]">افتحوا الظرف 👆</span>
      </button>
      <div className="box grid grid-rows-[0fr] z-1 [transition:grid-template-rows_.9s_cubic-bezier(.2,.8,.2,1)]" id="bRsvp">
        <div className="overflow-hidden transition-opacity duration-800 ease-[ease] delay-250">
          <form className="grid gap-[16px] max-w-[340px] text-start" id="rf" noValidate>
            <div>
              <label className="f text-(--ink) block" htmlFor="rn">الاسم بالكامل</label>
              <div className="inp relative">
                <svg className="text-(--sage2) h-[16px] start-[13px] pointer-events-none absolute top-1/2 w-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1-4.5 4.2-6.5 8-6.5s7 2 8 6.5" />
                </svg>
                <input className={"outline-none [color:inherit] [transition:border-color_.2s,box-shadow_.2s] [&:focus]:[box-shadow:0_0_0_3px_rgba(201,135,144,.15)]"} type="text" id="rn" maxLength={60} autoComplete="name" />
              </div>
            </div>
            <div className="radio grid gap-[8px]" role="radiogroup"><label className="items-center cursor-pointer flex text-[17px] gap-[12px]"><input className={"appearance-none grid flex-none place-items-center [color:inherit] [&:focus]:[box-shadow:0_0_0_3px_rgba(201,135,144,.15)]"} type="radio" name="att" defaultValue="1" defaultChecked /><span>أكيد هحضر بكل سرور</span></label><label className="items-center cursor-pointer flex text-[17px] gap-[12px]"><input className={"appearance-none grid flex-none place-items-center [color:inherit] [&:focus]:[box-shadow:0_0_0_3px_rgba(201,135,144,.15)]"} type="radio" name="att" defaultValue="0" /><span>للأسف مش هقدر أحضر</span></label></div>
            <div id="cntBox">
              <span className="f text-(--ink) block">عدد الحضور (معاك)</span>
              <div className="step items-center rounded-[10px] flex justify-between max-w-[180px] [border:1px_solid_var(--line)]">
                <button className="border-0 rounded-[8px] text-(--sage3) cursor-pointer h-[40px] w-[40px]" type="button" id="minus" aria-label="-">−</button>
                <b className="text-(--sage3)" id="cnt">١</b>
                <button className="border-0 rounded-[8px] text-(--sage3) cursor-pointer h-[40px] w-[40px]" type="button" id="plus" aria-label="+">+</button>
              </div>
            </div>
            <div>
              <label className="f text-(--ink) block" htmlFor="rm">رسالة للعروسين (اختياري)</label>
              <textarea className={"min-h-[92px] outline-none resize-y [color:inherit] [transition:border-color_.2s,box-shadow_.2s] [&:focus]:[box-shadow:0_0_0_3px_rgba(201,135,144,.15)]"} id="rm" maxLength={300} />
            </div>
            <div className="text-[#a14a4a] text-[15px] min-h-[1.2em] text-center" id="err" role="alert" />
            <button className="btn fill items-center border-[#b9727d]! rounded-[30px] [box-shadow:0_6px_16px_rgba(155,90,101,.25)] text-white cursor-pointer inline-flex gap-[8px] justify-center min-h-[50px] no-underline transition-transform duration-150 w-full [border:1px_solid_var(--sage2)]" id="send" type="submit">
              <svg className="flex-none h-[17px] w-[17px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 11.5 21 3l-6.5 18-3-7.5L3 11.5zm8.5 2 2 5 4.3-12.1-11.3 5.4 5 1.7z" />
              </svg>
              <span>إرسال الرد</span>
            </button>
          </form>
          <div className="done rounded-[18px] hidden max-w-[340px] [border:1px_solid_var(--line)]" id="done" role="status">
            <svg className="text-(--sage2) h-[48px] w-[48px]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="24" cy="24" r="21" />
              <path d="m15 24.5 6 6 12-13" />
            </svg>
            <div className="big text-(--sage3)" id="dBig" />
            <p className="sub text-(--mute)" id="dSub" />
            <div className="row flex flex-wrap gap-[10px] justify-center">
              <a className="btn items-center rounded-[30px] text-(--sage3) cursor-pointer hidden! gap-[8px] justify-center min-h-[44px] no-underline transition-transform duration-150 [border:1px_solid_var(--sage2)]" id="dWa" rel="noopener" target="_blank">
                <span>ابعته كمان على واتساب</span>
              </a>
              <button className="btn items-center rounded-[30px] text-(--sage3) cursor-pointer inline-flex gap-[8px] justify-center min-h-[44px] no-underline transition-transform duration-150 [border:1px_solid_var(--sage2)]" type="button" id="dEdit">
                <span>تعديل الرد</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <p className="thanks rv in text-(--ink) z-1">شكرًا لردّكم، ولكم منّا كل الحب</p>
      <div className="sign rv d1 in text-(--sage3) z-1">حسام و ميرنا</div>
    </section>
  );
}
