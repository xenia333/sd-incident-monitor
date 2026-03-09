import{useState,useEffect,useCallback}from'react'
import{fetchIncidents}from'../data/incidents.js'
export function useIncidents(intervalMs=30000){
  const[incidents,setIncidents]=useState([])
  const[loading,setLoading]=useState(false)
  const[lastUpdate,setLastUpdate]=useState(null)
  const[error,setError]=useState(null)
  const refresh=useCallback(async()=>{setLoading(true);setError(null);try{const data=await fetchIncidents();setIncidents(data);setLastUpdate(new Date())}catch(e){setError(e.message)}finally{setLoading(false)}},[])
  useEffect(()=>{refresh();const id=setInterval(refresh,intervalMs);return()=>clearInterval(id)},[refresh,intervalMs])
  return{incidents,loading,lastUpdate,error,refresh}
}
