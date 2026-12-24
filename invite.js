let day=0,slide=0,lit=false;
const $=s=>document.querySelector(s), foil=$('#foil'),skip=$('#skip'), c=$('canvas'), ctx=c.getContext('2d',{willReadFrequently:true})
let hi=false,openCard=false,active=false,moved=false,last,origin
const bridePlan=[
['Wednesday, 27 January','बुधवार, 27 जनवरी',[['Moong Haath','मूंगहाथ','3:00 PM','दोपहर 3:00']]],
['Saturday, 30 January','शनिवार, 30 जनवरी',[['Vinayak Sthapana','विनायक स्थापना','8:30 AM','सुबह 8:30'],['Haldi Carnival','कार्निवल (हल्दी)','11:30 AM','सुबह 11:30'],['Sangeet','संगीत संध्या','7:00 PM','शाम 7:00']]],
['Sunday, 31 January','रविवार, 31 जनवरी',[['Kalash','कलश','9:00 AM','सुबह 9:00'],['Mayra','मायरा','11:00 AM','सुबह 11:00'],['Reception','आशीर्वाद समारोह','7:00 PM','शाम 7:00'],['Baraat welcome & Toran','बारात स्वागत व तोरण','8:30 PM','शाम 8:30'],['Wedding pheras','मंगल फेरा','11:45 PM','रात 11:45']]]]
const groomPlan=[
 , // January 27 is exclusive to the bride’s family
 [...bridePlan[1].slice(0,2),[
 ['Mangal Ganesh Sthapana','मंगल गणेश स्थापना','8:30 AM','सुबह 8:30'],
 ['Haldi Carnival','हल्दी कार्निवल','11:30 AM','सुबह 11:30'],
 ['Sangeet','संगीत','7:00 PM','शाम 7:00']]],
 [...bridePlan[2].slice(0,2),[
 ['Mangal Kalash Sthapana','मंगल कलश स्थापना','9:00 AM','सुबह 9:00'],
 ['Shubh Muhurat','शुभ मुहूर्त','10:00 AM','सुबह 10:00'],
 ['Snehil Mayra','स्नेहिल मायरा','11:00 AM','सुबह 11:00'],
 ['Var Nikasi','वर निकासी','6:30 PM','शाम 6:30'],
 ['Reception','रिसेप्शन','7:00 PM','शाम 7:00'],
 ['Panigrahan Sanskar','पाणिग्रहण संस्कार','11:45 PM','रात 11:45']]]
]
const meals=[["Breakfast", "नाश्ता", "9:00 AM", "सुबह 9:00"], ["Lunch", "लंच", "12:00 PM", "दोपहर 12:00"], ["Dinner", "रात्रि भोज", "7:00 PM", "शाम 7:00"]]
for(const family of [bridePlan,groomPlan]){
 for(const i of [1,2]){
  const rows=family[i][2]
  rows.forEach((row,k)=>row[4]=(family===groomPlan?'groom-':'')+i+'-'+(family===bridePlan&&i===2?[0,'mayra',1,2,3][k]:family===groomPlan?(i===1?[0,1,3]:[0,1,2,4,5,6])[k]:k))
  const minutes=t=>{const [h,m,p]=t.split(/[: ]/);return (+h%12+(p==='PM'?12:0))*60+(+m)}
  meals.forEach((meal,k)=>rows.push([...meal,'meals-'+(29+i)+'-'+k]))
  rows.sort((a,b)=>minutes(a[2])-minutes(b[2]))
 }
}
let plan=bridePlan
function selectSide(groom){
 plan=groom?groomPlan:bridePlan
 if(groom&&day===1)day=0
 for(const id of ['bride','groom']){
  const active=(id==='groom')===groom
  const tab=$('#'+id)
  tab.setAttribute('aria-selected',String(active))
  tab.tabIndex=active?0:-1
 }
 $('#events').setAttribute('aria-labelledby',groom?'groom':'bride')
 render()
}
$('#bride').onclick=()=>selectSide(false)
$('#groom').onclick=()=>selectSide(true)
$('#groom').tabIndex=-1
$('#sides').onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
 e.preventDefault()
 const groom=e.key==='End'||(e.key!=='Home'&&plan===bridePlan)
 selectSide(groom);$(groom?'#groom':'#bride').focus()
}
const venueMaps=['https://maps.app.goo.gl/Mqa246sC9L1PE21K9','https://maps.app.goo.gl/YkrkNodjNamh1VQS9']
const venues=[['12, Mayur Complex, Hiran Magri, Sector 4, Udaipur','12, मयूर कॉम्प्लेक्स, हिरण मगरी, सेक्टर 4, उदयपुर'],['Oriental Palace Resort, Subhash Nagar, Udaipur','ऑरियंटल पैलेस रिसॉर्ट, सुभाष नगर, उदयपुर']]
function render(){
 document.documentElement.lang=hi?'hi':'en'
 $('#lang').textContent=hi?'English':'हिंदी'
 document.querySelectorAll('[data-hi]').forEach(el=>{if(el.dataset.en===undefined)el.dataset.en=el.textContent;el.textContent=hi?el.dataset.hi:el.dataset.en})
 $('#dates').innerHTML=hi?'30 और 31<em>जनवरी 2027</em><small>शुभ विवाह · रविवार, 31 जनवरी</small>':'30 & 31<em>January 2027</em><small>Wedding · Sunday, 31 January</small>'
 const more=hi?'कार्यक्रम देखें':'View celebrations'
 skip.textContent=openCard?more:hi?'या यहाँ टैप करें':'Or tap to reveal'
 foil.ariaLabel=openCard?$('#dates').innerText+' '+more:hi?'तारीख जानें':'Reveal wedding dates'
 $('#sides').setAttribute('aria-label',hi?'विवाह कार्यक्रम':'Wedding schedules');if(openCard)$('#filters').innerHTML=['All','27 Jan','30 Jan','31 Jan'].map((n,i)=>i===1&&plan===groomPlan?'':'<button data-day='+i+' aria-pressed='+(day===i)+'>'+(hi?['सभी','27 जन॰','30 जन॰','31 जन॰'][i]:n)+'</button>').join('');if(openCard)$('section').innerHTML=plan.map(([en,h,events],i)=>{
 if(day&&day!==i+1)return "";const v=venues[+!!i]
 return '<article><h3>'+(hi?h:en)+' 2027</h3>'+events.map(([e,n,t,u],k)=>'<div class="row"><span>'+(hi?n:e)+'</span><time>'+(hi?u:t)+'</time><button type="button" class="calIcon" data-event="'+i+'-'+k+'" aria-label="'+(hi?n+' को कैलेंडर में जोड़ें':'Add '+e+' to calendar')+'"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5"/></svg></button></div>').join('')+'<a class="venue" target="_blank" rel="noopener" href="'+venueMaps[+!!i]+'"><svg aria-hidden="true" width="26" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/></svg><span><strong>'+(i?v[+hi].split(',')[0]:hi?'सियाल निवास':'Siyal Residence')+'</strong><span>'+(i?v[+hi].split(',').slice(1).join(',').trim():v[+hi])+'</span></span></a></article>'
 }).join('')
}
$('#lang').onclick=()=>{hi=!hi;render();soundUI();extras()}
render()
let gold=ctx.createLinearGradient(0,0,840,420)
;['#c88c34','#edc575','#ffdf92','#dba848','#f6d185','#c68d35'].forEach((color,i)=>gold.addColorStop(i/5,color))
ctx.fillStyle=gold;ctx.fillRect(0,0,840,462)
let texture=ctx.getImageData(0,0,840,462)
for(let i=0;i<texture.data.length;i+=4){let n=(Math.random()-.5)*74;for(let j=0;j<3;j++)texture.data[i+j]+=n}
ctx.putImageData(texture,0,0)
ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineWidth=142;ctx.lineJoin="round"
function reveal(){
 if(openCard)return
 active=false;openCard=true;soundUI();extras();c.style.opacity=$('#hint').style.opacity=0
 foil.style.touchAction='auto';$('#save').classList.add('revealed')
 $('main').hidden=$('footer').hidden=false
 render()
}
// Track the scratched area on a small grid, avoiding pixel reads during touch input.
const cleared=new Set()
function scratch(e){
 const r=foil.getBoundingClientRect(),x=(e.clientX-r.left)*840/r.width,y=(e.clientY-r.top)*462/r.height
 const [a,b]=last||[x+.1,y],dx=x-a,dy=y-b
 ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke();last=[x,y]
 const length=dx*dx+dy*dy||1
 for(let i=0;i<60;i++)for(let k=0;k<33;k++){
  const u=i*14+7-a,v=k*14+7-b,t=Math.max(0,Math.min(1,(u*dx+v*dy)/length))
  if((u-t*dx)**2+(v-t*dy)**2<71**2)cleared.add(i*33+k)
 }
 if(cleared.size>=60*33*.27)reveal()
}
foil.onpointerdown=e=>{
 moved=false;if(openCard||!e.isPrimary)return
 startMusic();active=true;origin=[e.clientX,e.clientY];last=null;foil.setPointerCapture(e.pointerId);$('#hint').style.opacity=0;scratch(e)
}
foil.onpointermove=e=>{if(active&&e.isPrimary){if(Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>6)moved=true;scratch(e)}}
foil.onpointercancel=foil.onpointerup=()=>{active=false}
function view(){startMusic();if(!openCard)reveal();else $('main').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
foil.onclick=e=>{if(!moved||!e.detail)view()}
skip.onclick=view

const track=$('#track'),music=$('#music')
let optedOut=false,failed=false
function soundUI(){
 const playing=!track.paused
 music.ariaPressed=String(playing)
 music.ariaLabel=playing?(hi?'संगीत रोकें':'Pause music'):(hi?'संगीत सुनें':'Play music')
 $('#mute').style.display=playing?'none':''
 $('#note').textContent=failed?(hi?'संगीत सुनने के लिए ऊपर टैप करें':'Tap the music icon to enable sound'):true?'':hi?'साथ में संगीत बजेगा':'Opens with music'
}
function startMusic(){
 if(optedOut||!track.paused)return
 try{Promise.resolve(track.play()).catch(()=>{failed=!optedOut;soundUI()})}catch{failed=true}
}
track.onplaying=()=>{failed=false;soundUI()}
track.onpause=soundUI
music.onclick=()=>{
 optedOut=!track.paused
 if(optedOut)track.pause()
 else startMusic()
 soundUI()
}
soundUI()
const gate=$('#gate'),pages=$('#pages'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const scrollToEl=id=>$(id).scrollIntoView({behavior:reduced?'instant':'smooth'})
gate.onclick=()=>{
 if(gate.classList.contains('open'))return
 gate.classList.add('parted','open')
 pages.inert=false
 document.body.classList.remove('locked')
 setTimeout(()=>{gate.remove();$('#explore').focus({preventScroll:true})},reduced?0:2210)
 startMusic()
}
$('#explore').onclick=()=>{$('#welcome').focus({preventScroll:true});scrollToEl('#welcome')}
$('#top').onclick=()=>scrollToEl('header')
const ceremonyTime=Date.parse('2027-01-31T23:45:00+05:30')
function clock(){
 const left=Math.ceil((ceremonyTime-Date.now())/1000)
 const output=$('#clock')
 if(left<=0){output.textContent=hi?'शुभ विवाह':'Grisha & Pratyush';return}
 const labels=hi?['दिन','घंटे','मिनट','सेकंड']:['Days','Hours','Minutes','Seconds']
 output.innerHTML=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].map((v,i)=>'<span>'+String(v).padStart(2,'0')+'<small>'+labels[i]+'</small></span>').join('')
}
function extras(){
 for(let i=0;i<5;i++)$('#photo'+i).hidden=i!==slide
 $('#caption').textContent=(hi?['गुलाबों वाली शाम','साथ में दर्शन','तुम्हारा साथ','गेंदे की खुशबू','हम दोनों']:['An evening of roses','A moment of prayer','Side by side','Marigold nights','Just us'])[slide]
 $('#counter').textContent=(hi?'रोकने के लिए दबाकर रखें':'Hold to pause · Swipe to flip')+' · '+(slide+1)+' / 5'
 $('#diya span').textContent=lit?(hi?'आपके आशीर्वाद के लिए धन्यवाद':'Thank you for your blessings'):(hi?'दीप जलाएँ':'Tap to light the diya')
 clock()
}
extras();setInterval(clock,1000)
document.addEventListener('visibilitychange',clock)
window.addEventListener('pageshow',clock)
window.addEventListener('focus',clock)
$('#diya').onclick=()=>{lit=!lit;$('#diya').setAttribute('aria-pressed',String(lit));extras()}
const flip=$('#flip')
let pointer=null,started=0,x0=0,skipClick=false,visible=false,autoTimer
function schedulePhoto(){
 clearTimeout(autoTimer)
 if(visible&&!document.hidden&&pointer===null)
  autoTimer=setTimeout(()=>turn(1),3000)
}
function turn(n){
 slide=(slide+n+5)%5;extras()
 if(!reduced)flip.animate([{transform:'rotate(-2deg) rotateY(65deg)'},{transform:'rotate(-2deg) rotateY(0)'}],{duration:240,easing:'ease-out'})
 schedulePhoto()
}
flip.onpointerdown=e=>{
 if(pointer!==null||e.button!==0)return
 pointer=e.pointerId;started=Date.now();x0=e.clientX;skipClick=false
 clearTimeout(autoTimer)
 flip.setPointerCapture(pointer)
}
function releasePhoto(e){
 if(pointer===null||e.pointerId!==pointer)return
 pointer=null
 const dx=e.clientX-x0,swiped=e.type==='pointerup'&&Math.abs(dx)>35
 skipClick=swiped||e.type!=='pointerup'||Date.now()-started>=250
 if(swiped)turn(dx<0?1:-1)
 else schedulePhoto()
}
flip.onpointerup=flip.onpointercancel=flip.onlostpointercapture=releasePhoto
flip.oncontextmenu=e=>e.preventDefault()
flip.onclick=e=>{if(!skipClick||!e.detail)turn(1);skipClick=false}
document.addEventListener('visibilitychange',schedulePhoto)
if(typeof IntersectionObserver!=='undefined'){
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting&&entry.intersectionRatio>=.25
  schedulePhoto()
 },{threshold:[0,.25]}).observe(flip)
}else{visible=true;schedulePhoto()}
$('#filters').onclick=e=>{if(e.target.dataset.day!==undefined){day=+e.target.dataset.day;render()}}
function calendar(i,k){
 const [name,,time]=plan[i][2][k], [h,m,ampm]=time.split(/[: ]/)
 const start=Date.UTC(2027,0,[27,30,31][i],+h%12+(ampm==='PM'?12:0),+m-330)
 const date=n=>new Date(n).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Grisha Pratyush//Invitation//EN','BEGIN:VEVENT','UID:gp2027-'+(plan[i][2][k][4]||i+'-'+k)+'@wedding.local','DTSTAMP:'+date(Date.now()),'DTSTART:'+date(start),'SUMMARY:'+name+' | Grisha (Ranu) & Pratyush','LOCATION:'+venues[+!!i][0].replaceAll(',', '\\,'),'URL:'+venueMaps[+!!i],'END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
$('section').onclick=e=>{
 const btn=e.target.closest('[data-event]');if(!btn)return
 const [i,k]=btn.dataset.event.split('-').map(Number),a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([calendar(i,k)],{type:'text/calendar;charset=utf-8'}))
 a.download=(plan===groomPlan?'Groom-':'')+plan[i][2][k][0]+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}

document.body.classList.add('locked','interactive');pages.inert=true;

if(typeof window!=='undefined'){

 const updatePage=()=>{
 const contact=location.hash==='#contacts'
 document.body.classList.toggle('contactOnly',contact)
 if(contact){document.body.classList.remove('locked');$('#contacts').focus();window.scrollTo(0,0)}
 else if(!openCard){document.body.classList.add('locked')}
 else $('#contactLink').focus()
 }
 window.addEventListener('hashchange',updatePage)
 if(location.hash==='#contacts')updatePage()
}
