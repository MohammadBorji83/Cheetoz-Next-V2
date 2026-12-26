import Image from "next/image";
import type { Copy } from "./copy";
import { flavorIds } from "./copy";

export function Picture({id, alt="", className="", eager=false}: {
  id:string; alt?:string; className?:string; eager?:boolean;
}) {
  const full = flavorIds.some(key=>key===id);
  const square = ["crisp","curl","pepper","crumbs"].includes(id);
  return <Image src={"/media/"+id+".webp"} alt={alt} draggable={false}
    className={className} width={square?480:full?400:242} height={square?480:full?494:300}
    loading={eager?"eager":"lazy"} fetchPriority={eager&&full?"high":"auto"} />;
}

export function Arrow({className=""}:{className?:string}) {
  return <svg className={"arrow "+className} width="28" height="28" aria-hidden="true" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 14h22m-9-9 9 9-9 9"/></svg>;
}
export function Globe(){
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.85" stroke="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>
}

export function Burst({points=15,ratio=.72,className=""}:{points?:number;ratio?:number;className?:string}) {
  const vertices = Array.from({length:points*2},(_,i)=>{
    const angle=Math.PI*i/points, radius=(i%2?ratio:1)*50;
    return (50+Math.sin(angle)*radius).toFixed(2)+","+(50-Math.cos(angle)*radius).toFixed(2);
  });
  return <svg className={"burst "+className} aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points={vertices.join(" ")} fill="currentColor"/></svg>;
}
export function Stage({index,flavor}:{index:number;flavor:Copy["flavors"][number]}) {
  return <div className="art" dir="ltr">
    <Burst className="explosion" />
    <div className="ground" />
    <div className="bag-motion"><Picture id={flavorIds[index]} className="bag" alt={flavor.label} eager /></div>
    <Picture id="crisp" className="flying slice" eager />
    <Picture id="curl" className="flying curl" eager />
    <Picture id={index?"crumbs":"pepper"} className={"flying "+(index?"crumbs":"pepper")} eager />
    <Burst points={4} ratio={.25} className="shine one" /><Burst points={4} ratio={.25} className="shine two" />
    <svg className="rays" viewBox="0 0 90 76" aria-hidden="true" stroke="currentColor" strokeWidth="9" strokeLinecap="round"><path d="M9 49 29 7M26 58 57 23M45 67 81 47"/></svg>
    <div className="seal"><Burst points={8} ratio={.55}/><span>{flavor.seal}</span></div>
  </div>
}
export function Ribbon({words}:{words:string[]}) {
  return <div className="ribbon" aria-hidden="true">
    <div>{[...words,...words].map((word,i)=><span key={i}>{word}<Burst points={8} ratio={.54}/></span>)}</div>
  </div>
}
export function StoryArt(){
  return <div className="story-art" dir="ltr" aria-hidden="true">
    <Burst points={20} ratio={.89} className="sunburst"/>
    <Picture id="salt" className="left-pack"/>
    <Picture id="vinegar" className="right-pack"/>
    <Picture id="crumbs" className="scatter"/>
    <Burst points={4} ratio={.25} className="shine one"/><Burst points={4} ratio={.25} className="shine two"/>
  </div>
}
