import { useState, useRef } from "react";

const OFFICE_LAT=23.6845, OFFICE_LNG=57.8864, RADIUS=500;
function calcDist(lat1,lon1,lat2,lon2){
  const R=6371000,dLat=(lat2-lat1)*Math.PI/180,dLon=(lon2-lon1)*Math.PI/180;
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

const sampleEmps=[
  {id:1,name:"Ahmed Al Balushi",role:"Site Supervisor"},
  {id:2,name:"Mohammed Al Rashidi",role:"Mason"},
  {id:3,name:"Rajan Kumar",role:"Helper"},
  {id:4,name:"Suresh Patel",role:"Electrician"},
  {id:5,name:"Bijoy Thomas",role:"Plumber"},
];

export default function Attendance(){
  const [tab,setTab]=useState("checkin");
  const [selEmp,setSelEmp]=useState(null);
  const [location,setLocation]=useState(null);
  const [locStatus,setLocStatus]=useState("idle");
  const [selfie,setSelfie]=useState(null);
  const [cameraOpen,setCameraOpen]=useState(false);
  const [records,setRecords]=useState([]);
  const [gettingLoc,setGettingLoc]=useState(false);
  const videoRef=useRef(null);
  const canvasRef=useRef(null);
  const streamRef=useRef(null);

  const getLocation=()=>{
    setGettingLoc(true);setLocStatus("getting");
    navigator.geolocation.getCurrentPosition(
      pos=>{
        const {latitude,longitude,accuracy}=pos.coords;
        const dist=calcDist(latitude,longitude,OFFICE_LAT,OFFICE_LNG);
        setLocation({lat:latitude,lng:longitude,accuracy,dist:Math.round(dist)});
        setLocStatus(dist<=RADIUS?"valid":"far");setGettingLoc(false);
      },
      ()=>{setLocStatus("error");setGettingLoc(false);},
      {enableHighAccuracy:true,timeout:10000}
    );
  };

  const openCamera=async()=>{
    setCameraOpen(true);
    try{
      const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:false});
      streamRef.current=stream;
      if(videoRef.current)videoRef.current.srcObject=stream;
    }catch(e){alert("Camera access denied.");setCameraOpen(false);}
  };

  const takeSelfie=()=>{
    const canvas=canvasRef.current,video=videoRef.current;
    canvas.width=video.videoWidth;canvas.height=video.videoHeight;
    canvas.getContext("2d").drawImage(video,0,0);
    setSelfie(canvas.toDataURL("image/jpeg",0.7));
    streamRef.current?.getTracks().forEach(t=>t.stop());setCameraOpen(false);
  };

  const submit=(type)=>{
    if(!selEmp||!location||!selfie)return;
    setRecords([{id:Date.now(),empId:selEmp.id,empName:selEmp.name,role:selEmp.role,type,time:new Date().toLocaleTimeString("en-OM"),date:new Date().toLocaleDateString("en-OM"),lat:location.lat.toFixed(5),lng:location.lng.toFixed(5),dist:location.dist,selfie},...records]);
    setSelEmp(null);setLocation(null);setSelfie(null);setLocStatus("idle");setTab("records");
  };

  return (
    <div style={{padding:24}}>
      <div style={{marginBottom:20}}>
        <div style={{fontSize:22,fontWeight:800,color:"#0f172a",marginBottom:4}}>📍 GPS Attendance — Field Application</div>
        <div style={{fontSize:13,color:"#64748b"}}>Workers mark attendance with GPS location verification and selfie capture</div>
      </div>

      <div style={{display:"flex",gap:2,marginBottom:20,background:"#f1f5f9",borderRadius:10,padding:4,width:"fit-content"}}>
        {[["checkin","📍 Mark Attendance"],["records",`📋 Records (${records.length})`]].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"8px 20px",borderRadius:8,border:"none",cursor:"pointer",fontSize:13,fontWeight:600,background:tab===t?"#fff":"transparent",color:tab===t?"#1e293b":"#64748b",boxShadow:tab===t?"0 1px 4px rgba(0,0,0,0.1)":"none"}}>{l}</button>
        ))}
      </div>

      {tab==="checkin"&&(
        <div style={{maxWidth:580}}>
          {/* Step 1 */}
          <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:14,border:"1px solid #e2e8f0"}}>
            <div style={{fontSize:11,color:"#64748b",fontWeight:700,marginBottom:10,letterSpacing:0.8}}>STEP 1 — SELECT EMPLOYEE</div>
            <select value={selEmp?.id||""} onChange={e=>setSelEmp(sampleEmps.find(emp=>emp.id===parseInt(e.target.value))||null)}
              style={{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,padding:"10px 14px",fontSize:13,outline:"none"}}>
              <option value="">-- Select Employee --</option>
              {sampleEmps.map(e=><option key={e.id} value={e.id}>{e.name} · {e.role}</option>)}
            </select>
          </div>

          {/* Step 2 */}
          <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:14,border:"1px solid #e2e8f0"}}>
            <div style={{fontSize:11,color:"#64748b",fontWeight:700,marginBottom:10,letterSpacing:0.8}}>STEP 2 — VERIFY GPS LOCATION</div>
            <button onClick={getLocation} disabled={gettingLoc} style={{width:"100%",padding:"12px",borderRadius:8,border:"none",cursor:"pointer",fontSize:14,fontWeight:600,background:gettingLoc?"#f1f5f9":"#6366f1",color:gettingLoc?"#64748b":"#fff"}}>
              {gettingLoc?"📍 Getting Location...":"📍 Get My Location"}
            </button>
            {location&&(
              <div style={{marginTop:12,padding:12,borderRadius:8,background:locStatus==="valid"?"#ecfdf5":"#fef2f2",border:`1px solid ${locStatus==="valid"?"#86efac":"#fca5a5"}`}}>
                <div style={{color:locStatus==="valid"?"#15803d":"#dc2626",fontWeight:600,fontSize:13}}>
                  {locStatus==="valid"?"✅ Location Verified — Within Work Zone":"❌ Too Far from Work Site"}
                </div>
                <div style={{color:"#64748b",fontSize:12,marginTop:4}}>Distance: {location.dist}m from site · Accuracy: {Math.round(location.accuracy)}m</div>
              </div>
            )}
          </div>

          {/* Step 3 */}
          <div style={{background:"#fff",borderRadius:12,padding:20,marginBottom:14,border:"1px solid #e2e8f0"}}>
            <div style={{fontSize:11,color:"#64748b",fontWeight:700,marginBottom:10,letterSpacing:0.8}}>STEP 3 — CAPTURE SELFIE</div>
            {!cameraOpen&&!selfie&&(
              <button onClick={openCamera} style={{width:"100%",padding:"12px",borderRadius:8,border:"1px dashed #d1d5db",cursor:"pointer",fontSize:14,fontWeight:600,background:"#f8fafc",color:"#475569"}}>📷 Open Camera</button>
            )}
            {cameraOpen&&(
              <div>
                <video ref={videoRef} autoPlay playsInline style={{width:"100%",borderRadius:8,marginBottom:8}} />
                <canvas ref={canvasRef} style={{display:"none"}} />
                <button onClick={takeSelfie} style={{width:"100%",padding:"12px",borderRadius:8,border:"none",cursor:"pointer",fontSize:14,fontWeight:600,background:"#6366f1",color:"#fff"}}>📸 Capture Selfie</button>
              </div>
            )}
            {selfie&&(
              <div>
                <img src={selfie} alt="selfie" style={{width:"100%",borderRadius:8,marginBottom:8}} />
                <button onClick={()=>{setSelfie(null);openCamera();}} style={{width:"100%",padding:"8px",borderRadius:8,border:"1px solid #e2e8f0",background:"#fff",color:"#64748b",cursor:"pointer",fontSize:13}}>Retake Photo</button>
              </div>
            )}
          </div>

          {/* Step 4 */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {["Check In","Check Out"].map(type=>(
              <button key={type} onClick={()=>submit(type)} disabled={!selEmp||!location||!selfie}
                style={{padding:"14px",borderRadius:10,border:"none",cursor:!selEmp||!location||!selfie?"not-allowed":"pointer",fontSize:15,fontWeight:700,background:!selEmp||!location||!selfie?"#f1f5f9":type==="Check In"?"#10b981":"#ef4444",color:!selEmp||!location||!selfie?"#94a3b8":"#fff"}}>
                {type==="Check In"?"✅ Check In":"🚪 Check Out"}
              </button>
            ))}
          </div>
        </div>
      )}

      {tab==="records"&&(
        <div>
          {records.length===0?(
            <div style={{background:"#fff",borderRadius:12,padding:"60px 0",textAlign:"center",border:"1px solid #e2e8f0"}}>
              <div style={{fontSize:40,marginBottom:12,opacity:0.2}}>📋</div>
              <div style={{fontSize:15,fontWeight:600,color:"#64748b"}}>No attendance records yet.</div>
            </div>
          ):(
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {records.map(r=>(
                <div key={r.id} style={{background:"#fff",borderRadius:12,padding:16,border:"1px solid #e2e8f0",display:"flex",gap:14}}>
                  <img src={r.selfie} alt="" style={{width:60,height:60,borderRadius:8,objectFit:"cover",flexShrink:0}} />
                  <div style={{flex:1}}>
                    <div style={{display:"flex",justifyContent:"space-between"}}>
                      <div style={{fontWeight:700,color:"#1e293b"}}>{r.empName}</div>
                      <span style={{background:r.type==="Check In"?"#ecfdf5":"#fef2f2",color:r.type==="Check In"?"#10b981":"#ef4444",borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:600}}>{r.type}</span>
                    </div>
                    <div style={{color:"#64748b",fontSize:12,marginTop:2}}>{r.role}</div>
                    <div style={{display:"flex",gap:16,marginTop:6,fontSize:12,color:"#94a3b8"}}>
                      <span>📅 {r.date}</span>
                      <span>🕐 {r.time}</span>
                      <span>📍 {r.dist}m from site</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
