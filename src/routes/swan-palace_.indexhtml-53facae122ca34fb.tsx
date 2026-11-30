import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/swan-palace.indexhtml-53facae122ca34fb.css?raw";

export const Route = createFileRoute("/swan-palace_/indexhtml-53facae122ca34fb")({
  head: () => ({ meta: [{ title: "Swan Palace · فرحتنا" }] }),
  staticData: { importedDocument: { html: { "dir": "rtl", "lang": "ar" }, body: {  } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="inset-0 overflow-hidden pointer-events-none fixed z-1" id="vBack">
        <div className="bl inset-[-40px] absolute transition-opacity duration-1600 ease-[ease] delay-600 [filter:blur(22px)_saturate(.95)]" />
        <div className="stg aspect-[941/1672] left-1/2 absolute top-1/2 w-[min(100vw,100svh*941/1672)]">
          <div className="lay eb inset-0 absolute" />
        </div>
      </div>
      <ImportedSectionInvitation />
      <div className="inset-0 overflow-hidden pointer-events-none fixed z-3" id="vFront">
        <div className="stg aspect-[941/1672] left-1/2 absolute top-1/2 w-[min(100vw,100svh*941/1672)]">
          <div className="lay ep inset-0 absolute [filter:drop-shadow(0_-4px_8px_rgba(120,80,60,.14))]" />
          <div className="lay ef inset-0 absolute" />
        </div>
      </div>
      <div className="inset-0 overflow-hidden pointer-events-none fixed z-4" id="vClosed">
        <div className="bl inset-[-40px] absolute transition-opacity duration-1300 ease-[ease] delay-500 [filter:blur(22px)_saturate(.95)]" />
        <div className="stg aspect-[941/1672] left-1/2 absolute top-1/2 w-[min(100vw,100svh*941/1672)]">
          <div className="body inset-0 absolute">
            <div className="lay pk env inset-0 absolute [filter:drop-shadow(0_-3px_6px_rgba(120,80,60,.12))]" />
            <div className="half aspect-[1] left-[35.49%] absolute top-[50.24%] w-[28.91%]" />
          </div>
          <div className="flap h-[55.32%] left-0 absolute top-0 w-full">
            <div className="fb inset-0 absolute [backface-visibility:hidden]" />
            <div className="fw inset-0 absolute [backface-visibility:hidden]">
              <div className="ff env inset-0 absolute" />
              <div className="half aspect-[1] left-[35.49%] absolute top-[90.81%] w-[28.91%]" />
            </div>
          </div>
          <button className={"aspect-[1] cursor-pointer pointer-events-auto w-[28.91%] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--rose) [&:focus-visible]:outline-offset-4"} id="seal" type="button" aria-label="افتح الدعوة" />
        </div>
      </div>
      <button className="ctl rounded-[50%] text-(--rose2) cursor-pointer grid h-[44px] place-items-center fixed right-[14px] top-[max(14px,env(safe-area-inset-top))] w-[44px] z-60 [backdrop-filter:blur(8px)] [border:1px_solid_var(--line)]" id="lg" type="button" aria-label="اللغة / Language">EN</button>
      <button className="ctl off rounded-[50%] bottom-[max(16px,env(safe-area-inset-bottom))] text-(--rose2) cursor-pointer grid h-[44px] left-[14px] place-items-center fixed w-[44px] z-60 [backdrop-filter:blur(8px)] [border:1px_solid_var(--line)]" id="mu" type="button" aria-label="Music">
        <svg className="bars h-[20px] w-[20px]" viewBox="0 0 20 20" fill="currentColor">
          <rect x="3" y="5" width="2" height="11" rx="1" />
          <rect x="7.5" y="3" width="2" height="13" rx="1" />
          <rect x="12" y="6" width="2" height="10" rx="1" />
          <rect x="16" y="4" width="2" height="12" rx="1" />
        </svg>
      </button>
      <div className="flag rounded-[20px] text-white left-[14px] fixed top-[max(14px,env(safe-area-inset-top))] z-60" id="demoFlag">تجربة</div>
      <audio id="bgm" loop preload="none" />
      <a className="items-center rounded-[999px] bottom-[calc(16px_+_env(safe-area-inset-bottom))] text-[#3c4733] flex gap-[4px] h-[38px] left-[66px] fixed no-underline z-2147483000 [backdrop-filter:blur(6px)] [direction:rtl]" style={{ transform: "translateY(0px)", opacity: "1" }} aria-label="رجوع للتصاميم" href="/indexhtml-213456c5dc963e03#designs" id="fhBack">
        <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
        <span>التصاميم</span>
      </a>
      <button className="on border border-solid border-[#ffffff8c] rounded-[50%] bottom-[calc(84px_+_env(safe-area-inset-bottom))] text-white cursor-pointer grid h-[42px] place-items-center fixed right-[max(12px,env(safe-area-inset-right))] w-[42px] z-2147483000 [backdrop-filter:blur(8px)] [transition:opacity_0.5s,transform_0.5s]" id="fhShare" type="button" aria-label="مشاركة">
        <svg className="fill-none h-[20px] stroke-current w-[20px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 15V3.5M7.5 8 12 3.5 16.5 8" />
          <path d="M7 11H5.5v9.5h13V11H17" />
        </svg>
      </button>
    </>
  );
}

function ImportedSectionInvitation() {
  return (
    <section className="inset-0 fixed z-2" id="s3" aria-label="Invitation">
      <div className="clip inset-0 absolute" style={{ clipPath: "polygon(623.1px 77.5px, 912.9px 77.5px, 999.2px 166.4px, 999.2px 682.1px, 536.8px 682.1px, 536.8px 166.4px)" } as CSSProperties} id="clip" data-site-import-responsive="7">
        <div className="pal aspect-[850/1851] h-auto inset-0 absolute w-[min(100vw,100svh*850/1851)]" style={{ transform: "translate(-31.8316px, -270.584px) scale(1.16046)" }} id="pal" data-site-import-responsive="8"><div className="bg inset-0 absolute" /><i className="jet mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_30%,transparent_75%)] left-[47.8%] top-[79.6%] w-[4.4%] h-[5.2%]" /><i className="jet mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_30%,transparent_75%)] left-[41.4%] top-[82.3%] w-[3.4%] h-[3.6%]" /><i className="jet mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_30%,transparent_75%)] left-[55.2%] top-[82.3%] w-[3.4%] h-[3.6%]" /><i className="jet mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_30%,transparent_75%)] left-[27.3%] top-[78.7%] w-[3.2%] h-[3.8%]" /><i className="jet mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_30%,transparent_75%)] left-[68.9%] top-[78.7%] w-[3.2%] h-[3.8%]" /><i className="jet mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_30%,transparent_75%)] left-[8%] top-[81.6%] w-[3.6%] h-[4.6%]" /><i className="jet mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_30%,transparent_75%)] left-[88.2%] top-[81.6%] w-[3.6%] h-[4.6%]" /><i className="pool mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_35%,transparent_80%)] left-[24%] right-[24%] top-[85%] h-[11%]" /><i className="pool mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_35%,transparent_80%)] [left:0px] w-[21%] top-[84%] h-[5%]" /><i className="pool mix-blend-screen absolute [mask:radial-gradient(50%_50%_at_50%_50%,#000_35%,transparent_80%)] [right:0px] w-[21%] top-[84%] h-[5%]" /><div className="txt text-[min(4.3vw,1.98svh)] h-[34%] absolute top-[17%]" id="txt"><div className="sl items-center flex flex-col inset-0 justify-center pointer-events-none absolute text-center [transition:opacity_.7s_ease,filter_.7s_ease,transform_0s_linear_.75s]"><div className="bism text-(--rose2)" id="bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div><svg className="text-(--rose) h-[1.1em] w-[8.5em]" viewBox="0 0 150 18" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M4 9H58M92 9H146" opacity=".55" /><path d="M75 14.5c-5-3.6-8-6.2-8-9a3.6 3.6 0 0 1 8-1.6A3.6 3.6 0 0 1 83 5.5c0 2.8-3 5.4-8 9z" fill="currentColor" fillOpacity=".2" /><circle cx="62" cy="9" r="1.6" fill="currentColor" /><circle cx="88" cy="9" r="1.6" fill="currentColor" /></svg><div className="verse text-(--ink)" id="verse">﴿ وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾</div><div className="text-(--mute) text-[.82em]" id="ref">سورة الروم ٢١</div></div><div className="sl items-center hidden flex-col inset-0 justify-center pointer-events-none absolute text-center [transition:opacity_.7s_ease,filter_.7s_ease,transform_0s_linear_.75s]"><div className="mono text-(--rose)" id="mono">ع<i className="text-(--rose2)">&amp;</i>ل</div><div className="dnum text-(--rose2) tracking-[.32em] [direction:ltr]" id="dnum">20.05.2027</div></div><div className="sl items-center flex flex-col inset-0 justify-center pointer-events-none absolute text-center [transition:opacity_.7s_ease,filter_.7s_ease,transform_0s_linear_.75s]"><div className="msg text-(--rose2) whitespace-pre-line" id="msg">تحلو ليلتنا بحضوركم
    وتكتمل فرحتنا بوجودكم</div></div><div className="sl items-center flex flex-col inset-0 justify-center pointer-events-none absolute text-center [transition:opacity_.7s_ease,filter_.7s_ease,transform_0s_linear_.75s]"><div className="inv text-(--ink) whitespace-pre-line" id="inv">نتشرف بدعوتكم
    لحضور حفل خطوبة</div><div className="names text-(--rose2) whitespace-nowrap" id="names">عمر<i className="text-(--rose)">&amp;</i>ليلى</div></div><div className="sl items-center flex flex-col inset-0 justify-center pointer-events-none absolute text-center [transition:opacity_.7s_ease,filter_.7s_ease,transform_0s_linear_.75s]"><div className="lead text-(--rose2)" id="lead">وذلك بمشيئة الله تعالى</div><div className="items-center flex flex-col gap-[.55em]"><div className="row items-center text-(--ink) flex flex-col gap-[.15em]"><svg className="text-(--rose) h-[1.6em] w-[1.6em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></svg><span id="dDay">الخميس</span><span className="en tracking-[.12em] [direction:ltr]" id="dDate">20.05.2027</span></div><div className="row items-center text-(--ink) flex flex-col gap-[.15em]"><svg className="text-(--rose) h-[1.6em] w-[1.6em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg><span className="en tracking-[.12em] [direction:ltr]" id="dTime">7:00 PM</span></div><div className="row items-center text-(--ink) flex flex-col gap-[.15em]"><svg className="text-(--rose) h-[1.6em] w-[1.6em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></svg><a className="no-underline [color:inherit]" href={"https://www.google.com/maps/search/?api=1&query=%D9%82%D8%B5%D8%B1%20%D8%A7%D9%84%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D9%86%20%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3%D8%8C%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9"} id="dVenue" rel="noopener" target="_blank">قصر الياسمين<br /><small className="text-(--mute) text-[.86em]">التجمع الخامس، القاهرة</small></a></div></div></div></div></div>
      </div>
    </section>
  );
}
