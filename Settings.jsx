import { useState } from "react";

const initSubs=[
  {id:1,name:"Al Noor Plastering Works",contact:"+968 9123 4567",specialty:"Plastering",project:"Villa - Amerat (Samia)",contractAmount:5000,paid:1785,
    milestones:[
      {label:"Site Preparation",status:"Completed",date:"2026-02-10",amount:500},
      {label:"First Floor Plastering",status:"Completed",date:"2026-03-15",amount:2000},
      {label:"Second Floor Plastering",status:"In Progress",date:"",amount:1500},
      {label:"Final Inspection & Handover",status:"Pending",date:"",amount:1000},
    ]},
  {id:2,name:"Gulf Tiles & Interlock",contact:"+968 9876 5432",specialty:"Tiling & Interlock",project:"Villa - Amerat (Hana)",contractAmount:3200,paid:1900,
    milestones:[
      {label:"Material Delivery",status:"Completed",date:"2026-04-01",amount:800},
      {label:"Ground Floor Tiling",status:"Completed",date:"2026-04-20",amount:1100},
      {label:"Interlock Work",status:"In Progress",date:"",amount:900},
      {label:"Completion & Cleanup",status:"Pending",date:"",amount:400},
    ]},
];

const statusColor={"Completed":"#10b981","In Progress":"#f59e0b","Pending":"#94a3b8","Cancelled":"#ef4444"};
const statusBg={"Completed":"#ecfdf5","In Progress":"#fffbeb","Pending":"#f8fafc","Cancelled":"#fef2f2"};

export default function Subcontractors(){
  const [subs,setSubs]=useState(initSubs);
  const [selected,setSelected]=useState(null);
  const [showForm,setShowForm]=useState(false);
  const [newS,setNewS]=useState({name:"",contact:"",specialty:"",project:"",contractAmount:"",paid:0});

  const addSub=()=>{
    if(!newS.name)return;
    setSubs([...subs,{...newS,id:Date.now(),contractAmount:parseFloat(newS.contractAmount)||0,paid:parseFloat(newS.paid)||0,milestones:[]}]);
    setNewS({name:"",contact:"",specialty:"",project:"",contractAmount:"",paid:0});setShowForm(false);
  };

  const updateM=(subId,mIdx,field,val)=>{
    setSubs(subs.map(s=>s.id===subId?{...s,milestones:s.milestones.map((m,i)=>i===mIdx?{...m,[field]:val}:m)}:s));
  };
  const addM=(subId)=>setSubs(subs.map(s=>s.id===subId?{...s,milestones:[...s.milestones,{label:"New Milestone",status:"Pending",date:"",amount:0}]}:s));
  const selSub=subs.find(s=>s.id===selected?.id);

  return (
    <div style={{padding:24}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
        <div>
          <div style={{fontSize:22,fontWeight:800,color:"#0f172a",marginBottom:4}}>Subcontractors</div>
          <div style={{fontSize:13,color:"#64748b"}}>Manage subcontracted works, milestone progress, and payment tracking</div>
        </div>
        <button onClick={()=>setShowForm(true)} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"10px 18px",fontSize:13,fontWeight:600,cursor:"pointer"}}>+ Add Subcontractor</button>
      </div>

      {showForm&&(
        <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:16,border:"1px solid #e2e8f0"}}>
          <div style={{fontWeight:700,fontSize:15,color:"#0f172a",marginBottom:16}}>New Subcontractor</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["Company / Name","name","text"],["Contact","contact","text"],["Specialty","specialty","text"],["Assigned Project","project","text"],["Contract Amount (OMR)","contractAmount","number"],["Amount Paid (OMR)","paid","number"]].map(([l,k,t])=>(
              <div key={k}>
                <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>{l}</div>
                <input type={t} value={newS[k]} onChange={e=>setNewS({...newS,[k]:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box",outline:"none"}} />
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:10,marginTop:14}}>
            <button onClick={addSub} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13,fontWeight:600}}>Save</button>
            <button onClick={()=>setShowForm(false)} style={{background:"#f1f5f9",color:"#64748b",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13}}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{display:"grid",gridTemplateColumns:selected?"1fr 1.6fr":"repeat(auto-fill,minmax(300px,1fr))",gap:16}}>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {subs.map(s=>{
            const comp=s.milestones.filter(m=>m.status==="Completed").length;
            const tot=s.milestones.length;
            const pct=tot>0?Math.round((comp/tot)*100):0;
            return (
              <div key={s.id} onClick={()=>setSelected(s)} style={{background:"#fff",borderRadius:12,padding:18,cursor:"pointer",border:selected?.id===s.id?"2px solid #6366f1":"1px solid #e2e8f0"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <div style={{fontWeight:700,color:"#1e293b",fontSize:14}}>{s.name}</div>
                  <span style={{background:"#eef2ff",color:"#6366f1",borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:600}}>{s.specialty}</span>
                </div>
                <div style={{color:"#64748b",fontSize:12,marginBottom:10}}>{s.project}</div>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:8}}>
                  <span style={{color:"#10b981",fontWeight:600}}>Paid: OMR {s.paid.toLocaleString()}</span>
                  <span style={{color:"#f59e0b",fontWeight:600}}>Pending: OMR {(s.contractAmount-s.paid).toLocaleString()}</span>
                </div>
                <div style={{background:"#f1f5f9",borderRadius:4,height:5,marginBottom:6}}>
                  <div style={{width:`${pct}%`,background:"#10b981",borderRadius:4,height:5}} />
                </div>
                <div style={{fontSize:11,color:"#94a3b8"}}>{comp}/{tot} milestones completed · {pct}%</div>
              </div>
            );
          })}
        </div>

        {selected&&selSub&&(
          <div style={{background:"#fff",borderRadius:12,border:"1px solid #e2e8f0",overflow:"hidden"}}>
            <div style={{padding:"16px 20px",borderBottom:"1px solid #f1f5f9",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontWeight:700,color:"#1e293b",fontSize:15}}>{selSub.name}</div>
                <div style={{color:"#64748b",fontSize:12}}>{selSub.contact} · {selSub.specialty}</div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>addM(selSub.id)} style={{background:"#f1f5f9",color:"#475569",border:"none",borderRadius:8,padding:"5px 12px",cursor:"pointer",fontSize:12}}>+ Milestone</button>
                <button onClick={()=>setSelected(null)} style={{background:"#f1f5f9",color:"#475569",border:"none",borderRadius:8,padding:"5px 12px",cursor:"pointer"}}>✕</button>
              </div>
            </div>
            <div style={{padding:20}}>
              {(subs.find(s=>s.id===selSub.id)?.milestones||[]).map((m,i)=>(
                <div key={i} style={{display:"flex",gap:12,marginBottom:16}}>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
                    <div style={{width:28,height:28,borderRadius:"50%",background:statusBg[m.status],border:`2px solid ${statusColor[m.status]}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:statusColor[m.status],fontWeight:700,flexShrink:0}}>
                      {m.status==="Completed"?"✓":i+1}
                    </div>
                    {i<selSub.milestones.length-1&&<div style={{width:2,height:20,background:"#f1f5f9",margin:"4px 0"}} />}
                  </div>
                  <div style={{flex:1,background:"#f8fafc",borderRadius:10,padding:"12px 16px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                      <input value={m.label} onChange={e=>updateM(selSub.id,i,"label",e.target.value)} style={{background:"transparent",border:"none",color:"#1e293b",fontSize:13,fontWeight:600,flex:1,outline:"none"}} />
                      <span style={{color:"#10b981",fontSize:12,marginLeft:8,fontWeight:600}}>OMR {m.amount}</span>
                    </div>
                    <div style={{display:"flex",gap:8}}>
                      <select value={m.status} onChange={e=>updateM(selSub.id,i,"status",e.target.value)} style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:6,padding:"4px 8px",color:statusColor[m.status],fontSize:11,fontWeight:600}}>
                        {Object.keys(statusColor).map(s=><option key={s}>{s}</option>)}
                      </select>
                      <input type="date" value={m.date} onChange={e=>updateM(selSub.id,i,"date",e.target.value)} style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:6,padding:"4px 8px",color:"#64748b",fontSize:11}} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
