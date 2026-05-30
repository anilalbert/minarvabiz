import { useState } from "react";

const projects=[
  {name:"Villa - Al Mussanah",customer:"Badar Khalifa",amount:12587,received:12287},
  {name:"Villa - Mussanah",customer:"Hilal bin Khalifa",amount:18000,received:17000},
  {name:"Villa - Amerat (Samia)",customer:"Samia bint Khalfan",amount:43240,received:31750},
  {name:"Villa - Amerat (Hana)",customer:"Hana bint Marhoon",amount:41400,received:37500},
  {name:"Villa - Swiaq",customer:"Tariq bin Ali",amount:39922,received:14970},
];

const tabs=[
  {id:"executive",label:"Executive Overview Balance",icon:"⚖"},
  {id:"invoices",label:"Invoices & Quotations",icon:"🗒"},
  {id:"sites",label:"Contract Sites Work progress",icon:"🏗"},
  {id:"attendance",label:"Attendance & Personnel wages",icon:"👤"},
  {id:"subcontractor",label:"Subcontractor Balance Sheets",icon:"🔧"},
  {id:"referral",label:"Referral comm. Ledger",icon:"💼"},
  {id:"cashbook",label:"Double Entry Cashbook Statement",icon:"📒"},
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState("executive");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const totalContract=projects.reduce((s,p)=>s+p.amount,0);
  const totalReceived=projects.reduce((s,p)=>s+p.received,0);
  const totalPending=totalContract-totalReceived;
  const avgProgress=Math.round(projects.reduce((s,p)=>s+(p.received/p.amount)*100,0)/projects.length);

  const applyPreset=(p)=>{
    const now=new Date();
    if(p==="This Month"){setStartDate(`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-01`);setEndDate(now.toISOString().split("T")[0]);}
    if(p==="Last 30 Days"){const d=new Date(now-30*86400000);setStartDate(d.toISOString().split("T")[0]);setEndDate(now.toISOString().split("T")[0]);}
    if(p==="This Year"){setStartDate(`${now.getFullYear()}-01-01`);setEndDate(now.toISOString().split("T")[0]);}
    if(p==="Reset"){setStartDate("");setEndDate("");}
  };

  return (
    <div style={{padding:24}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
        <div>
          <div style={{fontSize:22,fontWeight:800,color:"#0f172a",marginBottom:4}}>Omani Corporate Audit Desk</div>
          <div style={{fontSize:13,color:"#64748b"}}>Generate print-ready financial statement declarations, site progress reports, and wage cards</div>
        </div>
        <button onClick={()=>window.print()} style={{background:"#0f172a",color:"#fff",border:"none",borderRadius:8,padding:"10px 18px",fontSize:13,fontWeight:600,cursor:"pointer"}}>🖨 Quick Print Current Report Sheet →</button>
      </div>

      {/* Period Selector */}
      <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:16,border:"1px solid #e2e8f0"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
          <span>📅</span>
          <div>
            <div style={{fontWeight:700,color:"#0f172a",fontSize:13}}>SOVEREIGN LEDGER AUDIT PERIOD SELECTOR</div>
            <div style={{fontSize:11,color:"#64748b"}}>Narrow down audits, statement metrics, cash flows, and pay records</div>
          </div>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"flex-end",flexWrap:"wrap"}}>
          <div><div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>START DATE</div>
            <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} style={{border:"1px solid #e2e8f0",borderRadius:8,padding:"8px 12px",fontSize:12}} /></div>
          <div><div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>END DATE</div>
            <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} style={{border:"1px solid #e2e8f0",borderRadius:8,padding:"8px 12px",fontSize:12}} /></div>
          <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,alignSelf:"flex-end"}}>QUICK PRESETS</div>
          {["This Month","Last 30 Days","This Year","Reset"].map(p=>(
            <button key={p} onClick={()=>applyPreset(p)} style={{padding:"8px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:p==="Reset"?"#0f172a":"#f1f5f9",color:p==="Reset"?"#fff":"#64748b"}}>{p}</button>
          ))}
        </div>
      </div>

      {/* Report Tabs */}
      <div style={{background:"#fff",borderRadius:12,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:16}}>
        <div style={{display:"flex",gap:0,flexWrap:"wrap",padding:"8px 8px 0",borderBottom:"1px solid #f1f5f9"}}>
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setActiveTab(t.id)} style={{padding:"10px 16px",border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:"transparent",color:activeTab===t.id?"#6366f1":"#64748b",borderBottom:activeTab===t.id?"2px solid #6366f1":"2px solid transparent",marginBottom:-1,whiteSpace:"nowrap"}}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        <div style={{padding:24}}>
          {activeTab==="executive" && (
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
                <div>
                  <div style={{fontWeight:700,color:"#0f172a",fontSize:16}}>Executive Financial Balance Declaration</div>
                  <div style={{fontSize:12,color:"#64748b"}}>Audited balance summaries of operating credit receipts, labor payroll payouts, and subcontractor liabilities</div>
                </div>
                <button style={{background:"#f1f5f9",color:"#475569",border:"none",borderRadius:8,padding:"8px 14px",fontSize:12,cursor:"pointer",fontWeight:600}}>SOVEREIGN OMR VAULT SUMMARY</button>
              </div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
                <div style={{background:"#f8fafc",borderRadius:10,padding:20}}>
                  <div style={{fontSize:11,color:"#94a3b8",fontWeight:600,marginBottom:6}}>NET LIQUID POSITION</div>
                  <div style={{fontSize:24,fontWeight:800,color:"#0f172a"}}>{totalReceived.toFixed(3)} OMR</div>
                  <div style={{fontSize:12,color:"#64748b",marginTop:4}}>Double entry cashbook credits less recorded debit expenses.</div>
                </div>
                <div style={{background:"#f8fafc",borderRadius:10,padding:20}}>
                  <div style={{fontSize:11,color:"#94a3b8",fontWeight:600,marginBottom:6}}>CASTING STAGE MILESTONE</div>
                  <div style={{fontSize:24,fontWeight:800,color:"#6366f1"}}>{avgProgress}% Completed</div>
                  <div style={{fontSize:12,color:"#64748b",marginTop:4}}>Cumulative average progress across {projects.length} licensed civil sites of Sevenseas.</div>
                </div>
              </div>

              <div style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:12}}>OPERATIONAL SUMMARY BREAKDOWN (OMR)</div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{background:"#f8fafc"}}>
                    <th style={{padding:"10px 16px",textAlign:"left",color:"#64748b",fontWeight:600,fontSize:11}}>Operating category item</th>
                    <th style={{padding:"10px 16px",textAlign:"right",color:"#64748b",fontWeight:600,fontSize:11}}>Account Balance Valuation (OMR)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1. Cumulative Billing Invoiced Sales", totalContract.toFixed(3)],
                    ["2. Total Payment Receipts Collected", totalReceived.toFixed(3)],
                    ["3. Outstanding Client Billing Pending", totalPending.toFixed(3)],
                    ["4. Total Payroll Disbursed", "0.000"],
                    ["5. Subcontractor Payments Made", "0.000"],
                    ["6. Commission Payouts Settled", "503.480"],
                    ["7. Net Operational Profit Position", (totalReceived - 0).toFixed(3)],
                  ].map(([label,val])=>(
                    <tr key={label} style={{borderTop:"1px solid #f1f5f9"}}>
                      <td style={{padding:"12px 16px",color:"#1e293b"}}>{label}</td>
                      <td style={{padding:"12px 16px",textAlign:"right",color:"#6366f1",fontWeight:700}}>{val} OMR</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab==="sites" && (
            <div>
              <div style={{fontWeight:700,color:"#0f172a",fontSize:16,marginBottom:16}}>Contract Sites Work Progress Report</div>
              {projects.map((p,i)=>{
                const pct=Math.round((p.received/p.amount)*100);
                return (
                  <div key={i} style={{background:"#f8fafc",borderRadius:10,padding:16,marginBottom:12}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                      <div>
                        <div style={{fontWeight:700,color:"#1e293b"}}>{p.name}</div>
                        <div style={{color:"#64748b",fontSize:12}}>{p.customer}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{color:"#10b981",fontWeight:700}}>OMR {p.received.toLocaleString()} received</div>
                        <div style={{color:"#f59e0b",fontSize:12}}>OMR {(p.amount-p.received).toLocaleString()} pending</div>
                      </div>
                    </div>
                    <div style={{background:"#e2e8f0",borderRadius:4,height:8}}>
                      <div style={{width:`${pct}%`,background:pct>=100?"#10b981":"#6366f1",borderRadius:4,height:8}} />
                    </div>
                    <div style={{color:"#64748b",fontSize:11,marginTop:4}}>{pct}% of OMR {p.amount.toLocaleString()} collected</div>
                  </div>
                );
              })}
            </div>
          )}

          {!["executive","sites"].includes(activeTab) && (
            <div style={{textAlign:"center",padding:"50px 0"}}>
              <div style={{fontSize:40,marginBottom:12,opacity:0.3}}>{tabs.find(t=>t.id===activeTab)?.icon}</div>
              <div style={{fontSize:15,fontWeight:600,color:"#64748b",marginBottom:8}}>{tabs.find(t=>t.id===activeTab)?.label}</div>
              <div style={{fontSize:13,color:"#94a3b8"}}>Report data pulls live from corresponding modules. Use the print button above for a combined printout.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
