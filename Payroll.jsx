import { useState } from "react";

const initCommissions = [
  {id:1,ref:"REF-001",agent:"Khalid Al Harthi",agentContact:"+968 9555 1234",client:"Badar Khalifa",site:"Villa - Al Mussanah",contractVal:12587,commRate:4,computed:503.48,status:"Settled",date:"2026-01-15",notes:"Project referral"},
  {id:2,ref:"REF-002",agent:"Nasser Al Siyabi",agentContact:"+968 9666 5678",client:"Tariq bin Ali",site:"Villa - Swiaq",contractVal:39922,commRate:2,computed:798.44,status:"Awaiting",date:"2026-02-20",notes:"Pending milestone collection"},
];

const empty = {ref:"",agent:"",agentContact:"",client:"",site:"",contractVal:"",commRate:"",computed:"",status:"Awaiting",date:new Date().toISOString().split("T")[0],notes:""};

export default function Commissions() {
  const [items, setItems] = useState(initCommissions);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(empty);
  const [filter, setFilter] = useState("All Referral Leads");
  const [search, setSearch] = useState("");

  const totalDisbursed = items.filter(i=>i.status==="Settled").reduce((s,i)=>s+i.computed,0);
  const totalOutstanding = items.filter(i=>i.status==="Awaiting").reduce((s,i)=>s+i.computed,0);

  const calcComputed = (val, rate) => (parseFloat(val)||0) * (parseFloat(rate)||0) / 100;

  const addItem = () => {
    if (!form.agent||!form.contractVal) return;
    const computed = calcComputed(form.contractVal, form.commRate);
    const ref = `REF-${String(items.length+1).padStart(3,"0")}`;
    setItems([{...form,id:Date.now(),ref,contractVal:parseFloat(form.contractVal),commRate:parseFloat(form.commRate),computed},...items]);
    setForm(empty); setShowForm(false);
  };

  const toggleStatus = (id) => setItems(items.map(i=>i.id===id?{...i,status:i.status==="Settled"?"Awaiting":"Settled"}:i));

  const filtered = items.filter(i =>
    (filter==="All Referral Leads"||(filter==="Disbursed and Settled"&&i.status==="Settled")||(filter==="Awaiting Client milestone"&&i.status==="Awaiting")) &&
    (i.agent.toLowerCase().includes(search.toLowerCase())||i.site.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{padding:24}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
        <div>
          <div style={{fontSize:22,fontWeight:800,color:"#0f172a",marginBottom:4}}>Referrals & Work Source Commission Ledger</div>
          <div style={{fontSize:13,color:"#64748b"}}>Log introduction leads, compute percentage-based commissions on contract value, and manage payouts</div>
        </div>
        <button onClick={()=>setShowForm(true)} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"10px 18px",fontSize:13,fontWeight:600,cursor:"pointer"}}>+ Register Sourcing Commission Lead</button>
      </div>

      {/* KPI */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
        {[
          {label:"TOTAL COMMISSIONS DISBURSED",value:totalDisbursed.toFixed(3),sub:"Lead payouts registered in cashbook ledger",color:"#10b981",icon:"👤"},
          {label:"OUTSTANDING COMMISSION OBLIGATIONS",value:totalOutstanding.toFixed(3),sub:"Pending milestone client collections",color:"#f59e0b",icon:"%"},
        ].map(c=>(
          <div key={c.label} style={{background:"#fff",borderRadius:12,padding:20,border:`1px solid #e2e8f0`,borderLeft:`4px solid ${c.color}`}}>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <div>
                <div style={{fontSize:10,color:"#64748b",fontWeight:600,letterSpacing:0.8,marginBottom:6}}>{c.label}</div>
                <div style={{fontSize:24,fontWeight:800,color:c.color}}>{c.value} <span style={{fontSize:12}}>OMR</span></div>
                <div style={{fontSize:11,color:"#94a3b8",marginTop:4}}>{c.sub}</div>
              </div>
              <div style={{fontSize:24,opacity:0.2}}>{c.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:16,border:"1px solid #e2e8f0"}}>
          <div style={{fontWeight:700,fontSize:15,color:"#0f172a",marginBottom:16}}>Register New Commission Lead</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["Agent Name","agent","text"],["Agent Contact","agentContact","text"],["Client / Customer","client","text"],["Site / Project","site","text"],["Contract Value (OMR)","contractVal","number"],["Commission Rate (%)","commRate","number"],["Date","date","date"]].map(([l,k,t])=>(
              <div key={k}>
                <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>{l}</div>
                <input type={t} value={form[k]} onChange={e=>{
                  const upd={...form,[k]:e.target.value};
                  if(k==="contractVal"||k==="commRate") upd.computed=calcComputed(k==="contractVal"?e.target.value:form.contractVal, k==="commRate"?e.target.value:form.commRate).toFixed(3);
                  setForm(upd);
                }} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box"}} />
              </div>
            ))}
            <div>
              <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Computed Payout (OMR)</div>
              <input value={form.computed} readOnly style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,background:"#f8fafc",color:"#10b981",fontWeight:700,boxSizing:"border-box"}} />
            </div>
            <div>
              <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Status</div>
              <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13}}>
                <option>Awaiting</option><option>Settled</option>
              </select>
            </div>
          </div>
          <div style={{marginTop:12}}>
            <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Notes</div>
            <input value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box"}} />
          </div>
          <div style={{display:"flex",gap:10,marginTop:14}}>
            <button onClick={addItem} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13,fontWeight:600}}>Register Lead</button>
            <button onClick={()=>setShowForm(false)} style={{background:"#f1f5f9",color:"#64748b",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13}}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{background:"#fff",borderRadius:12,border:"1px solid #e2e8f0",overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #f1f5f9",display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search Agent name or associated site..." style={{flex:1,minWidth:200,border:"1px solid #e2e8f0",borderRadius:8,padding:"8px 12px",fontSize:12,outline:"none"}} />
          {["All Referral Leads","Disbursed and Settled","Awaiting Client milestone"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{padding:"7px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:filter===f?"#0f172a":"#f1f5f9",color:filter===f?"#fff":"#64748b"}}>{f}</button>
          ))}
        </div>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead>
            <tr style={{background:"#f8fafc"}}>
              {["REGISTER REFERENCE","REFERRAL AGENT INFO","INTRODUCED CLIENT & SITE","INTRODUCED CONTRACT VALUATION","COMMISSION RATE %","COMPUTED PAYOUT (OMR)","SETTLEMENT STATUS","WRITE OFF"].map(h=>(
                <th key={h} style={{padding:"10px 14px",textAlign:"left",color:"#64748b",fontWeight:600,fontSize:11,letterSpacing:0.4}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 ? (
              <tr><td colSpan={8} style={{padding:"40px",textAlign:"center",color:"#94a3b8",fontStyle:"italic"}}>No commission records found.</td></tr>
            ) : filtered.map(i => (
              <tr key={i.id} style={{borderTop:"1px solid #f1f5f9"}}>
                <td style={{padding:"12px 14px",color:"#6366f1",fontWeight:700,fontFamily:"monospace"}}>{i.ref}</td>
                <td style={{padding:"12px 14px"}}>
                  <div style={{fontWeight:600,color:"#1e293b"}}>{i.agent}</div>
                  <div style={{fontSize:11,color:"#64748b"}}>{i.agentContact}</div>
                </td>
                <td style={{padding:"12px 14px"}}>
                  <div style={{fontWeight:600,color:"#1e293b"}}>{i.client}</div>
                  <div style={{fontSize:11,color:"#64748b"}}>{i.site}</div>
                </td>
                <td style={{padding:"12px 14px",color:"#1e293b",fontWeight:600}}>OMR {i.contractVal.toLocaleString()}</td>
                <td style={{padding:"12px 14px",color:"#6366f1",fontWeight:600}}>{i.commRate}%</td>
                <td style={{padding:"12px 14px",color:"#10b981",fontWeight:700}}>{i.computed.toFixed(3)}</td>
                <td style={{padding:"12px 14px"}}>
                  <span style={{background:i.status==="Settled"?"#ecfdf5":"#fef9c3",color:i.status==="Settled"?"#10b981":"#854d0e",borderRadius:20,padding:"3px 10px",fontSize:11,fontWeight:600}}>{i.status==="Settled"?"Disbursed & Settled":"Awaiting Client Milestone"}</span>
                </td>
                <td style={{padding:"12px 14px"}}>
                  <button onClick={()=>toggleStatus(i.id)} style={{background:"#f1f5f9",color:"#64748b",border:"none",borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:11}}>{i.status==="Settled"?"Mark Pending":"Mark Settled"}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
