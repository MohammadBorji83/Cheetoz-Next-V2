import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useMotion(scope: RefObject<HTMLDivElement | null>, flavor:number | null) {
  const entered = useRef(false);
  useGSAP(()=>{
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const section = scope.current!;
      section.querySelectorAll<HTMLElement>("[data-reveal]").forEach(el=>{
        gsap.from(el.children,{scrollTrigger:{trigger:el,start:"top 92%",once:true},
          opacity:0,y:24,duration:.5,stagger:.07,ease:"power3.out",clearProps:"transform,opacity"});
      });
      const scrollTrigger={trigger:".story-art",start:"top bottom",end:"bottom top",scrub:.6};
      gsap.fromTo(".left-pack",{rotation:-24,y:22},{rotation:-10,y:-22,ease:"none",scrollTrigger});
      gsap.fromTo(".right-pack",{rotation:23,y:38},{rotation:8,y:-14,ease:"none",scrollTrigger});
      gsap.fromTo(".scatter",{y:35},{y:-30,ease:"none",scrollTrigger});
      gsap.to(".ribbon > div",{xPercent:-2.5,ease:"none",scrollTrigger:{trigger:".ribbon",start:"top bottom",end:"bottom top",scrub:.4}});
      gsap.to(".hero .art",{yPercent:5,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:.5}});
    });
    return ()=>media.revert();
  },{scope});
  useGSAP((_,contextSafe)=>{
    // Resolve shared flavor URLs before playing the entrance exactly once.
    if(flavor === null) return;
    const art = scope.current!.querySelector<HTMLElement>(".hero .art")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const intro = !entered.current;
    let cancelled = false;
    let timeline: gsap.core.Timeline | undefined;
    const show = () => {
      entered.current = true;
      art.dataset.ready = "";
    };
    const finish = () => {
      cancelled = true;
      timeline?.progress(1);
      show();
    };
    const play = contextSafe!(()=>{
      if (cancelled) return;
      // If the CSS fallback has already shown the images, don't rewind them.
      if (intro && getComputedStyle(art).opacity !== "0") return show();
      const tl = gsap.timeline({defaults:{
        ease:"power2.out", clearProps:"transform,opacity", force3D:true
      }});
      timeline = tl;
      if (intro) {
        tl.from(".hero .explosion",{scale:.91,opacity:0,duration:.72},0)
          .from(".hero .ground",{scaleX:.85,opacity:0,duration:.7},0)
          .from(".hero .bag-motion",{yPercent:5,rotation:4,scale:.97,opacity:0,duration:.82},.035)
          .from(".hero .slice",{xPercent:17,yPercent:9,rotation:"+=10",opacity:0,duration:.78},.12)
          .from(".hero .curl",{xPercent:-14,yPercent:12,rotation:"-=9",opacity:0,duration:.78},.17)
          .from(".hero .pepper,.hero .crumbs",{xPercent:-7,yPercent:10,rotation:"-=6",opacity:0,duration:.74},.21)
          .from(".hero .seal",{yPercent:9,rotation:"+=7",opacity:0,duration:.6},.22)
          .from(".hero .rays,.hero .shine",{opacity:0,scale:.8,stagger:.04,duration:.44},.32);
      } else {
        tl.from(".hero .bag-motion",{xPercent:3,rotation:3,opacity:.55,duration:.4})
          .from(".hero .explosion",{scale:.95,duration:.42},0)
          .from(".hero .seal,.hero .flying",{yPercent:5,stagger:.025,duration:.36},0)
          .from(".headline span,.caption",{opacity:.3,y:6,stagger:.035,duration:.3},0);
      }
      show();
    });
    if (reduced.matches) return finish();
    reduced.addEventListener("change",finish);
    const images = Array.from(art.querySelectorAll("img"));
    Promise.allSettled(images.map(image=>image.decode())).then(play);
    return ()=>{
      cancelled = true;
      reduced.removeEventListener("change",finish);
    };
  },{scope,dependencies:[flavor],revertOnUpdate:true});
}
