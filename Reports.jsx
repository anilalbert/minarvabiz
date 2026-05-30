import { useState } from "react";

const defaultProjects = [
  { id:1, name:"Villa Construction at Al Mussanah", customer:"Badar Khalifa", location:"Al Mussanah", sqm:132, amount:12587, status:"Active",
    schedules:[
      {label:"Advance Payment",amount:1000,received:1000,date:""},
      {label:"Completion of Excavation",amount:3000,received:3000,date:""},
      {label:"Completion of Foundation and Concrete",amount:3000,received:3000,date:""},
      {label:"Completion of Brick Column",amount:2000,received:2000,date:""},
      {label:"Completion of Interior & Exterior Plastering",amount:1587,received:1587,date:""},
      {label:"Completion of all Electrical and Plumbing",amount:700,received:400,date:"29.03.2026"},
      {label:"Upon Completion of Interior & Exterior Plastering",amount:1000,received:900,date:""},
      {label:"Upon Completion of all remain works - paint, sanitary, electrical, interlock",amount:300,received:400,date:"27.04.2026"},
    ]},
  { id:2, name:"Villa Construction at Mussanah", customer:"Hilal bin Khalifa bin", location:"Mussanah", sqm:200, amount:18000, status:"Active",
    schedules:[
      {label:"Advance Payment",amount:3000,received:3000,date:""},
      {label:"Completion of Foundation",amount:3000,received:3000,date:""},
      {label:"Completion of Foundation and Concrete",amount:4000,received:4000,date:""},
      {label:"Completion of Block, Column and Rebar",amount:5000,received:5000,date:""},
      {label:"Completion of Interior and Exterior Plaster",amount:1000,received:1000,date:""},
      {label:"Completion of all Electrical Wiring and Plumbing",amount:500,received:500,date:""},
      {label:"Upon Completion of Interior and Exterior Plastering",amount:500,received:500,date:""},
      {label:"After completion of all remaining works",amount:1000,received:0,date:""},
    ]},
  { id:3, name:"Villa Construction at Amerat", customer:"Samia bint Khalfan (MAZIN)", location:"Amerat", sqm:469.84, amount:43240, status:"Active",
    schedules:[
      {label:"Advance Payment",amount:500,received:500,date:""},
      {label:"Completion of Excavation",amount:7400,received:7400,date:""},
      {label:"Completion of Foundation and Concrete",amount:7950,received:7950,date:""},
      {label:"Completion of First Floor Ceiling",amount:7950,received:7950,date:""},
      {label:"Completion of Second Floor Ceiling",amount:7950,received:7950,date:""},
      {label:"Completion of Interior Plastering",amount:6190,received:0,date:""},
      {label:"Upon Completion of Plumbing and Electrical works for both floor",amount:2650,received:0,date:""},
      {label:"Upon Completion of Installation of Doors and Windows",amount:1060,received:0,date:""},
      {label:"Upon Completion of Interior and Exterior Tiling",amount:1060,received:0,date:""},
      {label:"Upon Completion of all work",amount:530,received:0,date:""},
    ]},
  { id:4, name:"Villa Construction at Amerat", customer:"Hana bint Marhoon", location:"Amerat", sqm:450, amount:41400, status:"Active",
    schedules:[
      {label:"Advance Payment",amount:1000,received:1000,date:""},
      {label:"Completion of Excavation",amount:8000,received:8000,date:""},
      {label:"Completion of Foundation and Concrete",amount:9000,received:9000,date:""},
      {label:"Completion of First Floor Ceiling",amount:8000,received:8000,date:""},
      {label:"Completion of Second Floor Ceiling",amount:5500,received:5500,date:""},
      {label:"Completion of Interior Plastering",amount:4500,received:4500,date:"06.04.2026"},
      {label:"Upon Completion of Plumbing and Electrical works for both floor",amount:1500,received:1500,date:"06.04.2026"},
      {label:"Upon Completion of Interior and Exterior",amount:1000,received:0,date:""},
      {label:"Upon Completion of Doors and Windows",amount:1900,received:0,date:""},
      {label:"Upon Completion of all work",amount:1000,received:0,date:""},
    ]},
  { id:5, name:"Villa Construction at Swiaq", customer:"Tariq bin Ali", location:"Swiaq", sqm:1861, amount:39922.344, status:"Active",
    schedules:[
      {label:"Advance Payment (10%)",amount:3992.234,received:3992,date:"26.02.2026"},
      {label:"Completion of Foundation (14.53%)",amount:6986.41,received:5800,date:"17.03.2026"},
      {label:"Completion of Plint Beam (12.97%)",amount:3992.234,received:5178,date:"09,10,16.05.2026"},
      {label:"Completion of Block and Column (10%)",amount:3992.234,received:0,date:""},
      {label:"Completion on Ground Floor Slab (7.5%)",amount:2994.175,received:0,date:""},
      {label:"Upon Completion of First Floor Block and Concrete (7.5%)",amount:2994.175,received:0,date:""},
      {label:"Upon Completion of First Floor Slab Concrete (7.5%)",amount:2994.175,received:0,date:""},
      {label:"Upon Completion of Boundary Wall (2.5%)",amount:998.058,received:0,date:""},
      {label:"Upon Completion of Inside Plaster (5%)",amount:1996.117,received:0,date:""},
      {label:"Upon Completion of Outside Plaster (7.5%)",amount:2994.175,received:0,date:""},
      {label:"Upon Completion of Wall and Floor Tiles (5%)",amount:1996.117,received:0,date:""},
      {label:"Upon Completion of Wall Primer and Putting Finish (5%)",amount:1996.117,received:0,date:""},
      {label:"Upon Completion of Electricals and Plumbing Fittings (2.5%)",amount:998.058,received:0,date:""},
      {label:"Upon Final Completion and Handover (2.5%)",amount:998.058,received:0,date:""},
    ]},
];

const statusColors = { Active:"#10b981", Planning:"#6366f1", Delayed:"#ef4444", Completed:"#64748b" };
const statusBg = { Active:"#ecfdf5", Planning:"#eef2ff", Delayed:"#fef2f2", Completed:"#f8fafc" };

export default function Projects() {
  const [projects, setProjects] = useState(defaultProjects);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [newP, setNewP] = useState({ name:"", customer:"", location:"", sqm:"", amount:"", status:"Active" });

  const filtered = projects.filter(p =>
    (filter === "All" || p.status === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.customer.toLowerCase().includes(search.toLowerCase()))
  );

  const addProject = () => {
    if (!newP.name || !newP.customer) return;
    setProjects([...projects, { ...newP, id: Date.now(), sqm: parseFloat(newP.sqm)||0, amount: parseFloat(newP.amount)||0, schedules: [] }]);
    setNewP({ name:"", customer:"", location:"", sqm:"", amount:"", status:"Active" });
    setShowForm(false);
  };

  const updateReceived = (projId, idx, val) => {
    setProjects(projects.map(p => p.id === projId
      ? { ...p, schedules: p.schedules.map((s,i) => i===idx ? {...s, received: parseFloat(val)||0} : s) }
      : p
    ));
  };

  const selProj = projects.find(p => p.id === selected?.id);

  return (
    <div style={{ padding: 24 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4 }}>🏗 പ്രോജക്ടുകൾ & പേയ്‌മെന്‍റ് ട്രാക്കർ</div>
            <div style={{ fontSize: 13, color: "#64748b" }}>ടോട്ടൽ സ്‌ക്വയർ മീറ്ററും (Sq.m), കസ്‌റ്റമർ വിവരണവും, മൈൽസ്‌റ്റോൺ പേയ്‌മെന്‍റ് ഷെഡ്യൂളും ഭാഗിയായി ട്രാക്ക് ചെയ്യുക.</div>
          </div>
          <button onClick={() => setShowForm(true)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>+ പുതിയ പ്രോജക്ടറ്റ് ആഡ് ചെയ്യുക</button>
        </div>
      </div>

      {/* Filter Bar */}
      <div style={{ background: "#fff", borderRadius: 10, padding: "14px 18px", marginBottom: 16, border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 12 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="പേരോ ലൊക്കേഷനോ കസ്‌റ്റമർ പേരോ എഴു..." style={{ flex: 1, border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#1e293b", outline: "none" }} />
        {["All","Planning","Active","Delayed","Completed"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
            background: filter === f ? "#6366f1" : "#f1f5f9", color: filter === f ? "#fff" : "#64748b"
          }}>{f === "All" ? `എല്ലാ സൈറ്റുകളും (All)` : f}</button>
        ))}
      </div>

      {/* Add Form */}
      {showForm && (
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, marginBottom: 16, border: "1px solid #e2e8f0" }}>
          <div style={{ fontWeight: 700, color: "#0f172a", fontSize: 15, marginBottom: 16 }}>New Project</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[["Project Name","name","text"],["Customer Name","customer","text"],["Location","location","text"],["Area (Sq.m)","sqm","number"],["Contract Amount (OMR)","amount","number"]].map(([l,k,t]) => (
              <div key={k}>
                <div style={{ fontSize: 12, color: "#64748b", marginBottom: 5, fontWeight: 500 }}>{l}</div>
                <input type={t} value={newP[k]} onChange={e => setNewP({...newP,[k]:e.target.value})} style={{ width:"100%", border:"1px solid #e2e8f0", borderRadius:8, padding:"9px 12px", fontSize:13, boxSizing:"border-box", outline:"none" }} />
              </div>
            ))}
            <div>
              <div style={{ fontSize:12, color:"#64748b", marginBottom:5, fontWeight:500 }}>Status</div>
              <select value={newP.status} onChange={e => setNewP({...newP,status:e.target.value})} style={{ width:"100%", border:"1px solid #e2e8f0", borderRadius:8, padding:"9px 12px", fontSize:13 }}>
                <option>Active</option><option>Planning</option><option>Delayed</option><option>Completed</option>
              </select>
            </div>
          </div>
          <div style={{ display:"flex", gap:10, marginTop:16 }}>
            <button onClick={addProject} style={{ background:"#6366f1", color:"#fff", border:"none", borderRadius:8, padding:"9px 20px", cursor:"pointer", fontSize:13, fontWeight:600 }}>Save Project</button>
            <button onClick={() => setShowForm(false)} style={{ background:"#f1f5f9", color:"#64748b", border:"none", borderRadius:8, padding:"9px 20px", cursor:"pointer", fontSize:13 }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Content */}
      {filtered.length === 0 ? (
        <div style={{ background:"#fff", borderRadius:12, padding:"60px 0", textAlign:"center", border:"1px solid #e2e8f0" }}>
          <div style={{ fontSize:40, marginBottom:12, opacity:0.3 }}>🏗</div>
          <div style={{ fontSize:16, fontWeight:600, color:"#64748b" }}>പ്രോജക്ടുകൾ ഒന്നും നിലവിൽ കണ്ടെത്തിയില്ല!</div>
          <div style={{ fontSize:13, color:"#94a3b8" }}>Please click "+ പുതിയ പ്രോജക്ടറ്റ് ആഡ് ചെയ്യുക" to add a new project.</div>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns: selected ? "1fr 1.6fr" : "repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {filtered.map(p => {
              const rec = p.schedules.reduce((s,x) => s+x.received, 0);
              const pct = p.amount > 0 ? Math.round((rec/p.amount)*100) : 0;
              return (
                <div key={p.id} onClick={() => setSelected(p)} style={{ background:"#fff", borderRadius:12, padding:18, cursor:"pointer", border: selected?.id===p.id ? "2px solid #6366f1" : "1px solid #e2e8f0" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                    <div style={{ fontWeight:700, color:"#1e293b", fontSize:14 }}>{p.name}</div>
                    <span style={{ background:statusBg[p.status], color:statusColors[p.status], borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:600, flexShrink:0 }}>{p.status}</span>
                  </div>
                  <div style={{ color:"#64748b", fontSize:12, marginBottom:10 }}>{p.customer} · {p.location} · {p.sqm} m²</div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:8 }}>
                    <span style={{ color:"#10b981", fontWeight:600 }}>Received: OMR {rec.toLocaleString()}</span>
                    <span style={{ color:"#f59e0b", fontWeight:600 }}>Pending: OMR {(p.amount-rec).toLocaleString()}</span>
                  </div>
                  <div style={{ background:"#f1f5f9", borderRadius:4, height:6 }}>
                    <div style={{ width:`${Math.min(pct,100)}%`, background:pct>=100?"#10b981":"#6366f1", borderRadius:4, height:6 }} />
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", marginTop:6, fontSize:11, color:"#94a3b8" }}>
                    <span>Contract: OMR {p.amount.toLocaleString()}</span>
                    <span>{pct}% collected</span>
                  </div>
                </div>
              );
            })}
          </div>

          {selected && selProj && (
            <div style={{ background:"#fff", borderRadius:12, border:"1px solid #e2e8f0", overflow:"hidden" }}>
              <div style={{ padding:"16px 20px", borderBottom:"1px solid #f1f5f9", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontWeight:700, color:"#1e293b", fontSize:15 }}>{selProj.name}</div>
                  <div style={{ color:"#64748b", fontSize:12 }}>{selProj.customer} · {selProj.sqm} m²</div>
                </div>
                <button onClick={() => setSelected(null)} style={{ background:"#f1f5f9", border:"none", borderRadius:8, padding:"5px 12px", cursor:"pointer", color:"#64748b" }}>✕ Close</button>
              </div>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                  <thead>
                    <tr style={{ background:"#f8fafc" }}>
                      {["Schedule / Milestone","Amount (OMR)","Received (OMR)","Date","Balance"].map(h => (
                        <th key={h} style={{ padding:"10px 14px", textAlign:"left", color:"#64748b", fontWeight:600, fontSize:11 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {selProj.schedules.map((s,i) => (
                      <tr key={i} style={{ borderTop:"1px solid #f1f5f9" }}>
                        <td style={{ padding:"11px 14px", color:"#1e293b" }}>{s.label}</td>
                        <td style={{ padding:"11px 14px", color:"#475569" }}>{s.amount.toFixed(2)}</td>
                        <td style={{ padding:"11px 14px" }}>
                          <input type="number" value={s.received} onChange={e => updateReceived(selProj.id,i,e.target.value)}
                            style={{ width:80, border:"1px solid #e2e8f0", borderRadius:6, padding:"4px 8px", fontSize:12, color:"#10b981", fontWeight:600 }} />
                        </td>
                        <td style={{ padding:"11px 14px", color:"#94a3b8" }}>{s.date||"—"}</td>
                        <td style={{ padding:"11px 14px", color:s.amount-s.received>0?"#f59e0b":"#10b981", fontWeight:600 }}>{(s.amount-s.received).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ borderTop:"2px solid #e2e8f0", background:"#f8fafc" }}>
                      <td style={{ padding:"12px 14px", fontWeight:700, color:"#0f172a" }}>TOTAL</td>
                      <td style={{ padding:"12px 14px", fontWeight:700, color:"#0f172a" }}>{selProj.amount.toFixed(2)}</td>
                      <td style={{ padding:"12px 14px", fontWeight:700, color:"#10b981" }}>{selProj.schedules.reduce((s,x)=>s+x.received,0).toFixed(2)}</td>
                      <td></td>
                      <td style={{ padding:"12px 14px", fontWeight:700, color:"#f59e0b" }}>{selProj.schedules.reduce((s,x)=>s+(x.amount-x.received),0).toFixed(2)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
