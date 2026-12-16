// Draws the 3D tile illustrations and writes them into every page.
// Run from the project folder: node design/tiles.mjs
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const P=(x,y,z)=>[((x-y)*.866).toFixed(1),((x+y)*.5-z).toFixed(1)].join(' ');
const poly=(pts,f)=>`<path d="M${pts.map(p=>P(...p)).join('L')}z" fill="${f}"/>`;
const C={white:['#fff','#dfe6f5','#b4c3e6'],blue:['#3f7bff','#0a4fe0','#062a7a'],red:['#ff5a50','#e6261f','#9c1510'],pink:['#fbd3dc','#f6b8c6','#cf8296'],plum:['#5a2449','#34102a','#1d0717'],ink:['#333','#111','#000']};
// box: top, face toward the left, face toward the right
const box=(x,y,z,w,d,h,c)=>{const X=x+w,Y=y+d,Z=z+h,[t,l,r]=C[c];return poly([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],t)+poly([[x,Y,Z],[X,Y,Z],[X,Y,z],[x,Y,z]],l)+poly([[X,y,Z],[X,Y,Z],[X,Y,z],[X,y,z]],r)};
const flat=(x,y,z,w,d,f)=>poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],f);      // lies on a top
const wall=(x,y,z,w,h,f)=>poly([[x,y,z+h],[x+w,y,z+h],[x+w,y,z],[x,y,z]],f);       // stuck to a left face
const base=c=>box(-65,-65,-24,130,130,24,c);
const shade=(x,y,w,d)=>flat(x,y,0,w,d,'#00000026');
const bubble=(x,y,z,w,h,c,line)=>box(x,y,z,w,10,h,c)+poly([[x+8,y+10,z],[x+24,y+10,z],[x+8,y+10,z-13]],C[c][1])+wall(x+9,y+10,z+h-14,w-18,5,line)+wall(x+9,y+10,z+h-25,w-32,5,line);
const T={
call:base('pink')+shade(-34,2,76,34)+box(-30,-8,0,56,12,98,'plum')+wall(-25,4,6,46,86,'#fff7f2')+wall(-25,4,78,46,14,'#0a4fe0')+wall(-8,4,58,25,12,'#f6b8c6')+wall(-21,4,40,28,12,'#b9cdf8')+wall(-8,4,22,25,12,'#f6b8c6'),
plan:base('blue')+shade(-38,-38,92,92)+box(-46,-46,0,88,88,8,'red')+box(-40,-40,8,76,76,5,'white')+[0,1,2].map(i=>flat(-32,-30+i*22,13,13,13,i<2?'#0a4fe0':'#b4c3e6')+flat(-12,-27+i*22,13,40-i*7,6,'#111')).join(''),
design:base('red')+shade(-44,-40,92,86)+box(-46,-42,0,88,82,6,'white')+flat(-40,-36,6,76,14,'#b4c3e6')+flat(-40,-16,6,34,50,'#b4c3e6')+flat(2,-16,6,34,50,'#b4c3e6')+box(-46,-42,42,88,82,6,'white')+flat(-40,-36,48,76,14,'#0a4fe0')+flat(-40,-16,48,34,50,'#f6b8c6')+flat(2,-16,48,34,21,'#e6261f')+flat(2,11,48,34,23,'#34102a'),
build:base('white')+shade(-40,-36,94,90)+box(-44,-44,0,42,42,40,'blue')+box(2,-44,0,42,42,40,'red')+box(-44,2,0,42,42,40,'pink')+box(2,2,0,42,42,40,'white')+box(-22,-22,40,42,42,40,'blue'),
launch:base('blue')+shade(-50,6,108,32)+box(-52,-8,0,104,14,86,'white')+wall(-52,6,72,104,14,'#111')+[0,1,2].map(i=>wall(-46+i*10,6,77,5,5,['#e6261f','#f6b8c6','#fff'][i])).join('')+wall(-44,6,40,52,24,'#0a4fe0')+wall(14,6,40,30,24,'#f6b8c6')+wall(-44,6,27,88,6,'#111')+wall(-44,6,10,30,11,'#e6261f'),
market:base('pink')+shade(-50,-12,112,40)+box(-52,-14,0,24,28,22,'white')+box(-24,-14,0,24,28,44,'blue')+box(4,-14,0,24,28,66,'blue')+box(32,-14,0,24,28,92,'red'),
advice:base('red')+shade(-48,-28,90,24)+shade(-22,26,76,22)+bubble(-50,-36,24,78,44,'white','#0a4fe0')+bubble(-22,20,14,74,38,'plum','#f6b8c6')};
for(const f of readdirSync('.').filter(f=>f.endsWith('.html'))){
  const html=readFileSync(f,'utf8');
  const used=Object.entries(T).filter(([k])=>html.includes('href="#t-'+k+'"'));
  const out='<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+used.map(([k,v])=>`<g id="t-${k}">${v}</g>`).join('\n')+'</svg>';
  writeFileSync(f,html.replace(/<!--tiles-->[\s\S]*?<!--\/tiles-->/,()=>`<!--tiles-->${out}<!--/tiles-->`));
}
