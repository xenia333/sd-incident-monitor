import{AGENCIES,INCIDENT_TYPES,PRIORITIES}from'../data/incidents.js'
function timeAgo(d){const m=Math.floor((Date.now()-d)/60000);if(m<1)return'Just now';if(m<60)return`${m}m ago`;return`${Math.floor(m/60)}h ${m%60}m ago`}
const S={width:'100%',background:'#0a0f1e',border:'1px solid #1e293b',color:'#cbd5e1',padding:'7px 10px',borderRadius:6,fontSize:11,fontFamily:'inherit',letterSpacing:'0.04em'}
export default function Sidebar({incidents,filters,setFilters,onSelect,selectedId}){
  const now=Date.now()
  const filtered=incidents.filter(i=>{if(filters.type!=='All'&&i.incident_type!==filters.type)return false;if(filters.agency!=='All'&&i.agency!==filters.agency)return false;if(filters.priority!=='All'&&i.priority!==parseInt(filters.priority))return false;if((now-i.timestamp)/60000>filters.timeRange)return false;return true})
  return(<aside style={{width:268,background:'#080d1a',borderRight:'1px solid #0f1f35',display:'flex',flexDirection:'column',overflow:'hidden',flexShrink:0}}>
    <section style={{padding:'14px 16px',borderBottom:'1px solid #0f1f35'}}>
      <div style={{fontSize:9,color:'#334155',letterSpacing:'0.12em',marginBottom:12}}>FILTERS</div>
      {[{label:'INCIDENT TYPE',key:'type',opts:['All',...INCIDENT_TYPES]},{label:'AGENCY',key:'agency',opts:['All',...Object.keys(AGENCIES)]},{label:'PRIORITY',key:'priority',opts:['All','1','2','3','4']}].map(({label,key,opts})=>(<div key={key} style={{marginBottom:9}}><div style={{fontSize:9,color:'#475569',marginBottom:4}}>{label}</div><select value={filters[key]} onChange={e=>setFilters(f=>({...f,[key]:e.target.value}))} style={S}>{opts.map(o=><option key={o} value={o}>{o==='All'?`All ${label}s`:o}</option>)}</select></div>))}
      <div><div style={{fontSize:9,color:'#475569',marginBottom:4}}>TIME WINDOW — Last {filters.timeRange>=60?`${filters.timeRange/60}h`:`${filters.timeRange}m`}</div><input type="range" min={15} max={180} step={15} value={filters.timeRange} onChange={e=>setFilters(f=>({...f,timeRange:Number(e.target.value)}))} style={{width:'100%',accentColor:'#3b82f6'}}/></div>
    </section>
    <section style={{padding:'12px 16px',borderBottom:'1px solid #0f1f35'}}>
      <div style={{fontSize:9,color:'#334155',letterSpacing:'0.12em',marginBottom:10}}>AGENCIES</div>
      {Object.entries(AGENCIES).map(([k,a])=>(<div key={k} style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}><div style={{width:10,height:10,borderRadius:2,background:a.color,flexShrink:0}}/><span style={{fontSize:11,color:'#94a3b8'}}>{a.label}</span><span style={{marginLeft:'auto',fontSize:10,color:'#334155'}}>{filtered.filter(i=>i.agency===k).length}</span></div>))}
    </section>
    <section style={{padding:'12px 16px',borderBottom:'1px solid #0f1f35'}}>
      <div style={{fontSize:9,color:'#334155',letterSpacing:'0.12em',marginBottom:10}}>PRIORITY</div>
      {Object.entries(PRIORITIES).map(([p,v])=>(<div key={p} style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}><div style={{width:10,height:10,borderRadius:'50%',background:v.color,flexShrink:0}}/><span style={{fontSize:11,color:'#94a3b8'}}>{v.label}</span><span style={{marginLeft:'auto',fontSize:10,color:'#334155'}}>{filtered.filter(i=>i.priority===parseInt(p)).length}</span></div>))}
    </section>
    <section style={{flex:1,overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{padding:'12px 16px 6px',fontSize:9,color:'#334155',letterSpacing:'0.12em'}}>RECENT · {filtered.length} INCIDENTS</div>
      <div style={{flex:1,overflowY:'auto',paddingBottom:8}}>
        {[...filtered].sort((a,b)=>b.timestamp-a.timestamp).slice(0,40).map(inc=>(<div key={inc.id} className="incident-row fade-in" onClick={()=>onSelect(inc)} style={{padding:'8px 16px',borderLeft:`3px solid ${PRIORITIES[inc.priority]?.color}`,marginBottom:1,background:selectedId===inc.id?'rgba(59,130,246,0.1)':'transparent'}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:2}}><span style={{fontSize:11,color:'#e2e8f0',fontWeight:500}}>{inc.incident_type}</span><span style={{fontSize:9,color:'#334155'}}>{timeAgo(inc.timestamp)}</span></div><div style={{display:'flex',gap:6,alignItems:'center'}}><span style={{fontSize:9,padding:'1px 5px',borderRadius:3,background:AGENCIES[inc.agency]?.color+'22',color:AGENCIES[inc.agency]?.color,letterSpacing:'0.05em'}}>{inc.agency}</span><span style={{fontSize:10,color:'#475569',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{inc.address}</span></div></div>))}
      </div>
    </section>
  </aside>)
}
