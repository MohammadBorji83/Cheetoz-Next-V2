"use client";

import { useEffect, useRef, useState } from "react";
import { anchors, flavorIds, snackIds, type Copy } from "./copy";
import { Arrow, Burst, Globe, Picture, Ribbon, Stage, StoryArt } from "./Art";
import { useMotion } from "./motion";

function Header({copy:t,index}:{copy:Copy;index:number}) {
  const fa=t.language==="fa";
  const [open,setOpen]=useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);

  useEffect(()=>{
    const desktop=window.matchMedia("(min-width:768px)");
    const close=()=>setOpen(false);
    const escape=(event: KeyboardEvent)=>{
      if(event.key==="Escape"&&open){close();menuButton.current?.focus()}
    };
    desktop.addEventListener("change",close);
    window.addEventListener("keydown",escape);
    return ()=>{desktop.removeEventListener("change",close);window.removeEventListener("keydown",escape)};
  },[open]);

  return <header className="masthead">
    <a className="brand display" href="#home" onClick={()=>setOpen(false)}>{t.brand}</a>
    <div className="language">
      <a className="locale" lang={fa?"en":"fa"} aria-label={t.switchTo}
         href={(fa?"/en/":"/")+(index?"?flavor="+flavorIds[index]:"")}>
        <Globe/>{fa?"EN":"فا"}
      </a>
      <span>{t.concept}</span>
    </div>
    <button className="toggle" ref={menuButton} aria-controls="navigation" aria-expanded={open}
      aria-label={open?t.close:t.menu} onClick={()=>setOpen(!open)}><i/><i/><i/></button>
    <nav id="navigation" aria-label={t.menu} className={open?"opened":""} onClick={()=>setOpen(false)}>
      {anchors.map((anchor,i)=><a href={"#"+anchor} key={anchor}>{t.nav[i]}<Arrow/></a>)}
      <a className="cta" href="#flavors">{t.action}<Arrow/></a>
    </nav>
  </header>
}

function Pager({copy:t,index,count,change}:{copy:Copy;index:number;count:number;change:(n:number)=>void}) {
  const numbers=new Intl.NumberFormat(t.language,{minimumIntegerDigits:2});
  return <div className="pager" dir="ltr">
    <button className="round" aria-label={t.previous} onClick={()=>change((index+count-1)%count)}><Arrow className="back"/></button>
    <span>{numbers.format(index+1)} &nbsp;/&nbsp; {numbers.format(count)}</span>
    <button className="round" aria-label={t.next} onClick={()=>change((index+1)%count)}><Arrow/></button>
  </div>
}

function Collection({copy:t}:{copy:Copy}){
  const [active,setActive]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  return <section className="collection section" id="collection" aria-labelledby="lineup">
    <h2 id="lineup">{t.collection}</h2><p>{t.prompt}</p>
    <div className="products" data-reveal>
      {snackIds.map((id,i)=><button key={id} className={"product "+id} aria-haspopup="dialog"
        onClick={()=>{setActive(i);dialog.current?.showModal()}}>
        <span className="arch"><Picture id={id}/><Burst points={4} ratio={.25} className="shine"/></span>
        <strong>{t.snacks[i][0]}</strong><Arrow/>
      </button>)}
    </div>
    <dialog ref={dialog} aria-labelledby="product-name" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className={"detail "+snackIds[active]}>
        <button className="round close" aria-label={t.close} onClick={()=>dialog.current?.close()}>×</button>
        <div className="arch"><Picture key={active} id={snackIds[active]} eager/></div>
        <div aria-live="polite">
          <h3 id="product-name">{t.snacks[active][0]}</h3>
          <p>{t.snacks[active][1]}</p>
        </div>
        <Pager copy={t} index={active} count={snackIds.length} change={setActive}/>
      </div>
    </dialog>
  </section>
}

export default function Landing({copy:t}:{copy:Copy}){
  const root=useRef<HTMLDivElement>(null);
  const [selection,setIndex]=useState<number | null>(null);
  const index=selection ?? 0;
  const touch=useRef<{x:number;y:number}|null>(null);
  const flavor=t.flavors[index], fa=t.language==="fa";
  useMotion(root,selection);
  useEffect(()=>{
    const requested=new URLSearchParams(location.search).get("flavor");
    const start=flavorIds.findIndex(id=>id===requested);
    setIndex(start < 0 ? 0 : start);
  },[]);
  function select(next:number){
    setIndex(next);
    const url=new URL(location.href);
    if(next===0)url.searchParams.delete("flavor");
    else url.searchParams.set("flavor",flavorIds[next]);
    url.hash="";
    history.replaceState(history.state,"",url);
  }
  return <div className="site" id="home" ref={root}>
    <a href="#main" className="skip">{t.skip}</a>
    <Header copy={t} index={index}/>
    <main id="main">
      <section className={"hero "+flavorIds[index]} aria-label={flavor.label}>
        <div className="eyebrow"><span className="taste" aria-hidden="true"><i/><i/><i/></span>{flavor.label}</div>
        <h1 className="headline" aria-live="polite" aria-atomic="true">
          <span>{flavor.title[0]}</span>{" "}<span>{flavor.title[1]}</span>
        </h1>
        <div className="visual" onTouchStart={e=>{
          const p=e.touches[0];touch.current={x:p.clientX,y:p.clientY}
        }} onTouchEnd={e=>{
          if(!touch.current)return;
          const p=e.changedTouches[0], dx=p.clientX-touch.current.x, dy=p.clientY-touch.current.y;
          if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)select((index+(dx<0?1:2))%3);
          touch.current=null;
        }}>
          <Stage index={index} flavor={flavor}/>
        </div>
        <Pager copy={t} index={index} count={3} change={select}/>
        <p className="caption">{flavor.caption}</p>
        <a href="#flavors" className="cta">{t.action}<Arrow/></a>
      </section>
      <Ribbon words={flavor.words}/>
      <section className="flavors section" id="flavors" aria-labelledby="flavor-title">
        <div className="section-title" data-reveal>
          <h2 id="flavor-title">{t.indexTitle}</h2>
          <span>{t.indexNote}</span>
        </div>
        <div className="choices" data-reveal>
          {t.flavors.map((item,i)=><button key={flavorIds[i]} className={"choice "+flavorIds[i]}
            aria-pressed={i===index} onClick={()=>{
              select(i);window.scrollTo({top:0});root.current?.querySelector<HTMLButtonElement>(".hero .pager button")?.focus({preventScroll:true});
            }}>
            <span className="id-number">0{i+1}</span>
            <span className="mini"><Burst points={13} ratio={.76}/><Picture id={flavorIds[i]}/></span>
            <strong className="display">{item.name}</strong>
            <span className="desc">{item.description}</span>
            <span className="round"><Arrow/></span>
          </button>)}
        </div>
      </section>
      <section className="story section" id="story" aria-labelledby="story-title">
        <div className="story-text" data-reveal>
          <strong>{t.storyLabel}</strong>
          <h2 id="story-title">{t.storyTitle}</h2>
          <p>{t.story}</p>
        </div>
        <StoryArt/>
      </section>
      <ul className="perks" data-reveal>
        {t.perks.map(([title,desc],i)=><li key={title}>
          <Picture id={["crisp","pepper","crumbs"][i]}/>
          <div><h3>{title}</h3><p>{desc}</p></div>
        </li>)}
      </ul>
      <Collection copy={t}/>
    </main>
    <footer>
      <div className="final" data-reveal>
        <h2>{t.final}</h2><p>{t.question}</p>
        <a href="#flavors" className="cta">{t.action}<Arrow/></a>
      </div>
      <Picture id="crumbs" className="foot-left"/>
      <Picture id="crisp" className="foot-right"/>
      <Burst points={4} ratio={.25} className="shine"/>
      <div className="credits"><span>{t.credit}</span><span dir="ltr">Mohammad Borji　/　Portfolio</span></div>
    </footer>
  </div>
}
