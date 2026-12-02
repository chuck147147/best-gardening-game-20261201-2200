const canvas = document.querySelector('#garden');
const ctx = canvas.getContext('2d');
const W = 1280, H = 720;
const art = {
  night: new Image(), crops: new Image(), gardener: new Image(), title: new Image()
};
art.night.src = './assets/media-generation-moonlit-garden-background-0-a6aa1aa0-22ff-4e3a-8759-7ea270f644ae.webp';
art.crops.src = './assets/media-generation-moonlit-garden-crops-0-2ee6e9e3-2ad6-44ff-b081-52ff27c72648.webp';
art.gardener.src = './assets/media-generation-moonlit-garden-gardener-0-fdc24ca7-bc70-4734-a5b2-f6c3ac4731cf.webp';
art.title.src = './assets/media-generation-moonlit-garden-title-art-0-7b1e8587-b112-4c02-8edd-0ff762325de5.webp';
let gardenerCutout;
art.gardener.addEventListener('load', () => { const c=document.createElement('canvas'); c.width=art.gardener.naturalWidth; c.height=art.gardener.naturalHeight; const g=c.getContext('2d'); g.drawImage(art.gardener,0,0); const d=g.getImageData(0,0,c.width,c.height); for(let i=0;i<d.data.length;i+=4){const m=Math.min(d.data[i],d.data[i+1],d.data[i+2]); if(m<28&&Math.max(d.data[i],d.data[i+1],d.data[i+2])-m<20)d.data[i+3]=0;} g.putImageData(d,0,0); gardenerCutout=c; });
let cropsCutout;
art.crops.addEventListener('load', () => { const c=document.createElement('canvas'); c.width=art.crops.naturalWidth; c.height=art.crops.naturalHeight; const g=c.getContext('2d'); g.drawImage(art.crops,0,0); const d=g.getImageData(0,0,c.width,c.height); for(let i=0;i<d.data.length;i+=4){const m=Math.min(d.data[i],d.data[i+1],d.data[i+2]); if(m<25&&Math.max(d.data[i],d.data[i+1],d.data[i+2])-m<20)d.data[i+3]=0;} g.putImageData(d,0,0); cropsCutout=c; });
const beds = Array.from({length: 12}, (_, i) => ({stage: [1,3,0,2,0,1,3,0,2,1,0,2][i], wet: i % 4 === 0, x: 0, y: 0}));
let tool = 'seed', seeds = 12, harvest = 0, night = 1, score = 0, toastTimer;
const flowers = ['✦','✧','✦','❋'];
function rounded(x,y,w,h,r,color,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
function leaf(x,y,rx,ry,angle,color){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.restore()}
function plant(x,y,stage,wet,index){
  ctx.save();ctx.translate(x,y);ctx.fillStyle='#1b3328';ctx.beginPath();ctx.ellipse(0,8,37,12,0,0,Math.PI*2);ctx.fill();
  if(stage===0){ctx.strokeStyle='#c4a45d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-8,7);ctx.lineTo(0,-5);ctx.lineTo(8,7);ctx.stroke();ctx.fillStyle='#e6ca80';ctx.beginPath();ctx.arc(0,-7,3,0,Math.PI*2);ctx.fill()}
  if(stage>0){const h=stage===1?29:stage===2?48:68;ctx.strokeStyle=stage===3?'#719b65':'#65976b';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,5);ctx.quadraticCurveTo(-4,-h*.45,0,-h);ctx.stroke();leaf(-9,-h*.42,13,6,-.5,'#83ae72');leaf(10,-h*.62,14,6,.48,'#5f986b');leaf(-8,-h*.82,10,5,-.4,'#9abf77');if(stage>=2){leaf(9,-h*.28,10,5,.52,'#70a878')}
    if(stage===3){ctx.shadowColor='#f5cb70';ctx.shadowBlur=16;ctx.fillStyle=index%3===0?'#f4cb78':'#e7a967';ctx.beginPath();ctx.arc(0,-h-3,12,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#fff1b8';ctx.beginPath();ctx.arc(-4,-h-7,3,0,Math.PI*2);ctx.fill()}}
  if(cropsCutout&&stage>0){const bands=[null,[0,500],[500,560],[1900,836]],band=bands[stage];const sy=0,sh=912;ctx.drawImage(cropsCutout,band[0],sy,band[1],sh,-53,-72,106,88)}
  if(wet){ctx.strokeStyle='#7bc8d2';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,7,27,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#a1d7de';ctx.font='14px Georgia';ctx.fillText('✧',22,-12)}ctx.restore()
}
function draw(){
  ctx.clearRect(0,0,W,H);
  if(art.night.complete&&art.night.naturalWidth){const iw=art.night.naturalWidth,ih=art.night.naturalHeight;ctx.drawImage(art.night,0,0,iw,ih,0,0,W,H)}else{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#143337');g.addColorStop(1,'#172822');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.fillStyle='#06171dbb';ctx.fillRect(0,0,W,H);
  // Moonlit sign and constellation accents.
  rounded(40,28,300,72,16,'#08191ed9','#ddc77a66');ctx.fillStyle='#e6d697';ctx.font='italic 25px Georgia';ctx.fillText('A garden after dusk',60,61);ctx.fillStyle='#a9beaa';ctx.font='12px system-ui';ctx.fillText('TEND THE LITTLE THINGS',61,82);
  ctx.fillStyle='#f1dfa6';ctx.font='18px Georgia';[['✦',430,67],['·',470,47],['✧',520,91],['·',580,50],['✦',795,52],['·',845,86],['✧',1005,59],['·',1140,105]].forEach(a=>ctx.fillText(...a));
  // Lanterns frame the play space.
  for(let i=0;i<7;i++){const x=420+i*105,y=130+(i%2)*14;ctx.strokeStyle='#d8c37c99';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y-68);ctx.lineTo(x,y-6);ctx.stroke();ctx.shadowColor='#ffc969';ctx.shadowBlur=20;rounded(x-11,y-4,22,32,8,'#d69245','#f2d28b');ctx.shadowBlur=0;ctx.fillStyle='#ffecae';ctx.fillRect(x-2,y+2,4,20)}
  // Garden paths and raised beds, arranged in a legible three by four grid.
  ctx.fillStyle='#c5a96c22';ctx.beginPath();ctx.ellipse(640,500,550,175,0,0,Math.PI*2);ctx.fill();
  beds.forEach((b,i)=>{const col=i%4,row=Math.floor(i/4);const x=337+col*203+(row%2)*12,y=307+row*138;b.x=x;b.y=y;ctx.save();ctx.translate(x,y);ctx.fillStyle='#050f12aa';ctx.beginPath();ctx.ellipse(0,40,83,28,0,0,Math.PI*2);ctx.fill();rounded(-77,-13,154,73,14,'#654b32','#c39c5b');rounded(-68,-7,136,57,10,'#211e19','#907449');ctx.fillStyle='#493723';ctx.fillRect(-64,-1,128,44);for(let k=0;k<4;k++){ctx.fillStyle=k%2?'#63482d':'#775639';ctx.fillRect(-61+k*33,-3,2,47)}plant(0,8,b.stage,b.wet,i);ctx.restore()});
  // A small, warm gardener sprite using the provided art as a featured portrait.
  if(gardenerCutout){ctx.save();ctx.shadowColor='#f5d68a66';ctx.shadowBlur=18;ctx.drawImage(gardenerCutout,1035,425,178,230);ctx.restore()}else{ctx.fillStyle='#d7ba74';ctx.beginPath();ctx.arc(1120,512,18,0,Math.PI*2);ctx.fill()}
  // Watering can in hand: clearly visible, made from simple graphic shapes.
  ctx.save();ctx.translate(1082,582);ctx.rotate(-.12);rounded(-28,-21,51,40,10,'#78969a','#d0c48a');ctx.strokeStyle='#c6bd89';ctx.lineWidth=5;ctx.beginPath();ctx.arc(-5,-22,17,Math.PI,Math.PI*2);ctx.stroke();ctx.fillStyle='#b7c5b0';ctx.beginPath();ctx.moveTo(20,-15);ctx.lineTo(47,-28);ctx.lineTo(51,-23);ctx.lineTo(22,-5);ctx.fill();ctx.fillStyle='#9edee0';for(let d=0;d<4;d++){ctx.beginPath();ctx.arc(56+d*5,-12+d*9,2,0,Math.PI*2);ctx.fill()}ctx.restore();
  // Tool cue in the world.
  rounded(865,612,330,42,14,'#071419d9','#d8c47855');ctx.fillStyle='#f0d791';ctx.font='13px system-ui';ctx.fillText(tool==='water'?'WATERING CAN READY':tool==='harvest'?'GATHER RIPE MOONFRUIT':'MOON SEEDS READY',885,638);
  requestAnimationFrame(draw);
}
function notify(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1700)}
function sync(){document.querySelector('#seeds').textContent=seeds;document.querySelector('#harvest').textContent=harvest;document.querySelector('#night').textContent=String(night).padStart(2,'0');document.querySelector('#score').textContent=String(score).padStart(3,'0')}
function choose(name){tool=name;document.querySelectorAll('.tool').forEach(b=>b.classList.toggle('active',b.dataset.tool===name));draw()}
document.querySelectorAll('.tool').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.tool)));
window.addEventListener('keydown',e=>{if(e.key==='1')choose('seed');if(e.key==='2')choose('water');if(e.key==='3')choose('harvest');if(e.code==='Space'){e.preventDefault();advance()}});
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let closest=-1,dist=Infinity;beds.forEach((b,i)=>{const d=Math.hypot(x-b.x,y-(b.y+8));if(d<dist){dist=d;closest=i}});if(dist>93)return;const b=beds[closest];if(tool==='seed'){if(b.stage===0&&seeds>0){b.stage=1;seeds--;notify('A moon seed settles into the soil ✦')}else notify(seeds===0?'No seeds left — harvest to earn more.':'That bed is already growing.')}else if(tool==='water'){if(b.stage){b.wet=true;b.stage=Math.min(3,b.stage+1);score+=10;notify('Silver dew hastens the growth ✧')}else notify('Plant a seed before watering.')}else if(tool==='harvest'){if(b.stage===3){b.stage=0;b.wet=false;harvest++;score+=35;seeds+=2;notify('Moonfruit gathered · +2 seed packets')}else notify('Give this crop another night to ripen.')};sync()});
function advance(){night=night%7+1;beds.forEach(b=>{if(b.stage>0&&b.stage<3){b.stage=Math.min(3,b.stage+(b.wet?1:Math.random()<.56?1:0));b.wet=false}});document.querySelector('#weather').textContent=['Dewfall · gentle rain tonight','Clear skies · starlight for seedlings','Silver mist · a growing night'][night%3];sync();notify(`Night ${String(night).padStart(2,'0')} begins beneath the moon`)}
sync();draw();
