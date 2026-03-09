import{useState,useMemo}from'react'
import{useIncidents}from'./hooks/useIncidents.js'
import Header from'./components/Header.jsx'
import Sidebar from'./components/Sidebar.jsx'
import MapView from'./components/MapView.jsx'
const DF={type:'All',agency:'All',priority:'All',timeRange:180}
export default function App(){
  const{incidents,loading,lastUpdate,refresh}=useIncidents(30000)
  const[filters,setFilters]=useState(DF)
  const[selectedId,setSelectedId]=useState(null)
  const[sidebarOpen,setSidebarOpen]=useState(true)
  const filtered=useMemo(()=>{const now=Date.now();return incidents.filter(i=>{if(filters.type!=='All'&&i.incident_type!==filters.type)return false;if(filters.agency!=='All'&&i.agency!==filters.agency)return false;if(filters.priority!=='All'&&i.priority!==parseInt(filters.priority))return false;if((now-i.timestamp)/60000>filters.timeRange)return false;return true})},[incidents,filters])
  return(<div style={{display:'flex',flexDirection:'column',height:'100vh',overflow:'hidden'}}>
    <Header count={filtered.length} loading={loading} lastUpdate={lastUpdate} onRefresh={refresh} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
    <div style={{display:'flex',flex:1,overflow:'hidden'}}>
      {sidebarOpen&&<Sidebar incidents={incidents} filters={filters} setFilters={setFilters} onSelect={inc=>setSelectedId(inc.id)} selectedId={selectedId}/>}
      <div style={{flex:1,position:'relative'}}>
        <MapView incidents={filtered}/>
        {loading&&incidents.length===0&&(<div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(6,11,20,0.9)',zIndex:999}}><div style={{textAlign:'center'}}><div style={{fontSize:32,marginBottom:12}}>🚔</div><div style={{fontSize:12,color:'#3b82f6',letterSpacing:'0.12em'}}>LOADING INCIDENTS...</div></div></div>)}
      </div>
    </div>
  </div>)
}
