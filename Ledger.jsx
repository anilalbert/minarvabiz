import { useState } from "react";

const sample=[
  {id:"INV-001",type:"Invoice",customer:"Badar Khalifa",project:"Villa - Al Mussanah",amount:3000,date:"2026-03-15",status:"Paid"},
  {id:"INV-002",type:"Invoice",customer:"Hilal bin Khalifa",project:"Villa - Mussanah",amount:5000,date:"2026-04-01",status:"Pending"},
  {id:"QUO-001",type:"Quotation",customer:"New Client",project:"New Villa Project",amount:25000,date:"2026-05-10",status:"Draft"},
];

const empty={type:"Invoice",customer:"",project:"",amount:"",date:new Date().toISOString().split("T")[0],notes:"",status:"Pending"};
const statusStyle={Paid:{bg:"#ecfdf5",c:"#10b981"},Pending:{bg:"#fffbeb",c:"#d97706"},Draft:{bg:"#f1f5f9",c:"#64748b"},Cancelled:{bg:"#fef2f2",c:"#ef4444"}};

export default function Invoices() {
  const [items,setItems]=useState(sample);
  const [showForm,setShowForm]=useState(false);
  const [form,setForm]=useState(empty);
  const [preview,setPreview]=useState(null);

  const save=()=>{
    const prefix=form.type==="Invoice"?"INV":"QUO";
    const id=`${prefix}-${String(items.length+1).padStart(3,"0")}`;
    setItems([{...form,id,amount:parseFloat(form.amount)||0},...items]);
    setForm(empty);setShowForm(false);
  };

  const PrintView=({item})=>(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center"}} onClick={()=>setPreview(null)}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",width:600,borderRadius:14,padding:40,maxHeight:"90vh",overflowY:"auto",color:"#1e293b"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:24}}>
          <div>
            <div style={{fontSize:18,fontWeight:800,color:"#6366f1"}}>SEVENSEAS MODERN ENTERPRISES</div>
            <div style={{fontSize:11,color:"#64748b"}}>Barka, Oman | Civil Works & Construction</div>
            <div style={{fontSize:11,color:"#64748b"}}>Powered by Minarva Biz</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:18,fontWeight:800}}>{item.type.toUpperCase()}</div>
            <div style={{fontSize:13,color:"#64748b"}}>{item.id}</div>
            <div style={{fontSize:12,color:"#64748b"}}>{item.date}</div>
          </div>
        </div>
        <div style={{borderTop:"2px solid #6366f1",paddingTop:16,marginBottom:20}}>
          <div style={{fontSize:12,color:"#64748b"}}>Bill To:</div>
          <div style={{fontSize:16,fontWeight:700,marginTop:4}}>{item.customer}</div>
          <div style={{fontSize:13,color:"#64748b"}}>{item.project}</div>
        </div>
        <table style={{width:"100%",borderCollapse:"collapse",marginBottom:20}}>
          <thead><tr style={{background:"#0f172a",color:"#fff"}}>
            <th style={{padding:"10px",textAlign:"left"}}>Description</th>
            <th style={{padding:"10px",textAlign:"right"}}>Amount (OMR)</th>
          </tr></thead>
          <tbody><tr>
            <td style={{padding:"12px",borderBottom:"1px solid #f1f5f9"}}>{item.project}</td>
            <td style={{padding:"12px",textAlign:"right",borderBottom:"1px solid #f1f5f9"}}>{item.amount.toLocaleString()}</td>
          </tr></tbody>
          <tfoot><tr style={{fontWeight:700}}>
            <td style={{padding:"12px"}}>TOTAL</td>
            <td style={{padding:"12px",textAlign:"right",color:"#6366f1",fontSize:16}}>OMR {item.amount.toLocaleString()}</td>
          </tr></tfoot>
        </table>
        {item.notes&&<div style={{background:"#f8fafc",borderRadius:8,padding:12,fontSize:12,color:"#64748b"}}>Notes: {item.notes}</div>}
        <div style={{display:"flex",gap:10,marginTop:20}}>
          <button onClick={()=>window.print()} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"10px 20px",cursor:"pointer",fontSize:13,fontWeight:600}}>🖨 Print / Download</button>
          <button onClick={()=>setPreview(null)} style={{background:"#f1f5f9",color:"#475569",border:"none",borderRadius:8,padding:"10px 20px",cursor:"pointer",fontSize:13}}>Close</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{padding:24}}>
      {preview&&<PrintView item={preview}/>}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
        <div>
          <div style={{fontSize:22,fontWeight:800,color:"#0f172a",marginBottom:4}}>Invoices & Quotations</div>
          <div style={{fontSize:13,color:"#64748b"}}>Create, manage, and print professional invoices and quotations for all civil contracts</div>
        </div>
        <button onClick={()=>setShowForm(!showForm)} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"10px 18px",fontSize:13,fontWeight:600,cursor:"pointer"}}>+ New Invoice / Quotation</button>
      </div>

      {showForm&&(
        <div style={{background:"#fff",borderRadius:12,padding:22,marginBottom:16,border:"1px solid #e2e8f0"}}>
          <div style={{fontWeight:700,fontSize:15,color:"#0f172a",marginBottom:16}}>Create New Document</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["Type","type","select",["Invoice","Quotation"]],["Customer Name","customer","text"],["Project / Description","project","text"],["Amount (OMR)","amount","number"],["Date","date","date"],["Status","status","select",["Pending","Paid","Draft","Cancelled"]]].map(([l,k,t,opts])=>(
              <div key={k}>
                <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>{l}</div>
                {t==="select"
                  ?<select value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13}}>
                    {opts.map(o=><option key={o}>{o}</option>)}
                  </select>
                  :<input type={t} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box",outline:"none"}} />
                }
              </div>
            ))}
          </div>
          <div style={{marginTop:12}}>
            <div style={{fontSize:12,color:"#64748b",marginBottom:4,fontWeight:500}}>Notes</div>
            <textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} rows={2} style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"9px 12px",fontSize:13,boxSizing:"border-box",outline:"none",resize:"vertical"}} />
          </div>
          <div style={{display:"flex",gap:10,marginTop:14}}>
            <button onClick={save} style={{background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13,fontWeight:600}}>Save Document</button>
            <button onClick={()=>setShowForm(false)} style={{background:"#f1f5f9",color:"#64748b",border:"none",borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13}}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{background:"#fff",borderRadius:12,border:"1px solid #e2e8f0",overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead>
            <tr style={{background:"#f8fafc",borderBottom:"1px solid #e2e8f0"}}>
              {["ID","Type","Customer","Project","Amount (OMR)","Date","Status","Actions"].map(h=>(
                <th key={h} style={{padding:"11px 18px",textAlign:"left",color:"#64748b",fontWeight:600,fontSize:11,letterSpacing:0.5}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map(i=>(
              <tr key={i.id} style={{borderTop:"1px solid #f1f5f9"}}>
                <td style={{padding:"12px 18px",color:"#6366f1",fontWeight:700}}>{i.id}</td>
                <td style={{padding:"12px 18px",color:"#475569"}}>{i.type}</td>
                <td style={{padding:"12px 18px",color:"#1e293b",fontWeight:500}}>{i.customer}</td>
                <td style={{padding:"12px 18px",color:"#64748b"}}>{i.project}</td>
                <td style={{padding:"12px 18px",color:"#10b981",fontWeight:700}}>{i.amount.toLocaleString()}</td>
                <td style={{padding:"12px 18px",color:"#64748b"}}>{i.date}</td>
                <td style={{padding:"12px 18px"}}>
                  <span style={{background:statusStyle[i.status]?.bg,color:statusStyle[i.status]?.c,borderRadius:20,padding:"3px 10px",fontSize:11,fontWeight:600}}>{i.status}</span>
                </td>
                <td style={{padding:"12px 18px"}}>
                  <button onClick={()=>setPreview(i)} style={{background:"#f1f5f9",color:"#475569",border:"none",borderRadius:6,padding:"5px 12px",cursor:"pointer",fontSize:11,fontWeight:600}}>View / Print</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
