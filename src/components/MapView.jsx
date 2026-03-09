import{useEffect,useRef,useState}from'react'
import L from'leaflet'
import{AGENCIES,PRIORITIES}from'../data/incidents.js'

export const MAP_STYLES={
  'Dark':       'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  'Light':      'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  'Street':     'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  'Satellite':  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  'Terrain':    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
}

function makeIcon(inc){const pColor=PRIORITIES[inc.priority]?.color||'#6b7280';const aColor=AGENCIES[inc.agency]?.color||'#3b82f6';const pulse=inc.priority===1?`<circle cx="13" cy="13" r="8" fill="none" stroke="${pColor}" stroke-width="1.5" opacity="0.5"><animate attributeName="r" values="8;16" dur="1.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.6;0" dur="1.5s" repeatCount="indefinite"/></circle>`:'';const svg=`<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">${pulse}<circle cx="13" cy="13" r="7" fill="${pColor}" fill-opacity="0.9" stroke="${aColor}" stroke-width="2.5"/><circle cx="13" cy="13" r="3" fill="white" fill-opacity="0.7"/></svg>`;return L.divIcon({html:svg,className:'',iconSize:[26,26],iconAnchor:[13,13],popupAnchor:[0,-15]})}

function popupHtml(inc){const p=PRIORITIES[inc.priority];const a=AGENCIES[inc.agency];const mins=Math.floor((Date.now()-inc.timestamp)/60000);const ago=mins<1?'Just now':mins<60?`${mins}m ago`:`${Math.floor(mins/60)}h ${mins%60}m ago`;return`<div style="padding:14px 16px;min-width:210px;font-family:'DM Mono',monospace"><div style="margin-bottom:10px"><span style="font-size:10px;padding:2px 8px;border-radius:4px;background:${p?.color}22;color:${p?.color};border:1px solid ${p?.color}44;letter-spacing:.06em">${p?.label}</span></div><div style="font-size:14px;font-weight:700;color:#f1f5f9;margin-bottom:10px;font-family:'Syne',sans-serif">${inc.incident_type}</div><div style="font-size:11px;color:#64748b;margin-bottom:4px">📍 ${inc.address}</div><div style="font-size:11px;color:#64748b;margin-bottom:4px">🕐 ${ago}</div><div style="margin-top:10px;padding-top:10px;border-top:1px solid #1e293b;display:flex;align-items:center;gap:6px"><div style="width:8px;height:8px;border-radius:2px;background:${a?.color};flex-shrink:0"></div><span style="font-size:11px;color:${a?.color}">${a?.label}</span><span style="margin-left:auto;font-size:9px;color:#334155">${inc.id}</span></div></div>`}

export default function MapView({incidents}){
  const containerRef=useRef(null)
  const mapRef=useRef(null)
  const tileRef=useRef(null)
  const clusterRef=useRef(null)
  const[style,setStyle]=useState('Dark')

  useEffect(()=>{
    if(mapRef.current)return
    const map=L.map(containerRef.current,{center:[32.7157,-117.1611],zoom:11})
    const tile=L.tileLayer(MAP_STYLES['Dark'],{attribution:'© CartoDB',maxZoom:19})
    tile.addTo(map)
    mapRef.current=map
    tileRef.current=tile
    return()=>{map.remove();mapRef.current=null}
  },[])

  useEffect(()=>{
    if(!mapRef.current||!tileRef.current)return
    tileRef.current.setUrl(MAP_STYLES[style])
  },[style])

  useEffect(()=>{
    if(!mapRef.current)return
    import('leaflet.markercluster').then(()=>{
      if(clusterRef.current)mapRef.current.removeLayer(clusterRef.current)
      const group=L.markerClusterGroup({maxClusterRadius:50,showCoverageOnHover:false,iconCreateFunction(cluster){const count=cluster.getChildCount();const minP=Math.min(...cluster.getAllChildMarkers().map(m=>m.options._priority||4));const color=PRIORITIES[minP]?.color||'#3b82f6';const size=count>50?44:count>20?38:30;return L.divIcon({html:`<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color}22;border:2px solid ${color}88;display:flex;align-items:center;justify-content:center;color:${color};font-family:'DM Mono',monospace;font-size:11px;font-weight:500">${count}</div>`,className:'',iconSize:[size,size],iconAnchor:[size/2,size/2]})}})
      incidents.forEach(inc=>{const marker=L.marker([inc.latitude,inc.longitude],{icon:makeIcon(inc),_priority:inc.priority});marker.bindPopup(popupHtml(inc),{maxWidth:260});group.addLayer(marker)})
      mapRef.current.addLayer(group)
      clusterRef.current=group
    })
  },[incidents])

  return(
    <div style={{width:'100%',height:'100%',position:'relative'}}>
      <div ref={containerRef} style={{width:'100%',height:'100%'}}/>
      <div style={{position:'absolute',bottom:24,right:12,zIndex:1000,display:'flex',flexDirection:'column',gap:4}}>
        <div style={{fontSize:9,color:'#475569',letterSpacing:'0.1em',textAlign:'center',marginBottom:2}}>MAP STYLE</div>
        {Object.keys(MAP_STYLES).map(s=>(
          <button key={s} onClick={()=>setStyle(s)} style={{
            padding:'5px 10px',fontSize:10,borderRadius:5,fontFamily:'inherit',
            letterSpacing:'0.05em',cursor:'pointer',
            background:style===s?'#1d4ed8':'#0d1220',
            border:`1px solid ${style===s?'#3b82f6':'#1e293b'}`,
            color:style===s?'#fff':'#64748b',
            transition:'all 0.15s ease',
          }}>{s}</button>
        ))}
      </div>
    </div>
  )
}
