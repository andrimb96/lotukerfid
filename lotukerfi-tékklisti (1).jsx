import { useState, useEffect } from "react";

const ELEMENTS = [
  [1,"H","Vetni",1,1,"nonmetal"],[2,"He","Helín",1,18,"noble"],
  [3,"Li","Liþín",2,1,"alkali"],[4,"Be","Beryllín",2,2,"alkaline"],
  [5,"B","Bór",2,13,"metalloid"],[6,"C","Kolefni",2,14,"nonmetal"],
  [7,"N","Nitur",2,15,"nonmetal"],[8,"O","Súrefni",2,16,"nonmetal"],
  [9,"F","Flúor",2,17,"halogen"],[10,"Ne","Neon",2,18,"noble"],
  [11,"Na","Natrín",3,1,"alkali"],[12,"Mg","Magnín",3,2,"alkaline"],
  [13,"Al","Ál",3,13,"post"],[14,"Si","Kísill",3,14,"metalloid"],
  [15,"P","Fosfór",3,15,"nonmetal"],[16,"S","Brennisteinn",3,16,"nonmetal"],
  [17,"Cl","Klór",3,17,"halogen"],[18,"Ar","Argon",3,18,"noble"],
  [19,"K","Kalín",4,1,"alkali"],[20,"Ca","Kalsín",4,2,"alkaline"],
  [21,"Sc","Skandín",4,3,"transition"],[22,"Ti","Títan",4,4,"transition"],
  [23,"V","Vanadín",4,5,"transition"],[24,"Cr","Króm",4,6,"transition"],
  [25,"Mn","Mangan",4,7,"transition"],[26,"Fe","Járn",4,8,"transition"],
  [27,"Co","Kóbolt",4,9,"transition"],[28,"Ni","Nikkel",4,10,"transition"],
  [29,"Cu","Kopar",4,11,"transition"],[30,"Zn","Sink",4,12,"transition"],
  [31,"Ga","Gallín",4,13,"post"],[32,"Ge","German",4,14,"metalloid"],
  [33,"As","Arsen",4,15,"metalloid"],[34,"Se","Selen",4,16,"nonmetal"],
  [35,"Br","Bróm",4,17,"halogen"],[36,"Kr","Krypton",4,18,"noble"],
  [37,"Rb","Rúbidín",5,1,"alkali"],[38,"Sr","Strontín",5,2,"alkaline"],
  [39,"Y","Yttrín",5,3,"transition"],[40,"Zr","Sirkon",5,4,"transition"],
  [41,"Nb","Níóbín",5,5,"transition"],[42,"Mo","Mólybden",5,6,"transition"],
  [43,"Tc","Teknetín",5,7,"transition"],[44,"Ru","Rúþen",5,8,"transition"],
  [45,"Rh","Ródín",5,9,"transition"],[46,"Pd","Palladín",5,10,"transition"],
  [47,"Ag","Silfur",5,11,"transition"],[48,"Cd","Kadmín",5,12,"transition"],
  [49,"In","Indín",5,13,"post"],[50,"Sn","Tin",5,14,"post"],
  [51,"Sb","Antimon",5,15,"metalloid"],[52,"Te","Tellúr",5,16,"metalloid"],
  [53,"I","Joð",5,17,"halogen"],[54,"Xe","Xenon",5,18,"noble"],
  [55,"Cs","Sesín",6,1,"alkali"],[56,"Ba","Barín",6,2,"alkaline"],
  [72,"Hf","Hafnín",6,4,"transition"],[73,"Ta","Tantal",6,5,"transition"],
  [74,"W","Volfram",6,6,"transition"],[75,"Re","Renín",6,7,"transition"],
  [76,"Os","Osmín",6,8,"transition"],[77,"Ir","Iridín",6,9,"transition"],
  [78,"Pt","Platína",6,10,"transition"],[79,"Au","Gull",6,11,"transition"],
  [80,"Hg","Kvikasilfur",6,12,"transition"],[81,"Tl","Þallín",6,13,"post"],
  [82,"Pb","Blý",6,14,"post"],[83,"Bi","Bismút",6,15,"post"],
  [84,"Po","Pólon",6,16,"metalloid"],[85,"At","Astat",6,17,"halogen"],
  [86,"Rn","Radon",6,18,"noble"],[87,"Fr","Fransín",7,1,"alkali"],
  [88,"Ra","Radín",7,2,"alkaline"],[104,"Rf","Rutherfordín",7,4,"transition"],
  [105,"Db","Dubnín",7,5,"transition"],[106,"Sg","Seaborgín",7,6,"transition"],
  [107,"Bh","Bohrín",7,7,"transition"],[108,"Hs","Hassín",7,8,"transition"],
  [109,"Mt","Meitnerín",7,9,"transition"],[110,"Ds","Darmstadtín",7,10,"transition"],
  [57,"La","Lantan",9,3,"lanthanide"],[58,"Ce","Serín",9,4,"lanthanide"],
  [59,"Pr","Praseódym.",9,5,"lanthanide"],[60,"Nd","Neódymín",9,6,"lanthanide"],
  [61,"Pm","Própemýin",9,7,"lanthanide"],[62,"Sm","Samarín",9,8,"lanthanide"],
  [63,"Eu","Evrópín",9,9,"lanthanide"],[64,"Gd","Gadólín",9,10,"lanthanide"],
  [65,"Tb","Terbín",9,11,"lanthanide"],[66,"Dy","Dysprósín",9,12,"lanthanide"],
  [67,"Ho","Holmín",9,13,"lanthanide"],[68,"Er","Erbín",9,14,"lanthanide"],
  [69,"Tm","Túlín",9,15,"lanthanide"],[70,"Yb","Ytterbín",9,16,"lanthanide"],
  [71,"Lu","Lútesín",9,17,"lanthanide"],[89,"Ac","Aktín",10,3,"actinide"],
  [90,"Th","Þórín",10,4,"actinide"],[91,"Pa","Prótaktín",10,5,"actinide"],
  [92,"U","Úran",10,6,"actinide"],[93,"Np","Neptún",10,7,"actinide"],
  [94,"Pu","Plúton",10,8,"actinide"],[95,"Am","Ameríkín",10,9,"actinide"],
  [96,"Cm","Kúrín",10,10,"actinide"],[97,"Bk","Berkelín",10,11,"actinide"],
  [98,"Cf","Kalifornín",10,12,"actinide"],[99,"Es","Einsteinin",10,13,"actinide"],
  [100,"Fm","Fermín",10,14,"actinide"],[101,"Md","Mendelevín",10,15,"actinide"],
  [102,"No","Nóbelín",10,16,"actinide"],[103,"Lr","Láresín",10,17,"actinide"],
];

const ELEM_MAP = {};
ELEMENTS.forEach(([n,t,name,row,col,cat]) => { ELEM_MAP[n] = { n, t, name, cat }; });

const PRELOADED = {
  35:"Hafsteinn", 8:"Hildur", 79:"Amena", 6:"Lára", 47:"Anh",
  29:"Valdís", 56:"Hugi", 10:"My", 88:"Natalía Mist", 43:"Ronja",
  31:"Brynhildur", 82:"Natalía Rós", 26:"Helgi", 9:"Jónatan",
  74:"Snorri", 16:"Daníella", 94:"Halldór", 78:"Unnar", 38:"Þóra",
  32:"Sean", 13:"Birna", 44:"Eyrún", 45:"Gabríel", 3:"Kalsom",
  55:"Milos", 96:"Tómas",
};

const STORAGE_KEY = "lotukerfi-assignments-v1";

const CAT_COLORS = {
  alkali:     {bg:"#fff0e6",border:"#e8834a",text:"#b85a1a"},
  alkaline:   {bg:"#fffbe6",border:"#d4a820",text:"#8a6c00"},
  transition: {bg:"#eaf3ff",border:"#4a90c4",text:"#1a5a8a"},
  post:       {bg:"#f0f7ee",border:"#5a9e6f",text:"#2a6e40"},
  metalloid:  {bg:"#f5f0ff",border:"#8a6abf",text:"#4a2a8a"},
  nonmetal:   {bg:"#e8f8f2",border:"#2daa7a",text:"#0a6a4a"},
  halogen:    {bg:"#fff0f5",border:"#d45a8a",text:"#8a1a4a"},
  noble:      {bg:"#f0f0ff",border:"#6a6adf",text:"#2a2a9a"},
  lanthanide: {bg:"#fef6ee",border:"#c4885a",text:"#7a4a1a"},
  actinide:   {bg:"#f8eef8",border:"#aa6aaa",text:"#6a1a6a"},
};

const CAT_IS = {
  alkali:"Alkalímálmur", alkaline:"Jarðalkalímálmur", transition:"Hliðarmálmur",
  post:"Eftirmálmur", metalloid:"Hálfmálmur", nonmetal:"Málmleysingi",
  halogen:"Halógen", noble:"Eðalgastegund", lanthanide:"Lanþaníð", actinide:"Aktíníð",
};

const LEGEND = [
  ["alkali","Alkalímálmar"],["alkaline","Jarðalkalímálmar"],["transition","Hliðarmálmar"],
  ["post","Eftirmálmar"],["metalloid","Hálfmálmar"],["nonmetal","Málmleysingjar"],
  ["halogen","Halógenar"],["noble","Eðalgastegundir"],["lanthanide","Lanþaníðar"],["actinide","Aktíníðar"],
];

export default function App() {
  const [studentName, setStudentName] = useState("");
  const [pending, setPending] = useState({});
  const [flash, setFlash] = useState(null);
  const [assignments, setAssignments] = useState({});
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState("idle"); // idle | saving | saved | error

  // Load from cloud storage on mount
  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get(STORAGE_KEY, true); // shared=true
        if (result && result.value) {
          setAssignments(JSON.parse(result.value));
        } else {
          setAssignments({ ...PRELOADED });
        }
      } catch (e) {
        // Key doesn't exist yet — use preloaded defaults
        setAssignments({ ...PRELOADED });
      }
      setLoading(false);
    })();
  }, []);

  // Save to cloud storage
  const cloudSave = async (data) => {
    setSaveStatus("saving");
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(data), true); // shared=true
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (e) {
      setSaveStatus("error");
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  const byPos = {};
  ELEMENTS.forEach(([n,t,name,row,col,cat]) => { byPos[`${row}-${col}`] = { n, t, name, cat }; });

  const pendingCount = Object.values(pending).filter(Boolean).length;
  const assignedList = Object.entries(assignments)
    .map(([n, student]) => ({ ...ELEM_MAP[Number(n)], student }))
    .sort((a, b) => a.n - b.n);

  const toggle = (n) => {
    if (assignments[n]) return;
    setPending(p => ({ ...p, [n]: !p[n] }));
  };

  const confirm = async () => {
    if (!studentName.trim() || pendingCount === 0) return;
    const newAssign = { ...assignments };
    let lastN = null;
    Object.entries(pending).forEach(([n, yes]) => {
      if (yes) { newAssign[Number(n)] = studentName.trim(); lastN = Number(n); }
    });
    setAssignments(newAssign);
    setPending({});
    await cloudSave(newAssign);
    if (lastN) { setFlash(lastN); setTimeout(() => setFlash(null), 1000); }
  };

  const removeAssignment = async (n) => {
    const newAssign = { ...assignments };
    delete newAssign[Number(n)];
    setAssignments(newAssign);
    await cloudSave(newAssign);
  };

  const resetToDefault = async () => {
    if (!window.confirm("Ertu viss? Þetta hleður upprunalega listann aftur.")) return;
    setAssignments({ ...PRELOADED });
    await cloudSave({ ...PRELOADED });
  };

  const clearAll = async () => {
    if (!window.confirm("Ertu viss? Þetta eyðir ÖLLUM úthlutunum.")) return;
    setAssignments({});
    await cloudSave({});
  };

  const statusLabel = {
    saving: "⏳ Vistar...",
    saved:  "✓ Vistað í skýi",
    error:  "⚠️ Villa við vistun",
    idle:   null,
  }[saveStatus];

  const statusColor = {
    saving: "#7ab0d8",
    saved:  "#3adf9a",
    error:  "#ff8888",
    idle:   null,
  }[saveStatus];

  const renderCell = (row, col) => {
    const el = byPos[`${row}-${col}`];
    if (!el) return <div key={`${row}-${col}`} style={{width:52,height:52,flexShrink:0}} />;
    const c = CAT_COLORS[el.cat];
    const isPending = !!pending[el.n];
    const isAssigned = !!assignments[el.n];
    const isFlashing = flash === el.n;
    const firstName = isAssigned ? assignments[el.n].split(" ")[0] : "";

    return (
      <div
        key={el.n}
        onClick={() => toggle(el.n)}
        title={isAssigned ? `${assignments[el.n]} — ${el.name}` : el.name}
        style={{
          width:52,height:52,flexShrink:0,
          background: isAssigned?"#1c3a5e": isPending?c.border:c.bg,
          border:`2px solid ${isAssigned?"#3a7abf":isPending?c.border:c.border+"77"}`,
          borderRadius:6,
          cursor:isAssigned?"default":"pointer",
          display:"flex",flexDirection:"column",
          alignItems:"center",justifyContent:"center",
          position:"relative",
          transition:"all 0.15s",
          boxShadow: isFlashing
            ?"0 0 0 3px #3aaa7a, 0 0 12px #3aaa7a88"
            :isPending?`0 2px 8px ${c.border}55`:"none",
        }}
      >
        <div style={{fontSize:8,color:(isAssigned||isPending)?"rgba(255,255,255,0.65)":c.text,lineHeight:1,fontFamily:"monospace"}}>{el.n}</div>
        <div style={{fontSize:el.t.length>2?10:15,fontWeight:"bold",color:(isAssigned||isPending)?"white":c.text,lineHeight:1.1,fontFamily:"Georgia, serif"}}>{el.t}</div>
        <div style={{
          fontSize:isAssigned?6.5:6,
          color:(isAssigned||isPending)?"rgba(255,255,255,0.8)":c.text,
          textAlign:"center",lineHeight:1.1,
          maxWidth:50,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis",paddingTop:1,
        }}>
          {isAssigned ? firstName : el.name}
        </div>
        {isPending && <div style={{position:"absolute",top:2,right:3,fontSize:9,color:"white",fontWeight:"bold"}}>✓</div>}
        {isAssigned && <div style={{position:"absolute",top:2,right:3,fontSize:8,color:"#3adf9a"}}>★</div>}
      </div>
    );
  };

  if (loading) return (
    <div style={{minHeight:"100vh",background:"#f4f6f9",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Georgia, serif"}}>
      <div style={{textAlign:"center",color:"#1c3a5e"}}>
        <div style={{fontSize:32,marginBottom:12}}>⚗️</div>
        <div style={{fontSize:18,fontWeight:"bold"}}>Hleður gögnum úr skýi...</div>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:"#f4f6f9",padding:"16px 12px",fontFamily:"Georgia, serif"}}>

      {/* ── Header ── */}
      <div style={{
        maxWidth:1020,margin:"0 auto 14px",
        background:"#1c3a5e",borderRadius:10,
        padding:"14px 20px",
        display:"flex",alignItems:"center",justifyContent:"space-between",
        flexWrap:"wrap",gap:12,
        boxShadow:"0 4px 16px rgba(0,0,0,0.2)",
      }}>
        <div>
          <div style={{color:"#7ab0d8",fontSize:10,letterSpacing:3,textTransform:"uppercase",marginBottom:2}}>Efnafræði · Kafli 3</div>
          <div style={{color:"white",fontWeight:"bold",fontSize:20}}>Lotukerfið — Tékklisti</div>
          <div style={{color:"#7ab0d8",fontSize:12,marginTop:4,display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
            <span>{Object.keys(assignments).length} / {ELEMENTS.length} frumefni úthlutað</span>
            <span style={{background:"#2d6a9f",borderRadius:99,padding:"1px 8px",fontSize:11}}>
              {Math.round((Object.keys(assignments).length/ELEMENTS.length)*100)}%
            </span>
            {pendingCount>0 && (
              <span style={{background:"#2d7a5a",borderRadius:99,padding:"1px 8px",fontSize:11,color:"#aaffd8"}}>
                {pendingCount} valið
              </span>
            )}
            {statusLabel && (
              <span style={{color:statusColor,fontSize:11,fontStyle:"italic"}}>{statusLabel}</span>
            )}
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:6,minWidth:220}}>
          <label style={{color:"#7ab0d8",fontSize:10,letterSpacing:2,textTransform:"uppercase"}}>Nafn nemanda</label>
          <input
            value={studentName}
            onChange={e=>setStudentName(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&confirm()}
            placeholder="Skráðu nafn hér..."
            style={{
              padding:"7px 12px",borderRadius:7,
              border:"2px solid #2d6a9f",
              background:"#0f2540",color:"white",
              fontSize:14,outline:"none",
            }}
          />
          <button
            onClick={confirm}
            disabled={!studentName.trim()||pendingCount===0}
            style={{
              padding:"9px 14px",borderRadius:7,border:"none",
              background:(!studentName.trim()||pendingCount===0)?"#1a3a5a":"#2daa7a",
              color:(!studentName.trim()||pendingCount===0)?"#3a6a8a":"white",
              fontWeight:"bold",fontSize:13,
              cursor:(!studentName.trim()||pendingCount===0)?"not-allowed":"pointer",
              transition:"background 0.2s",
              fontFamily:"Georgia, serif",
            }}
          >
            {pendingCount>0?`✔ Staðfesta ${pendingCount} frumefni`:"Veldu frumefni til að staðfesta"}
          </button>
          <div style={{display:"flex",gap:6}}>
            <button onClick={resetToDefault} style={{flex:1,padding:"6px",borderRadius:7,border:"2px solid #4a6a8a",background:"transparent",color:"#7ab0d8",fontSize:11,cursor:"pointer",fontFamily:"Georgia, serif"}}>↺ Endurstilla</button>
            <button onClick={clearAll} style={{flex:1,padding:"6px",borderRadius:7,border:"2px solid #7a3a3a",background:"transparent",color:"#c08080",fontSize:11,cursor:"pointer",fontFamily:"Georgia, serif"}}>🗑 Eyða öllu</button>
          </div>
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div style={{maxWidth:1020,margin:"0 auto 12px"}}>
        <div style={{background:"#d5dde8",borderRadius:99,height:6}}>
          <div style={{
            height:"100%",
            background:"linear-gradient(90deg, #2d6a9f, #2daa7a)",
            width:`${(Object.keys(assignments).length/ELEMENTS.length)*100}%`,
            borderRadius:99,transition:"width 0.4s",
          }}/>
        </div>
      </div>

      {/* ── Periodic Table ── */}
      <div style={{maxWidth:1020,margin:"0 auto",overflowX:"auto"}}>
        <div style={{display:"inline-block",minWidth:940}}>
          <div style={{display:"flex",gap:2,marginBottom:2}}>
            {Array.from({length:18},(_,i)=>(
              <div key={i} style={{width:52,textAlign:"center",fontSize:9,color:"#8aa0b8",fontFamily:"monospace",flexShrink:0}}>{i+1}</div>
            ))}
          </div>
          {[1,2,3,4,5,6,7].map(row=>(
            <div key={row} style={{display:"flex",gap:2,marginBottom:2}}>
              {Array.from({length:18},(_,i)=>{
                const col=i+1;
                if((row===6&&col===3)||(row===7&&col===3)){
                  return(
                    <div key={col} style={{width:52,height:52,flexShrink:0,background:row===6?"#fef6ee":"#f8eef8",border:`2px dashed ${row===6?"#c4885a66":"#aa6aaa66"}`,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:row===6?"#c4885a":"#aa6aaa"}}>
                      {row===6?"57–71":"89–103"}
                    </div>
                  );
                }
                return renderCell(row,col);
              })}
            </div>
          ))}
          <div style={{height:10}}/>
          {[9,10].map(row=>(
            <div key={row} style={{display:"flex",gap:2,marginBottom:2,alignItems:"center"}}>
              <div style={{width:52,height:52,flexShrink:0}}/>
              <div style={{width:52,height:52,flexShrink:0}}/>
              <div style={{width:52,height:52,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:row===9?"#c4885a":"#aa6aaa",textAlign:"center",lineHeight:1.4,fontStyle:"italic"}}>
                {row===9?"Lanþa-\nníðar":"Aktí-\nníðar"}
              </div>
              {Array.from({length:15},(_,i)=>renderCell(row,i+3))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Legend ── */}
      <div style={{maxWidth:1020,margin:"14px auto 0",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center"}}>
        {LEGEND.map(([cat,label])=>(
          <div key={cat} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#445566"}}>
            <div style={{width:12,height:12,borderRadius:3,background:CAT_COLORS[cat].border,flexShrink:0}}/>
            {label}
          </div>
        ))}
        <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#445566"}}>
          <div style={{width:12,height:12,borderRadius:3,background:"#1c3a5e",flexShrink:0}}/>
          Úthlutað
        </div>
      </div>

      {/* ── Assignment List ── */}
      {assignedList.length>0&&(
        <div style={{maxWidth:1020,margin:"28px auto 0"}}>
          <div style={{background:"#1c3a5e",borderRadius:"10px 10px 0 0",padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div style={{color:"white",fontWeight:"bold",fontSize:16}}>Úthlutunarlisti</div>
            <div style={{color:"#7ab0d8",fontSize:12}}>{assignedList.length} frumefni — {[...new Set(assignedList.map(a=>a.student))].length} nemendur</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"44px 52px 1fr 160px 1fr 36px",padding:"8px 16px",background:"#eef2f7",borderBottom:"2px solid #d8e4f0"}}>
            {["Nr.","Tákn","Heiti","Flokkur","Nemandi",""].map((h,i)=>(
              <div key={i} style={{fontSize:10,fontWeight:"bold",color:"#5a7a9a",textTransform:"uppercase",letterSpacing:1}}>{h}</div>
            ))}
          </div>
          <div style={{background:"white",borderRadius:"0 0 10px 10px",overflow:"hidden",boxShadow:"0 4px 16px rgba(0,0,0,0.07)"}}>
            {assignedList.map((el,idx)=>{
              const c=CAT_COLORS[el.cat];
              return(
                <div key={el.n} style={{display:"grid",gridTemplateColumns:"44px 52px 1fr 160px 1fr 36px",padding:"8px 16px",alignItems:"center",background:idx%2===0?"white":"#f7fafc",borderBottom:"1px solid #eaf0f6"}}>
                  <div style={{fontSize:11,color:"#8aa0b8",fontFamily:"monospace"}}>{el.n}</div>
                  <div style={{width:36,height:36,background:c.bg,border:`2px solid ${c.border}`,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"bold",fontSize:14,color:c.text,fontFamily:"Georgia, serif"}}>{el.t}</div>
                  <div style={{fontSize:13,color:"#1a2a3a",fontWeight:"500"}}>{el.name}</div>
                  <div><span style={{fontSize:11,padding:"2px 8px",borderRadius:99,background:c.bg,color:c.text,border:`1px solid ${c.border}88`}}>{CAT_IS[el.cat]}</span></div>
                  <div style={{fontSize:13,color:"#1c3a5e",fontWeight:"bold"}}>{el.student}</div>
                  <button onClick={()=>removeAssignment(el.n)} title="Fjarlægja" style={{background:"none",border:"none",color:"#c04a4a",cursor:"pointer",fontSize:18,padding:"2px 6px",borderRadius:4,lineHeight:1}}>×</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <div style={{height:48}}/>
    </div>
  );
}
