const API=''; // Cloudflare Worker URL later
const ADMIN_PIN='9999'; // CHANGE THIS
const $=id=>document.getElementById(id);
const load=(k,d)=>JSON.parse(localStorage.getItem(k)||JSON.stringify(d));
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let schools=load('schools',[]),students=load('students',[]),scans=load('scans',[]),orders=load('orders',[]);
function toggleMenu(){$('menu').classList.toggle('hidden')}
function myStudent(){return students.find(s=>s.id==localStorage.getItem('myId'))}
function loggedSchool(){return schools.find(s=>s.phone==localStorage.getItem('schoolPhone'))}
async function api(path,method,body){if(!API)return;try{await fetch(API+path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}catch(e){}}
async function loadAll(){if(!API)return;try{schools=await(await fetch(API+'/schools')).json();students=await(await fetch(API+'/students')).json();save('schools',schools);save('students',students)}catch(e){}}
function sos(){navigator.geolocation.getCurrentPosition(p=>alert('SOS: '+p.coords.latitude+','+p.coords.longitude),()=>alert('SOS sent'))}
function todayScans(){return scans.filter(s=>s.date==new Date().toDateString())}
