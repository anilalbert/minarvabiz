import { useState } from "react";

const cats = ["Project Payment","Materials","Payroll","Equipment","Subcontractor","Commission","Transport","Miscellaneous"];
const initEntries = [
  {id:1,date:"2026-02-14",desc:"Advance Payment — Badar Khalifa (Villa Al Mussanah)",type:"Credits (Income)",cat:"Project Payment",amount:1000,ref:"INV-001",site:"Villa Al Mussanah"},
  {id:2,date:"2026-03-01",desc:"Cement & Sand Purchase — Site Materials",type:"Debits (Payouts)",cat:"Materials",amount:450,ref:"VCH-001",site:"Villa Al Mussanah"},
  {id:3,date:"2026-03-15",desc:"Payment — Samia bint Khalfan (Amerat)",type:"Credits (Income)",cat:"Project Payment",amount:7400,ref:"INV-002",site:"Villa Amerat"},
  {id:4,date:"2026-04-01",desc:"Payroll — March 2026",type:"Debits (Payouts)",cat:"Payroll",amount:1240,ref:"PAY-003",site:""},
  {id:5,date:"2026-04-30",desc:"Payment — Hilal bin Khalifa (Mussanah)",type:"Credits (Income)",cat:"Project Payment",amount:5000,ref:"INV-003",site:"Villa Mussanah"},
  {id:6,date:"2026-05-10",desc:"Payment — Tariq bin Ali (Foundation — Swiaq)",type:"Credits (Income)",cat:"Project Payment",amount:5800,ref:"INV-004",site:"Villa Swiaq"},
];

const empty = {date:new Date().toISOString().split("T")[0],desc:"",type:"Credits (Income)",cat:"Project Payment",amount:"",ref:"",site:""};

export default function Ledger() {
  const [entries, setEntries] = useState(initEntries);
  const [filter, setFilter] = useState("All double entries");
  const [catFilter, setCatFilter] = useState("All Categories");
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(empty);

  const applyPreset = (p) => {
    const now = new Date();
    if (p==="This Month") { setStartDate(`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-01`); setEndDate(now.toISOString().split("T")[0]); }
    if (p==="Last 30 Days") { const d=new Date(now-30*86400000); setStartDate(d.toISOString().split("T")[0]); setEndDate(now.toISOString().split("T")[0]); }
    if (p==="This Year") { setStartDate(`${now.getFullYear()}-01-01`); setEndDate(now.toISOString().split("T")[0]); }
    if (p==="Reset") { setStartDate(""); setEndDate(""); }
  };

  const filtered = entries.filter(e =>
    (filter==="All double entries" || e.type===filter) &&
    (catFilter==="All Categories" || e.cat===catFilter) &&
    (e.desc.toLowerCase().includes(search.toLowerCase()) || e.ref.toLowerCase().includes(search.toLowerCase()) || e.site.toLowerCase().includes(search.toLowerCase())) &&
    (!startDate || e.date>=startDate) &&
    (!endDate || e.date<=endDate)
  ).sort((a,b) => new Date(b.date)-new Date(a.date));

  const totalIncome = entries.filter(e=>e.type==="Credits (Income)").reduce((s,e)=>s+e.amount,0);
  const totalExpense = entries.filter(e=>e.type==="Debits (Payouts)").reduce((s,e)=>s+e.amount,0);
  const netBalance = totalIncome - totalExpense;

  const addEntry = () => {
    if (!form.desc||!form.amount) return;
    setEntries([{...form,id:Date.now(),amount:parseFloat(form.amount)},...entries]);
    setForm(empty); setShowForm(false);
  };

  return (
    <div style={{padding:24}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
        <div>
          <div style={{fontSize:22,fontWeight:800,color:"#0f172a",marginBottom:4}}>Omani Cashbook Ledger Accounts</div>
          <div style={{fontSize:13,color:"#64748b"}}>Track all operational cash flow movements (Credits In & Debits Spent) in full OMR double-entry format</div>
        </div>
        <button onClick={()=>setShowForm(!showForm)} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"10px 18px",fontSize:13,fontWeight:600,cursor:"pointer"}}>+ Record Receipt / Voucher</button>
      </div>

      {/* Period Selector */}
      <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:16,border:"1px solid #e2e8f0"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
          <span style={{fontSize:16}}>📅</span>
          <div>
            <div style={{fontWeight:700,color:"#0f172a",fontSize:13}}>SOVEREIGN CASHBOOK PERIOD SELECTOR</div>
            <div style={{fontSize:11,color:"#64748b"}}>Narrow down audits, statement metrics, cash flows, and pay records</div>
          </div>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"flex-end",flexWrap:"wrap"}}>
          <div><div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>START DATE</div>
            <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} style={{border:"1px solid #e2e8f0",borderRadius:8,padding:"8px 12px",fontSize:12}} /></div>
          <div><div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>END DATE</div>
            <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} style={{border:"1px solid #e2e8f0",borderRadius:8,padding:"8px 12px",fontSize:12}} /></div>
          <div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>QUICK PRESETS</div>
          {["This Month","Last 30 Days","This Year","Reset"].map(p=>(
            <button key={p} onClick={()=>applyPreset(p)} style={{padding:"8px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:p==="Reset"?"#0f172a":"#f1f5f9",color:p==="Reset"?"#fff":"#64748b"}}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:16}}>
        {[
          {label:"CUMULATIVE RECEIPT CREDITS",value:totalIncome.toFixed(3),unit:"OMR",sub:"Funds added to bank",color:"#10b981",border:"#10b981"},
          {label:"OPERATIONAL DEBIT PAYMENTS",value:totalExpense.toFixed(3),unit:"OMR",sub:"Site expenses disbursed",color:"#ef4444",border:"#ef4444"},
          {label:"VAULT NET LIQUID BALANCE",value:netBalance.toFixed(3),unit:"OMR",sub:"Available construction liquidity",color:"#6366f1",border:"#6366f1"},
        ].map(c=>(
          <div key={c.label} style={{background:"#fff",borderRadius:12,padding:20,border:`1px solid #e2e8f0`,borderLeft:`4px solid ${c.border}`}}>
            <div style={{fontSize:10,color:"#64748b",fontWeight:600,letterSpacing:0.8,marginBottom:6}}>{c.label}</div>
            <div style={{fontSize:24,fontWeight:800,color:c.color}}>{c.value} <span style={{fontSize:12,fontWeight:500}}>OMR</span></div>
            <div style={{fontSize:11,color:c.color,marginTop:4}}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Add Form */}
      {showForm && (
        <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:16,border:"1px solid #e2e8f0"}}>
          <div style={{fontWeight:700,color:"#0f172a",fontSize:15,marginBottom:16}}>Record New Entry</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div><div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Date</div>
              <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box"}} /></div>
            <div><div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Ledger Type</div>
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13}}>
                <option>Credits (Income)</option><option>Debits (Payouts)</option>
              </select></div>
            <div style={{gridColumn:"span 2"}}><div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Narrative Description</div>
              <input value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box"}} /></div>
            <div><div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Amount (OMR)</div>
              <input type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box"}} /></div>
            <div><div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Category</div>
              <select value={form.cat} onChange={e=>setForm({...form,cat:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13}}>
                {cats.map(c=><option key={c}>{c}</option>)}
              </select></div>
            <div><div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Ref Voucher / Cheque</div>
              <input value={form.ref} onChange={e=>setForm({...form,ref:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box"}} /></div>
            <div><div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Associated Site</div>
              <input value={form.site} onChange={e=>setForm({...form,site:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box"}} /></div>
          </div>
          <div style={{display:"flex",gap:10,marginTop:14}}>
            <button onClick={addEntry} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13,fontWeight:600}}>Record Entry</button>
            <button onClick={()=>setShowForm(false)} style={{background:"#f1f5f9",color:"#64748b",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13}}>Cancel</button>
          </div>
        </div>
      )}

      {/* Filter + Table */}
      <div style={{background:"#fff",borderRadius:12,border:"1px solid #e2e8f0",overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #f1f5f9",display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search narrative, ref voucher, or site..." style={{flex:1,minWidth:200,border:"1px solid #e2e8f0",borderRadius:8,padding:"8px 12px",fontSize:12,outline:"none"}} />
          {["All double entries","Credits (Income)","Debits (Payouts)"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{padding:"7px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:filter===f?"#0f172a":"#f1f5f9",color:filter===f?"#fff":"#64748b"}}>{f}</button>
          ))}
          <select value={catFilter} onChange={e=>setCatFilter(e.target.value)} style={{border:"1px solid #e2e8f0",borderRadius:8,padding:"7px 12px",fontSize:12}}>
            <option>All Categories</option>
            {cats.map(c=><option key={c}>{c}</option>)}
          </select>
        </div>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead>
            <tr style={{background:"#f8fafc"}}>
              {["POSTED DATE","LEDGER TYPE","NARRATIVE DESCRIPTION","REF VOUCHER / CHEQUE","ASSOCIATED SITE","AMOUNT (OMR)","ACTIONS"].map(h=>(
                <th key={h} style={{padding:"10px 16px",textAlign:"left",color:"#64748b",fontWeight:600,fontSize:11,letterSpacing:0.4}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 ? (
              <tr><td colSpan={7} style={{padding:"40px",textAlign:"center",color:"#94a3b8",fontStyle:"italic"}}>No operational cashbook records found.</td></tr>
            ) : filtered.map(e => (
              <tr key={e.id} style={{borderTop:"1px solid #f1f5f9"}}>
                <td style={{padding:"12px 16px",color:"#64748b",whiteSpace:"nowrap"}}>{e.date}</td>
                <td style={{padding:"12px 16px"}}>
                  <span style={{background:e.type==="Credits (Income)"?"#ecfdf5":"#fef2f2",color:e.type==="Credits (Income)"?"#10b981":"#ef4444",borderRadius:20,padding:"3px 10px",fontSize:11,fontWeight:600,whiteSpace:"nowrap"}}>{e.type}</span>
                </td>
                <td style={{padding:"12px 16px",color:"#1e293b"}}>{e.desc}</td>
                <td style={{padding:"12px 16px",color:"#6366f1",fontFamily:"monospace",fontSize:12}}>{e.ref}</td>
                <td style={{padding:"12px 16px",color:"#64748b"}}>{e.site||"—"}</td>
                <td style={{padding:"12px 16px",fontWeight:700,color:e.type==="Credits (Income)"?"#10b981":"#ef4444"}}>
                  {e.type==="Credits (Income)"?"+":"-"}{e.amount.toFixed(3)}
                </td>
                <td style={{padding:"12px 16px"}}>
                  <button style={{background:"#f1f5f9",color:"#64748b",border:"none",borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:11}}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
