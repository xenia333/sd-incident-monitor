export const AGENCIES={SDPD:{label:'San Diego PD',color:'#3b82f6'},SHERIFF:{label:'SD Sheriff',color:'#f59e0b'},ELCAJON:{label:'El Cajon PD',color:'#10b981'}}
export const INCIDENT_TYPES=['Traffic Stop','Suspicious Person','Disturbance','Assault','Theft','Burglary','DUI','Medical','Noise Complaint','Welfare Check','Vehicle Accident','Vandalism','Drug Activity','Trespassing']
export const PRIORITIES={1:{label:'Priority 1',color:'#ef4444',glow:'rgba(239,68,68,0.6)'},2:{label:'Priority 2',color:'#f97316',glow:'rgba(249,115,22,0.5)'},3:{label:'Priority 3',color:'#eab308',glow:'rgba(234,179,8,0.4)'},4:{label:'Priority 4',color:'#6b7280',glow:'rgba(107,114,128,0.3)'}}
const ZONES=[
  {latMin:32.60,latMax:32.88,lngMin:-117.10,lngMax:-116.90},
  {latMin:32.63,latMax:32.80,lngMin:-117.20,lngMax:-117.10},
  {latMin:32.68,latMax:32.78,lngMin:-117.25,lngMax:-117.20},
]
function randInZone(){const z=ZONES[Math.floor(Math.random()*ZONES.length)];return{lat:z.latMin+Math.random()*(z.latMax-z.latMin),lng:z.lngMin+Math.random()*(z.lngMax-z.lngMin)}}
function mockIncident(id){const ak=Object.keys(AGENCIES);const streets=['Broadway','Market St','El Cajon Blvd','University Ave','Mission Blvd','Garnet Ave','Rosecrans St','Miramar Rd','Balboa Ave','Imperial Ave','National Ave','Harbor Dr'];const blocks=['100','200','400','800','1200','1600'];const{lat,lng}=randInZone();return{id:`INC-${String(id).padStart(4,'0')}`,incident_type:INCIDENT_TYPES[Math.floor(Math.random()*INCIDENT_TYPES.length)],priority:Math.ceil(Math.random()*4),timestamp:new Date(Date.now()-Math.floor(Math.random()*180)*60000),latitude:lat,longitude:lng,address:`${blocks[Math.floor(Math.random()*blocks.length)]} block of ${streets[Math.floor(Math.random()*streets.length)]}`,agency:ak[Math.floor(Math.random()*ak.length)]}}
export async function fetchIncidents(){await new Promise(r=>setTimeout(r,500));return Array.from({length:80},(_,i)=>mockIncident(i+1))}
