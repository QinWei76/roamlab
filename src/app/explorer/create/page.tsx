"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/client";
import "./explorer.css";

type Explorer = { base:"original-male"|"original-female"; id:string; name:string; body:"compact"|"classic"|"tall"; skin:string; hairStyle:"short"|"swept"|"curly"|"long"; hairColor:string; beard:"none"|"stubble"|"mustache"|"goatee"|"short"|"full"; beardColor:string; jacket:string; pants:string; pack:string };

const colors={skin:["#F1C7A4","#DDA47E","#B97855","#875238","#543628"],hair:["#28211F","#503629","#8F593A","#D9B66E","#B95D35","#B8B9BB","#EEE9DF","#6B8DAA"],jacket:["#C87836","#5B785E","#5C7189","#A65B4A","#D1B98D"],pants:["#4C5148","#5B493D","#697282","#B49B7A"],pack:["#61745C","#B47B45","#4E6575","#8C554B"]};
const initial:Explorer={base:"original-male",id:"",name:"",body:"classic",skin:colors.skin[1],hairStyle:"swept",hairColor:colors.hair[1],beard:"none",beardColor:colors.hair[1],jacket:colors.jacket[0],pants:colors.pants[0],pack:colors.pack[0]};
type ExplorerRow={id:string;name:string;base_model:Explorer["base"];appearance:Partial<Explorer>|null;outfit:Partial<Explorer>|null;equipment:Partial<Explorer>|null;updated_at:string;is_active:boolean};
function fromRow(row:ExplorerRow):Explorer {
 const a=row.appearance??{},o=row.outfit??{},g=row.equipment??{};
 return {...initial,id:row.id,name:row.name,base:row.base_model,body:a.body??initial.body,skin:a.skin??initial.skin,hairStyle:a.hairStyle??initial.hairStyle,hairColor:a.hairColor??initial.hairColor,beard:a.beard??initial.beard,beardColor:a.beardColor??initial.beardColor,jacket:o.jacket??initial.jacket,pants:o.pants??initial.pants,pack:g.pack??initial.pack};
}
function Swatches({values,value,onChange}:{values:string[];value:string;onChange:(v:string)=>void}){return <div className="ex-swatches">{values.map(c=><button type="button" key={c} title={c} aria-label={c} aria-pressed={value===c} onClick={()=>onChange(c)} style={{background:c}} className={value===c?"selected":""}/>)}</div>}
function ExplorerFigure({e}:{e:Explorer}){
 const h=e.body==="compact"?0.93:e.body==="tall"?1.08:1;
 return <svg className="ex-figure" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 340" role="img" aria-label={e.name+" explorer preview"}>
 <ellipse cx="130" cy="316" rx="76" ry="11" fill="#1e170f" opacity=".28"/>
 <g transform={`translate(130 290) scale(1 ${h}) translate(-130 -290)`}>
 <path d="M92 213 L88 289 Q91 299 110 299 L125 299 L130 244 L137 299 L156 299 Q173 296 169 287 L166 213Z" fill={e.pants} stroke="#302d27" strokeWidth="4"/>
 <path d="M88 289 Q78 303 83 308 L123 308 L124 296 L104 291Z M137 296 L138 308 L179 308 Q182 300 166 289Z" fill="#43352c" stroke="#2b2421" strokeWidth="3"/>
 <rect x="163" y="152" width="31" height="91" rx="14" fill={e.pack} stroke="#403d2e" strokeWidth="4"/>
 <path d="M92 151 Q130 134 168 151 L180 229 Q131 244 80 229Z" fill={e.jacket} stroke="#593c2b" strokeWidth="4"/>
 <path d="M89 159 Q67 177 67 222 L79 229 L96 191 M171 159 Q190 175 192 222 L179 230 L164 190" fill={e.jacket} stroke="#593c2b" strokeWidth="4" strokeLinejoin="round"/>
 <path d="M68 221 Q66 242 77 242 Q87 241 81 223 M179 223 Q176 243 188 242 Q198 241 192 221" fill={e.skin} stroke="#855b46" strokeWidth="2"/>
 <path d="M125 161 L132 224" stroke="#5A4030" strokeWidth="3"/><circle cx="136" cy="189" r="3" fill="#E6C58E"/>
 <rect x="117" y="131" width="28" height="29" rx="10" fill={e.skin}/>
 <ellipse cx="130" cy="88" rx="53" ry="60" fill={e.skin} stroke="#95694e" strokeWidth="3"/>
 <path d={e.hairStyle==="short"?"M77 84 Q72 23 128 24 Q188 20 183 81 Q160 63 135 59 Q109 76 77 84Z":e.hairStyle==="swept"?"M76 91 Q66 25 130 20 Q186 18 183 84 Q169 55 146 53 Q116 82 76 91Z":e.hairStyle==="curly"?"M76 90 Q64 56 83 39 Q81 15 108 25 Q132 8 148 25 Q178 12 181 43 Q198 59 181 91 L170 66 Q126 75 90 69Z":"M77 82 Q68 20 128 21 Q190 18 182 86 L191 159 L170 157 L169 77 Q127 56 91 78 L91 156 L71 158Z"} fill={e.hairColor} stroke="#392c27" strokeWidth="3"/>
 <ellipse cx="110" cy="95" rx="4" ry="5" fill="#2b2523"/><ellipse cx="151" cy="95" rx="4" ry="5" fill="#2b2523"/>
 <path d="M130 97 L125 112 Q130 116 135 112" fill="none" stroke="#99684e" strokeWidth="2" strokeLinecap="round"/>
 {e.beard==="stubble"&&<path d="M93 119 Q99 147 130 146 Q161 146 168 119 Q130 136 93 119" fill={e.beardColor} opacity=".45"/>}
 {e.beard==="mustache"&&<path d="M130 123 Q112 115 103 126 Q117 133 130 126 Q144 133 157 126 Q148 115 130 123" fill={e.beardColor}/>}
 {e.beard==="goatee"&&<path d="M130 123 Q111 116 106 127 Q119 132 130 126 Q142 132 154 127 Q148 116 130 123 M117 136 Q130 164 143 136 Q130 144 117 136" fill={e.beardColor}/>}
 {e.beard==="short"&&<path d="M88 115 Q89 147 130 151 Q170 147 172 115 L161 127 Q130 144 99 127Z" fill={e.beardColor}/>}
 {e.beard==="full"&&<path d="M86 108 Q83 146 105 157 L130 170 L155 157 Q179 143 174 108 L162 125 Q130 142 98 125Z" fill={e.beardColor}/>}
 {e.beard==="none"&&<path d="M119 130 Q130 136 142 130" fill="none" stroke="#9a614c" strokeWidth="2" strokeLinecap="round"/>}
 </g></svg>;
}
export default function CreateExplorer(){
 const [e,setE]=useState<Explorer>(initial),[saved,setSaved]=useState(false);
 const [tab,setTab]=useState<"look"|"outfit"|"gear"|"details">("look");
 const [busy,setBusy]=useState(false),[message,setMessage]=useState(""),[needsLogin,setNeedsLogin]=useState(false);
 const [rows,setRows]=useState<ExplorerRow[]>([]);
 const [listState,setListState]=useState<"loading"|"ready"|"error">("loading");
 const [dirty,setDirty]=useState(false);
 const [editorVersion,setEditorVersion]=useState(0);
 const owner=useRef<string|null>(null);
 const loaded=useRef(false);
 const [identity,setIdentity]=useState<{name:string; signedIn:boolean}|null>(null);
 useEffect(()=>{
 let alive=true;
 let version=0;
 const client=createClient();
 async function loadIdentity(){
 const current=++version;
 try{
 const {data:{user},error}=await client.auth.getUser();
 if(!alive||current!==version)return;
 if(error||!user){owner.current=null;loaded.current=false;setRows([]);setListState("ready");setIdentity({name:"Guest Explorer",signedIn:false});return;}
 if(owner.current!==user.id){owner.current=user.id;loaded.current=false;setRows([]);setE(initial);setDirty(false);setSaved(false);setListState("loading");}
 const {data:profile}=await client.from("profiles").select("display_name").eq("id",user.id).maybeSingle();
 if(!alive||current!==version)return;
 setIdentity({name:profile?.display_name?.trim()||"Explorer",signedIn:true});
 const {data,error:listError}=await client.from("explorers").select("id,name,base_model,appearance,outfit,equipment,updated_at,is_active").eq("user_id",user.id).order("updated_at",{ascending:false});
 if(!alive||current!==version)return;
 if(listError){setListState("error");return;}
 const items=(data??[]) as ExplorerRow[];
 setRows(items);setListState("ready");
 if(!loaded.current){loaded.current=true;const requested=new URLSearchParams(window.location.search).get("edit");const first=requested==="new"?undefined:requested?items.find(x=>x.id===requested):items.find(x=>x.is_active)??items[0];if(first)setE(fromRow(first));else if(requested&&requested!=="new")setMessage("Explorer not found in your account.");}

 }catch{if(alive&&current===version)setIdentity(null);}
 }
 void loadIdentity();
 const {data:{subscription}}=client.auth.onAuthStateChange((event)=>{
 if(event==="SIGNED_OUT"){version++;owner.current=null;loaded.current=false;setRows([]);setDirty(false);setListState("ready");setIdentity({name:"Guest Explorer",signedIn:false});setE(initial);setSaved(false);}
 else if(event==="SIGNED_IN")void setTimeout(()=>{if(alive)void loadIdentity()},0);
 });
 window.addEventListener("focus",loadIdentity);
 return()=>{alive=false;subscription.unsubscribe();window.removeEventListener("focus",loadIdentity);};
 },[]);
 const update=(patch:Partial<Explorer>)=>{if(busy||listState==="loading")return;setDirty(true);setE(v=>({...v,...patch}));setSaved(false)};
 const save=async()=>{
 if(busy||listState!=="ready")return;
 setBusy(true);setSaved(false);setMessage("");setNeedsLogin(false);
 try{
 const client=createClient();
 const {data:{user},error:authError}=await client.auth.getUser();
 if(authError||!user){setNeedsLogin(true);setMessage("Sign in to save your explorer.");return;}
 if(owner.current!==user.id){setMessage("Account changed. Reload the page before saving.");return;}
 const name=e.name.trim();
 if(!name){setMessage("Please enter an explorer name.");const input=document.getElementById("explorer-name");input?.scrollIntoView({block:"center"});input?.focus();return;}
 const row={user_id:user.id,name,base_model:e.base,appearance:{body:e.body,skin:e.skin,hairStyle:e.hairStyle,hairColor:e.hairColor,beard:e.beard,beardColor:e.beardColor},outfit:{jacket:e.jacket,pants:e.pants},equipment:{pack:e.pack}};
 const query=e.id?client.from("explorers").update(row).eq("id",e.id).eq("user_id",user.id):client.from("explorers").insert(row);
 const {data,error}=await query.select("id,name,base_model,appearance,outfit,equipment,updated_at,is_active").single();
 if(error||!data)throw error??new Error("Explorer not saved");
 if(owner.current!==user.id)return;
 const item=data as ExplorerRow;setRows(v=>[item,...v.filter(x=>x.id!==item.id)]);setE(fromRow(item));setDirty(false);setSaved(true);
 }catch{setMessage("Unable to save your explorer. Please try again.");}finally{setBusy(false);}
 };
 function choose(id:string){
 if(busy||listState!=="ready")return;
 if(dirty&&!window.confirm("Discard unsaved changes?"))return;
 const item=rows.find(x=>x.id===id);
 setE(item?fromRow(item):{...initial,id:"",name:""});setEditorVersion(v=>v+1);setDirty(false);setSaved(false);setMessage("");setTab("look");
 }
 return <main className="ex-page"><div className="ex-shell">
 <header className="ex-header"><Link href="/">← Home</Link><span>ROAMLAB · EXPLORER STUDIO</span></header>
 <section aria-label="Current account" style={{display:"flex",alignItems:"center",gap:12,padding:"14px 0",borderBottom:"1px solid #70523a",marginBottom:16}}>
 <span aria-hidden="true" style={{display:"grid",placeItems:"center",width:44,height:44,borderRadius:"50%",background:"#59402b",color:"#e8ad72",flexShrink:0}}><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg></span>
 <div style={{flex:1,minWidth:0,overflowWrap:"anywhere"}}><small>{identity?.signedIn?"Welcome back":identity?"Welcome, explorer":"Account"}</small><div style={{fontWeight:600}}>{identity?.name??"Checking account…"}</div>{identity&&<small style={{color:identity.signedIn?"#a9c5a1":"#e9c69e"}}>{identity.signedIn?"Signed in":"Guest mode"}</small>}</div>
 <Link href={identity?.signedIn?"/me":"/login"} style={{border:"1px solid #a87950",borderRadius:6,padding:"10px 14px",color:"#e9c69e",textDecoration:"none",flexShrink:0}}>{identity?.signedIn?"ME":"Sign In"}</Link>
 </section>
 {identity?.signedIn&&<section style={{padding:"12px 0",marginBottom:16,borderBottom:"1px solid #70523a"}}>
 <label className="ex-label" htmlFor="saved-explorer">MY EXPLORERS</label>
 {listState==="loading"?<p>Loading your explorers…</p>:listState==="error"?<p role="alert">Unable to load explorers. <button className="ex-link" onClick={()=>window.location.reload()}>Retry</button></p>:<>
 <select id="saved-explorer" value={e.id} disabled={busy} onChange={event=>choose(event.target.value)} style={{width:"100%",padding:12,background:"#30271f",color:"#f5e8d3",border:"1px solid #a87950",borderRadius:6}}>
 <option value="">New Explorer</option>{rows.map(item=><option key={item.id} value={item.id}>{item.name} · {item.id.slice(0,8)}{item.is_active?" · Active":""}</option>)}
 </select>
 <div className="ex-options" style={{marginTop:12}}><button type="button" disabled={busy} onClick={()=>choose("")}>+ New Explorer</button></div>
 <p role="status">{e.id?"Editing saved explorer":"Creating new explorer"}{dirty?" · Unsaved changes":""}</p>
 </>}
 </section>}
 <div className="ex-heading"><p>CREATE YOUR EXPLORER</p><h1>Make your own legend.</h1><p>One explorer. Every adventure. Unmistakably yours.</p></div>
 <div style={{margin:"12px 0 18px"}}><label className="ex-label" htmlFor="explorer-name">Explorer Name *</label><input key={editorVersion} id="explorer-name" autoComplete="off" maxLength={28} required placeholder="Give your explorer a name" value={e.name} disabled={busy||listState==="loading"} onChange={event=>update({name:event.target.value})} style={{width:"100%",boxSizing:"border-box",padding:12,border:"1px solid #a87950",borderRadius:8,background:"#30271f",color:"#f5e8d3",font:"inherit"}}/><small style={{display:"block",marginTop:6,color:"#e9c69e"}}>Choose a name that makes this explorer yours.</small></div>
 <div className="ex-preview"><div className="ex-sun"/><div className="ex-mountains"/><ExplorerFigure e={e}/><span className="ex-preview-label">LIVE CHARACTER PREVIEW</span></div>
 <div className="ex-controls"><nav className="ex-tabs" aria-label="Explorer customization">{(["look","outfit","gear","details"] as const).map(t=><button type="button" key={t} aria-pressed={tab===t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}</nav>
 {tab==="look"&&<><label className="ex-label">Explorer Base</label><div className="ex-options">{([{id:"original-male",label:"Original Male"},{id:"original-female",label:"Original Female"}] as const).map(v=><button key={v.id} className={e.base===v.id?"active":""} onClick={()=>update({base:v.id})}>{v.label}</button>)}</div><label className="ex-label">Body Type</label><div className="ex-options">{(["compact","classic","tall"] as const).map(v=><button key={v} className={e.body===v?"active":""} onClick={()=>update({body:v})}>{v}</button>)}</div>
 <label className="ex-label">Skin Tone</label><Swatches values={colors.skin} value={e.skin} onChange={skin=>update({skin})}/>
 <label className="ex-label">Hair Style</label><div className="ex-options">{(["short","swept","curly","long"] as const).map(v=><button key={v} className={e.hairStyle===v?"active":""} onClick={()=>update({hairStyle:v})}>{v}</button>)}</div>
 <label className="ex-label">Hair Color</label><Swatches values={colors.hair} value={e.hairColor} onChange={hairColor=>update({hairColor})}/>
 <label className="ex-label">Facial Hair</label><div className="ex-options">{(["none","stubble","mustache","goatee","short","full"] as const).map(v=><button key={v} className={e.beard===v?"active":""} onClick={()=>update({beard:v})}>{v}</button>)}</div>
 {e.beard!=="none"&&<><label className="ex-label">Beard Color</label><Swatches values={colors.hair} value={e.beardColor} onChange={beardColor=>update({beardColor})}/><button className="ex-link" onClick={()=>update({beardColor:e.hairColor})}>Match hair color</button></>}
 </>}
 {tab==="outfit"&&<><label className="ex-label">Jacket</label><Swatches values={colors.jacket} value={e.jacket} onChange={jacket=>update({jacket})}/>
 <label className="ex-label">Pants</label><Swatches values={colors.pants} value={e.pants} onChange={pants=>update({pants})}/>
 </>}
 {tab==="gear"&&<><label className="ex-label">Backpack</label><Swatches values={colors.pack} value={e.pack} onChange={pack=>update({pack})}/>
 </>}
 {tab==="details"&&<><p>Explorer name: {e.name.trim()||"Not named yet"}</p><button className="ex-link" onClick={()=>{const input=document.getElementById("explorer-name");input?.scrollIntoView({block:"center"});input?.focus();}}>Edit Explorer Name</button></>}
 <button className="ex-save" disabled={busy||listState!=="ready"} onClick={save}>{busy?"Saving…":e.id?"Save Changes":"Save My Explorer"}</button>
 {message&&<p role="status">{message} {needsLogin&&<Link href="/login">Sign in</Link>}</p>}
 {saved&&<div className="ex-success" role="status">✓ Explorer saved to your account. <Link href="/adventure/create">Build Your Adventure →</Link></div>}
 <p className="ex-note">First interactive prototype: layered vector character. Character art is still a functional placeholder. Male and female base selection is stored, but the approved character artwork is not yet integrated.</p>
 </div></div></main>;
}
