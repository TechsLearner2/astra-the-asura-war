// Extract the ARTX factory from the REAL game file and exercise it exactly
// as the game does: one instance bound to the render context, one per sigil.
const fs=require('fs'),path=require('path');
const L=require(path.join(__dirname,'lib.js'));
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');

const a=html.indexOf('function ARTX(c){');
if(a<0){ console.log('FACTORY NOT FOUND IN FILE'); process.exit(1) }
// find the matching close: the factory ends with 'return {SIG,DEVPAL};}'  then newline
const endMark='return {SIG,DEVPAL};\n}';
const b=html.indexOf(endMark,a);
if(b<0){ console.log('FACTORY END NOT FOUND'); process.exit(1) }
const src=html.slice(a,b+endMark.length);
console.log('extracted factory:',src.length,'chars');

const ARTX=new Function(src+'\nreturn ARTX;')();
const out=L.mk(1200,700);const g=out.A.ctx;
g.fillStyle='#0b0910';g.fillRect(0,0,1200,700);

// --- sigil path, mirroring paintSigil() ---
const probe=ARTX(g);
function paintSigil(cv,key){
  const gg=cv.getContext('2d'),S=cv.width,art=ARTX(gg);
  const fn=art.SIG[key]||art.SIG.other;
  gg.setTransform(1,0,0,1,0,0);gg.clearRect(0,0,S,S);
  gg.save();gg.scale(S/300,S/300);
  try{fn()}catch(e){console.log('  SIGIL FAIL',key,e.message)}
  gg.restore();
}
const keys=Object.keys(probe.SIG);
let fails=0;
keys.forEach((k,i)=>{
  const t=L.mk(300,300);
  paintSigil(t.cv,k);
  const x=(i%6)*196+14,y=Math.floor(i/6)*205+12;
  g.drawImage(t.cv,x,y,178,178);
  g.fillStyle='#e8d7a8';g.font='bold 12px sans-serif';g.textAlign='center';
  g.fillText(k.toUpperCase(),x+89,y+196);
});
console.log('sigils:',keys.length,'failures:',fails);
const outDir=path.join(__dirname,'..','..','render');
try{fs.mkdirSync(outDir,{recursive:true})}catch(e){}
out.cv.toFile(path.join(outDir,'e2e.png')).then(()=>console.log('E2E RENDER OK'),e=>console.log('ERR',e.message));
