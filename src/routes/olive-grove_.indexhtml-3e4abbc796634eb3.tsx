import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/olive-grove.indexhtml-3e4abbc796634eb3.css?raw";

export const Route = createFileRoute("/olive-grove_/indexhtml-3e4abbc796634eb3")({
  head: () => ({ meta: [{ title: "💌 آدم وسلمى · دعوة فرح" }] }),
  staticData: { importedDocument: { html: { "dir": "rtl", "lang": "ar" }, body: { "className": "locked" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="flag rounded-[99px] text-(--olive) text-[12px] fixed right-[12px] top-[12px] z-60" id="demoFlag">تجربة</div>
      <button className="items-center rounded-[50%] [box-shadow:rgba(0,0,0,0.35)_0px_6px_18px_-8px] text-(--olive) cursor-pointer flex h-[42px] justify-center left-[14px] pointer-events-none fixed top-[12px] transition-opacity duration-400 w-[42px] z-60 [border:0px] [font:inherit]" id="mu" type="button" aria-label="المزيكا">
        <svg className="pa hidden h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
        <svg className="pl block h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </button>
      <audio id="bgm" loop preload="none" />
      <div className="cursor-pointer inset-0 overflow-hidden fixed z-50 [-webkit-tap-highlight-color:transparent] [transition:opacity_1s,visibility_1s]" id="gate" role="button" tabIndex={0} aria-label="افتح الدعوة">
        <div className="scene inset-0 absolute [filter:brightness(0.9)_saturate(0.95)] [transition:transform_2.6s_cubic-bezier(0.2,0.7,0.2,1),filter_2s]" />
        <div className="bot inset-0 absolute [filter:drop-shadow(rgba(90,70,40,0.28)_0px_-6px_10px)]">
          <i className="l inset-0 absolute [clip-path:polygon(0px_47%,50.2%_47%,50.2%_100%,0px_100%)] [transition:clip-path_1.5s_cubic-bezier(0.55,0.05,0.25,1)_0.35s,-webkit-clip-path_1.5s_cubic-bezier(0.55,0.05,0.25,1)_0.35s]" />
          <i className="r inset-0 absolute [clip-path:polygon(49.8%_47%,100%_47%,100%_100%,49.8%_100%)] [transition:clip-path_1.5s_cubic-bezier(0.55,0.05,0.25,1)_0.35s,-webkit-clip-path_1.5s_cubic-bezier(0.55,0.05,0.25,1)_0.35s]" />
          <span className="seam bottom-0 left-1/2 absolute top-[47%] transition-opacity duration-300 delay-300 w-px" />
        </div>
        <div className="topw inset-0 absolute [transition:transform_1.6s_cubic-bezier(0.6,0,0.3,1)_0.15s,opacity_1s_0.9s]">
          <div className="top inset-0 absolute [filter:brightness(1.04)_saturate(0.9)]" />
          <svg className="h-full inset-0 pointer-events-none absolute w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <clipPath id="ogTop" clipPathUnits="objectBoundingBox">
                <path d="M0,0 H1 V0.505 C0.96,0.505 0.95,0.53 0.9,0.535 C0.83,0.54 0.76,0.56 0.68,0.585 C0.61,0.605 0.56,0.618 0.5,0.625 C0.44,0.618 0.39,0.605 0.32,0.585 C0.24,0.56 0.17,0.54 0.1,0.535 C0.05,0.53 0.04,0.505 0,0.505 Z" />
              </clipPath>
            </defs>
            <path d="M0,50.5 C4,50.5 5,53 10,53.5 C17,54 24,56 32,58.5 C39,60.5 44,61.8 50,62.5 C56,61.8 61,60.5 68,58.5 C76,56 83,54 90,53.5 C95,53 96,50.5 100,50.5" fill="none" stroke="#f7efe0" strokeWidth="5" vectorEffect="non-scaling-stroke" />
            <path d="M0,50.5 C4,50.5 5,53 10,53.5 C17,54 24,56 32,58.5 C39,60.5 44,61.8 50,62.5 C56,61.8 61,60.5 68,58.5 C76,56 83,54 90,53.5 C95,53 96,50.5 100,50.5" fill="none" stroke="rgba(150,120,70,.45)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" transform="translate(0 .35)" />
          </svg>
          <div className="seal aspect-square left-1/2 absolute top-[59.5%] w-[min(36vw,200px)] [filter:drop-shadow(rgba(80,50,10,0.4)_0px_8px_12px)]">
            <img className="h-full object-contain w-full" src="/site-assets/fb24a53ab768a176.webp" alt="" />
          </div>
        </div>
        <div className="tap bottom-[calc(64px_+_env(safe-area-inset-bottom))] left-0 absolute right-0 text-center transition-opacity duration-300">
          <span className="rounded-[99px] [box-shadow:rgba(0,0,0,0.4)_0px_8px_20px_-12px] text-(--olive) inline-block text-[14.5px] [animation:2s_ease-in-out_0s_infinite_normal_none_running_hint]">المسوا الختم لفتح الدعوة</span>
        </div>
      </div>
      <div id="app" aria-hidden="true">
        <header className="hero items-center text-[#fbf5e8] flex flex-col h-svh justify-end min-h-[560px] overflow-hidden text-center" style={{ backgroundImage: "url(\"/site-assets/b53ab5b7056102ef.webp\")" }} id="hero">
          <div className="k text-[14px] tracking-[0.12em]">يسعدنا دعوتكم تشاركونا فرحتنا</div>
          <h1 className="text-[clamp(48px,15vw,78px)] font-bold leading-[1.12] [text-shadow:rgba(0,0,0,0.35)_0px_4px_24px]">آدم<i className="text-[#f1dfb4] block text-[0.6em] not-italic leading-none">&amp;</i>سلمى</h1>
          <div className="d text-[20px] tracking-[0.2em]" dir="ltr">٢٤‎ · ‎٠٦‎ · ‎٢٠٢٧</div>
          <div className="sc bottom-[calc(20px_+_env(safe-area-inset-bottom))] text-[12.5px] left-1/2 [animation:2s_ease-in-out_0s_infinite_normal_none_running_hint]">انزلوا لتحت ↓</div>
        </header>
        <main className="relative" id="main">
          <section className="sec rv max-w-[540px] relative text-center">
            <div className="st-h items-center flex gap-[12px] justify-center">
              <img className="h-auto w-[52px] [filter:drop-shadow(rgba(90,60,10,0.25)_0px_4px_6px)]" src="/site-assets/0db42f557e03cb88.webp" alt="" />
              <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">حكاية حبنا</h2>
              <img className="h-auto w-[52px] [filter:drop-shadow(rgba(90,60,10,0.25)_0px_4px_6px)]" src="/site-assets/0db42f557e03cb88.webp" alt="" />
            </div>
            <div className="paper border border-solid border-[#b48a4a2e] rounded-tl-[6px] rounded-tr-[26px] rounded-br-[6px] rounded-bl-[26px] [box-shadow:rgba(60,50,20,0.55)_0px_18px_36px_-28px] relative">
              <p className="text-(--sub) text-[16.5px] whitespace-pre-line">كل حكاية حب ليها بداية، وحكايتنا بدأت بصدفة جميلة واتحولت لأجمل اختيار.
      النهارده، بقلوب مليانة فرحة وامتنان، جاهزين نبدأ أحلى فصل فيها.

      ويسعدنا تكونوا شهود على اللحظة اللي فيها قلبين بيبقوا بيت واحد، وتشاركونا يوم مستنيينه من زمان.</p>
            </div>
            <div className="st-ph max-w-[360px] relative">
              <img className="p aspect-[4/5] rounded-[28px] [box-shadow:rgba(60,40,10,0.6)_0px_18px_36px_-24px] block object-cover w-full" src="/site-assets/cd2029394e281e71.webp" alt="" />
              <img className="g bottom-[-38px] left-[-6%] absolute right-[-6%] w-[112%]" src="/site-assets/4b8008103b9a67df.webp" alt="" />
            </div>
          </section>
          <section className="sec rv max-w-[540px] relative text-center">
            <div className="kk text-(--olive2) text-[17px] italic">With love, by our side</div>
            <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">بمحبة، معانا</h2>
            <p className="q text-(--sub) text-[16px] italic max-w-[400px] whitespace-pre-line">ولا حاجة كانت هتكمل من غير الناس اللي سندونا وعلّمونا الحب من غير شروط</p>
            <div className="fam max-w-[420px] relative">
              <div className="cards grid gap-[10px] grid-cols-[1fr_1fr] relative z-1">
                <div className="rounded-[14px] [box-shadow:rgba(60,40,10,0.6)_0px_10px_20px_-16px]">
                  <b className="text-(--wood) block text-[12.5px] font-bold tracking-[0.08em]">أهل العروسة</b>
                  <span className="text-(--olive) block text-[19px] leading-normal whitespace-pre-line">الأستاذ أحمد
      والسيدة منى</span>
                </div>
                <div className="rounded-[14px] [box-shadow:rgba(60,40,10,0.6)_0px_10px_20px_-16px]">
                  <b className="text-(--wood) block text-[12.5px] font-bold tracking-[0.08em]">أهل العريس</b>
                  <span className="text-(--olive) block text-[19px] leading-normal whitespace-pre-line">الأستاذ محمود
      والسيدة هالة</span>
                </div>
              </div>
              <img className="bottom-0 left-[-4%] absolute right-[-4%] w-[108%]" src="/site-assets/13cf9e9778b982ac.webp" alt="" />
            </div>
          </section>
          <section className="sec rv max-w-[540px] relative text-center">
            <div className="kk text-(--olive2) text-[17px] italic">Our witnesses</div>
            <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">شهودنا</h2>
            <div className="heart aspect-[820/772] relative w-[min(88vw,370px)]">
              <img className="block h-full w-full" src="/site-assets/e16074707df7839d.webp" alt="" />
              <div className="in items-center flex flex-col top-1/5 right-[22%] bottom-[30%] left-[22%] justify-center absolute">
                <b className="text-(--olive) text-[clamp(21px,6.4vw,28px)] leading-[1.35] whitespace-pre-line">المهندس كريم سامي
      الدكتور طارق حسن</b>
              </div>
            </div>
            <p className="q text-(--sub) text-[16px] italic max-w-[400px] whitespace-pre-line">ممتنين لوجودكم جنبنا في أهم خطوة في حياتنا</p>
          </section>
          <section className="sec rv max-w-[540px] relative text-center">
            <img className="gar block w-[min(88%,400px)]" src="/site-assets/4b8008103b9a67df.webp" alt="" />
            <div className="kk text-(--olive2) text-[17px] italic">Counting down</div>
            <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">فاضل على يومنا</h2>
            <div className="cd grid gap-[18px] grid-cols-[1fr_1fr] max-w-[300px]" id="cd">
              <div className="items-center aspect-square border-[1.5px] border-solid border-[#b48a4a99] rounded-[50%] flex flex-col justify-center">
                <b className="text-(--olive) text-[46px] font-medium leading-none" id="cdD">٢٠٦</b>
                <span className="text-(--sub) text-[12.5px] tracking-[0.06em]">يوم</span>
              </div>
              <div className="items-center aspect-square border-[1.5px] border-solid border-[#b48a4a99] rounded-[50%] flex flex-col justify-center">
                <b className="text-(--olive) text-[46px] font-medium leading-none" id="cdH">٨</b>
                <span className="text-(--sub) text-[12.5px] tracking-[0.06em]">ساعة</span>
              </div>
              <div className="items-center aspect-square border-[1.5px] border-solid border-[#b48a4a99] rounded-[50%] flex flex-col justify-center">
                <b className="text-(--olive) text-[46px] font-medium leading-none" id="cdM">١٧</b>
                <span className="text-(--sub) text-[12.5px] tracking-[0.06em]">دقيقة</span>
              </div>
              <div className="items-center aspect-square border-[1.5px] border-solid border-[#b48a4a99] rounded-[50%] flex flex-col justify-center">
                <b className="text-(--olive) text-[46px] font-medium leading-none" id="cdS">٣٢</b>
                <span className="text-(--sub) text-[12.5px] tracking-[0.06em]">ثانية</span>
              </div>
            </div>
            <div className="today text-(--olive) hidden! text-[28px]" id="today">النهارده يومنا 🤍</div>
          </section>
          <section className="sec rv max-w-[540px] relative text-center">
            <p className="q text-(--sub) text-[16px] italic max-w-[400px] whitespace-pre-line">كل يوم بيقربنا أكتر من اللحظة اللي مستنيينها</p>
            <img className="bq block w-[180px]" style={{ marginTop: "18px" }} src="/site-assets/6667d51cfbad8a56.webp" alt="" />
            <div className="kk text-(--olive2) text-[17px] italic">When &amp; where</div>
            <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">إمتى وفين</h2>
            <p className="text-(--sub) text-[16.5px] whitespace-pre-line">هنا هنقول «قبلت»… وهنفضل نرقص لآخر الليل 🤍</p>
            <div className="sign aspect-[749/1092] relative w-[min(84vw,340px)]">
              <img className="block h-full w-full" src="/site-assets/d8c29737c513fd97.webp" alt="" />
              <a className="items-center rounded-[6px] text-[#f8eedb] flex flex-col h-[15.5%] justify-center left-[38%] leading-[1.2] absolute right-[13%] text-center no-underline top-[14%] [text-shadow:rgba(40,20,0,0.6)_0px_1px_2px]" href="#ev0">
                <b className="text-[clamp(17px,5.2vw,23px)] font-bold">كتب الكتاب</b>
                <span className="text-[11.5px]">٥ مساءً</span>
              </a>
              <a className="items-center rounded-[6px] text-[#f8eedb] flex flex-col h-[15%] justify-center left-1/5 leading-[1.2] absolute right-[14%] text-center no-underline top-[37%] [text-shadow:rgba(40,20,0,0.6)_0px_1px_2px]" href="#ev1">
                <b className="text-[clamp(17px,5.2vw,23px)] font-bold">حفل الزفاف</b>
                <span className="text-[11.5px]">٧:٣٠ مساءً</span>
              </a>
              <a className="items-center rounded-[6px] text-[#f8eedb] flex flex-col h-[12%] justify-center left-[19%] leading-[1.2] absolute right-[14%] text-center no-underline top-[55%] [text-shadow:rgba(40,20,0,0.6)_0px_1px_2px]" href="#ev2">
                <b className="text-[clamp(17px,5.2vw,23px)] font-bold">الحفلة والعشاء</b>
                <span className="text-[11.5px]">١٠ مساءً</span>
              </a>
            </div>
          </section>
          <ImportedSection />
          <section className="sec rv max-w-[540px] relative text-center">
            <img className="bq block w-[180px]" src="/site-assets/6667d51cfbad8a56.webp" alt="" />
            <div className="kk text-(--olive2) text-[17px] italic">Moments</div>
            <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">لحظات بتعرّفنا</h2>
            <p className="q text-(--sub) text-[16px] italic max-w-[400px] whitespace-pre-line">حتة من حكايتنا، متصورة في لقطات دافية</p>
            <div className="gal grid gap-[10px] grid-cols-[1fr_1fr]">
              <img className="aspect-[4/5] rounded-[16px] [box-shadow:rgba(60,40,10,0.7)_0px_14px_28px_-22px] block col-start-1 col-end-[-1] object-cover w-full" src="/site-assets/497c34b1ee937ad2.webp" alt="" loading="lazy" />
              <img className="aspect-[3/4] rounded-[16px] [box-shadow:rgba(60,40,10,0.7)_0px_14px_28px_-22px] block object-cover w-full" src="/site-assets/83965dd65dc84641.webp" alt="" loading="lazy" />
              <img className="aspect-[3/4] rounded-[16px] [box-shadow:rgba(60,40,10,0.7)_0px_14px_28px_-22px] block object-cover w-full" src="/site-assets/b53ab5b7056102ef.webp" alt="" loading="lazy" />
            </div>
          </section>
          <section className="sec rv max-w-[540px] relative text-center">
            <div className="text-(--olive2) text-[30px]">♫</div>
            <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">الأجواء</h2>
            <div className="hang max-w-[330px] relative">
              <img className="left-[-8%] absolute top-0 w-[116%]" src="/site-assets/4b8008103b9a67df.webp" alt="" />
              <div className="pp border border-solid border-[#b48a4a40] rounded-[4px] [box-shadow:rgba(60,40,10,0.6)_0px_14px_26px_-18px]">
                <i className="text-(--sub) block text-[14px] not-italic">الأجواء هتبقى مع</i>
                <b className="text-(--olive) block text-[26px]">فرقة الأوتار الذهبية</b>
              </div>
            </div>
            <img className="band aspect-[4/3] rounded-[18px] [box-shadow:rgba(60,40,10,0.7)_0px_18px_32px_-24px] block object-cover w-full" src="/site-assets/7587f9895c3b03ea.webp" alt="" loading="lazy" />
          </section>
          <ImportedSection2 />
          <section className="sec end rv max-w-[540px] relative text-center">
            <img className="gar block w-[min(88%,400px)]" src="/site-assets/4b8008103b9a67df.webp" alt="" />
            <div className="bl text-(--sub) text-[22px]">بكل حب،</div>
            <div className="nm text-(--olive) text-[42px] leading-[1.3]">آدم<i className="text-(--gold) block text-[0.7em] not-italic leading-none">&amp;</i>سلمى</div>
          </section>
          <footer className="text-(--sub) text-[13px] text-center">دعوة من <a className="text-(--olive) font-semibold no-underline" href="/" rel="noopener" target="_blank">فرحتنا</a> 🤍</footer>
        </main>
      </div>
      <a className="items-center rounded-[999px] bottom-[calc(16px_+_env(safe-area-inset-bottom))] [box-shadow:rgba(0,0,0,0.35)_0px_6px_16px_-6px,rgba(85,104,74,0.25)_0px_0px_0px_1px_inset] text-[#3c4733] flex gap-[4px] h-[38px] left-[14px] fixed no-underline z-2147483000 [backdrop-filter:blur(6px)] [direction:rtl]" style={{ transform: "translateY(0px)", opacity: "1" }} aria-label="رجوع للتصاميم" href="/indexhtml-213456c5dc963e03#designs" id="fhBack">
        <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
        <span>التصاميم</span>
      </a>
      <button className="on border border-solid border-[#ffffff8c] rounded-[50%] bottom-[calc(84px_+_env(safe-area-inset-bottom))] [box-shadow:rgba(0,0,0,0.25)_0px_6px_16px] text-white cursor-pointer grid h-[42px] place-items-center fixed right-[max(12px,env(safe-area-inset-right))] w-[42px] z-2147483000 [backdrop-filter:blur(8px)] [font:inherit] [transition:opacity_0.5s,transform_0.5s]" id="fhShare" type="button" aria-label="مشاركة">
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
    <section className="sec max-w-[540px] relative text-center" style={{ paddingTop: "0px" }}>
      <article className="paper ev rv border border-solid border-[#b48a4a2e] rounded-tl-[6px] rounded-tr-[26px] rounded-br-[6px] rounded-bl-[26px] [box-shadow:rgba(60,50,20,0.55)_0px_18px_36px_-28px] max-w-[460px] relative text-center" id="ev0">
        <h3 className="text-(--olive) text-[30px]">كتب الكتاب</h3>
        <div className="relative">
          <img className="aspect-[4/3] rounded-[16px] block object-cover w-full" src="/site-assets/74d8ea495ce1fae4.webp" alt="" loading="lazy" />
        </div>
        <div className="inf text-(--sub) text-[15.5px] leading-[1.9]"><b className="text-(--ink) block text-[18px]">📍 مسجد السلام، الشيخ زايد</b>الخميس ٢٤ يونيو ٢٠٢٧<br />الساعة ٥ مساءً</div>
        <div className="btns flex flex-wrap gap-[10px] justify-center">
          <a className="bt items-center rounded-[99px] text-[#fbf5e8] inline-flex text-[14.5px] font-semibold gap-[6px] h-[44px] no-underline" href={"https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B2%D8%A7%D9%8A%D8%AF"} rel="noopener" target="_blank">افتحوا في الخريطة ↗</a>
        </div>
      </article>
      <article className="paper ev rv border border-solid border-[#b48a4a2e] rounded-tl-[6px] rounded-tr-[26px] rounded-br-[6px] rounded-bl-[26px] [box-shadow:rgba(60,50,20,0.55)_0px_18px_36px_-28px] max-w-[460px] relative text-center" id="ev1">
        <h3 className="text-(--olive) text-[30px]">حفل الزفاف</h3>
        <div className="relative">
          <img className="aspect-[4/3] rounded-[16px] block object-cover w-full" src="/site-assets/e2b3476dfbe7bd40.webp" alt="" loading="lazy" />
          <span className="wel items-center text-[#fbf1dc] flex text-[clamp(30px,10vw,46px)] font-bold top-1/5 right-[19%] bottom-1/4 left-[21%] justify-center absolute [text-shadow:rgba(60,30,5,0.6)_0px_2px_3px,rgba(60,30,5,0.8)_0px_0px_1px]">أهلًا بيكم</span>
        </div>
        <div className="inf text-(--sub) text-[15.5px] leading-[1.9]"><b className="text-(--ink) block text-[18px]">📍 Olive Garden Venue، طريق مصر إسكندرية الصحراوي</b>الخميس ٢٤ يونيو ٢٠٢٧<br />الساعة ٧:٣٠ مساءً</div>
        <div className="btns flex flex-wrap gap-[10px] justify-center">
          <a className="bt items-center rounded-[99px] text-[#fbf5e8] inline-flex text-[14.5px] font-semibold gap-[6px] h-[44px] no-underline" href={"https://www.google.com/maps/search/?api=1&query=Olive%20Garden%20Venue%D8%8C%20%D8%B7%D8%B1%D9%8A%D9%82%20%D9%85%D8%B5%D8%B1%20%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%B1%D8%A7%D9%88%D9%8A"} rel="noopener" target="_blank">افتحوا في الخريطة ↗</a>
        </div>
      </article>
      <article className="paper ev rv border border-solid border-[#b48a4a2e] rounded-tl-[6px] rounded-tr-[26px] rounded-br-[6px] rounded-bl-[26px] [box-shadow:rgba(60,50,20,0.55)_0px_18px_36px_-28px] max-w-[460px] relative text-center" id="ev2">
        <h3 className="text-(--olive) text-[30px]">الحفلة والعشاء</h3>
        <div className="relative">
          <img className="aspect-[4/3] rounded-[16px] block object-cover w-full" src="/site-assets/8d1e31b9fa8661cf.webp" alt="" loading="lazy" />
        </div>
        <div className="inf text-(--sub) text-[15.5px] leading-[1.9]"><b className="text-(--ink) block text-[18px]">📍 Olive Garden Venue، طريق مصر إسكندرية الصحراوي</b>الخميس ٢٤ يونيو ٢٠٢٧<br />الساعة ١٠ مساءً</div>
        <div className="btns flex flex-wrap gap-[10px] justify-center">
          <a className="bt items-center rounded-[99px] text-[#fbf5e8] inline-flex text-[14.5px] font-semibold gap-[6px] h-[44px] no-underline" href={"https://www.google.com/maps/search/?api=1&query=Olive%20Garden%20Venue%D8%8C%20%D8%B7%D8%B1%D9%8A%D9%82%20%D9%85%D8%B5%D8%B1%20%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%B1%D8%A7%D9%88%D9%8A"} rel="noopener" target="_blank">افتحوا في الخريطة ↗</a>
        </div>
      </article>
      <div className="btns rv flex flex-wrap gap-[10px] justify-center">
        <button className="bt ln items-center rounded-[99px] [box-shadow:inset_0_0_0_1.5px_var(--line)] text-(--olive) cursor-pointer inline-flex text-[14.5px]! font-semibold! gap-[6px] h-[44px] no-underline [border:0px] [font:inherit]" id="ics" type="button">ضيفوا الفرح للتقويم 🗓️</button>
      </div>
    </section>
  );
}

function ImportedSection2() {
  return (
    <section className="sec rv max-w-[540px] relative text-center">
      <div className="kk text-(--olive2) text-[17px] italic">Kindly reply</div>
      <h2 className="text-(--olive) text-[33px] font-bold leading-[1.35]">مستنيين تأكيدكم</h2>
      <p className="text-(--sub) text-[16.5px] whitespace-pre-line">وجودكم جزء من فرحتنا… قولولنا هتكونوا معانا؟</p>
      <div className="paper border border-solid border-[#b48a4a2e] rounded-tl-[6px] rounded-tr-[26px] rounded-br-[6px] rounded-bl-[26px] [box-shadow:rgba(60,50,20,0.55)_0px_18px_36px_-28px] relative" style={{ marginTop: "16px" }}>
        <form className="text-right" id="rf" noValidate>
          <label className="l text-(--sub) block text-[13.5px] tracking-[0.02em]" htmlFor="rn">الاسم أو اسم العيلة</label>
          <input className="text-(--ink) text-[16px] outline-none w-full [font-family:inherit] [font-feature-settings:inherit] [font-kerning:inherit] [font-language-override:inherit] [font-optical-sizing:inherit] [font-size-adjust:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] [font-variation-settings:inherit] [font-weight:inherit] [line-height:inherit]" type="text" id="rn" autoComplete="name" placeholder="اكتب اسمك" />
          <div className="yn grid gap-[10px]">
            <button className="items-center rounded-[12px] [box-shadow:inset_0_0_0_1.5px_var(--olive)] text-(--olive) cursor-pointer flex flex-col text-[15px]! font-semibold! gap-[4px] [border:0px] [font:inherit]" type="button" aria-pressed="true"><i className="items-center rounded-[50%] shadow-none text-white flex text-[15px] not-italic h-[26px] justify-center w-[26px]" />أيوه، هحضر</button>
            <button className="items-center rounded-[12px] [box-shadow:inset_0_0_0_1.5px_var(--line)] text-(--olive) cursor-pointer flex flex-col text-[15px]! font-semibold! gap-[4px] [border:0px] [font:inherit]" type="button" aria-pressed="false"><i className="items-center rounded-[50%] [box-shadow:inset_0_0_0_1.5px_var(--olive2)] flex text-[15px] not-italic h-[26px] justify-center w-[26px]" />للأسف، مش هقدر</button>
          </div>
          <div id="cntBox">
            <label className="l text-(--sub) block text-[13.5px] tracking-[0.02em]">الكبار</label>
            <div className="ctr items-center rounded-[10px] flex justify-between [border:1.5px_solid_var(--line)]">
              <button className="text-(--olive) cursor-pointer text-[20px]! h-[40px] w-[42px] [border:0px] [font:inherit]" type="button">−</button>
              <b className="text-[19px]" id="ad">١</b>
              <button className="text-(--olive) cursor-pointer text-[20px]! h-[40px] w-[42px] [border:0px] [font:inherit]" type="button">+</button>
            </div>
            <div>
              <label className="l text-(--sub) block text-[13.5px] tracking-[0.02em]">الأطفال</label>
              <div className="ctr items-center rounded-[10px] flex justify-between [border:1.5px_solid_var(--line)]">
                <button className="text-(--olive) cursor-pointer text-[20px]! h-[40px] w-[42px] [border:0px] [font:inherit]" type="button">−</button>
                <b className="text-[19px]" id="ki">٠</b>
                <button className="text-(--olive) cursor-pointer text-[20px]! h-[40px] w-[42px] [border:0px] [font:inherit]" type="button">+</button>
              </div>
              <label className="chk items-center rounded-[10px] cursor-pointer flex text-[15px] gap-[10px] [border:1.5px_solid_var(--line)]"><input className="accent-(--olive) h-[20px] w-[20px]" type="checkbox" id="tr" /> محتاجين مواصلات</label>
              <label className="chk items-center rounded-[10px] cursor-pointer flex text-[15px] gap-[10px] [border:1.5px_solid_var(--line)]"><input className="accent-(--olive) h-[20px] w-[20px]" type="checkbox" id="st" /> محتاجين إقامة</label>
            </div>
          </div>
          <label className="l text-(--sub) block text-[13.5px] tracking-[0.02em]" htmlFor="rm">رسالة لينا (اختياري)</label>
          <textarea className="text-(--ink) text-[16px] min-h-[80px] outline-none resize-y w-full [font-family:inherit] [font-feature-settings:inherit] [font-kerning:inherit] [font-language-override:inherit] [font-optical-sizing:inherit] [font-size-adjust:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] [font-variation-settings:inherit] [font-weight:inherit] [line-height:inherit]" id="rm" placeholder="ألف مبروك 🤍" />
          <button className="send rounded-[10px] text-[#fbf5e8] cursor-pointer text-[17px]! font-bold! h-[52px] w-full [border:0px] [font:inherit]" id="send" type="submit">
            <span>تأكيد الحضور</span>
          </button>
          <div className="err text-[#b0412e] text-[14px] min-h-[1em] text-center" id="err" />
        </form>
        <div className="done hidden!" id="done">
          <b className="text-(--olive) block text-[30px]" id="dBig" />
          <p className="text-(--sub)" id="dSub" />
          <div className="btns flex flex-wrap gap-[10px] justify-center">
            <a className="bt items-center rounded-[99px] text-[#fbf5e8] hidden! text-[14.5px] font-semibold gap-[6px] h-[44px] no-underline" id="dWa" rel="noopener" target="_blank">ابعته كمان على واتساب</a>
            <button className="bt ln items-center rounded-[99px] [box-shadow:inset_0_0_0_1.5px_var(--line)] text-(--olive) cursor-pointer inline-flex text-[14.5px]! font-semibold! gap-[6px] h-[44px] no-underline [border:0px] [font:inherit]" id="dEdit" type="button">تعديل الرد</button>
          </div>
        </div>
      </div>
    </section>
  );
}
