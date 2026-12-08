const at=(x,y,s,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c}</g>`;
const leaf='<path d="M0 0Q14-14 34 0Q14 14 0 0Z" fill="#6f8f77"/><path d="M2 0H28" stroke="#dbe7dd"/>';
let bloom='';[[0,0],[-17,-8],[16,-10],[-12,14],[14,13],[0,-20],[0,21],[-26,7],[27,4]].forEach(([x,y],i)=>{
 bloom+=at(x,y,1,[0,90,180,270].map(a=>`<ellipse cy="-5.5" rx="4.5" ry="6" transform="rotate(${a})" fill="${['#e5a9bf','#f0c3d3','#d78ca8'][i%3]}"/>`).join('')+'<circle r="2" fill="#fff"/>',i*23)});
const vine=d=>`<path d="${d}" fill="none" stroke="#6f8f77" stroke-width="2"/>`;
let half=vine('M0 120C40 40 110 100 200 20')+vine('M10 0C10 70 80 90 140 140');
[[20,80,-80],[55,66,20],[105,66,-60],[150,56,15],[60,95,150],[105,115,0],[14,40,60]].forEach(a=>half+=at(a[0],a[1],1,leaf,a[2]));
const live=c=>`<g class="b"><g class="w">${c}</g></g>`;
[[42,45,1.15],[38,115,.8],[118,40,.65],[92,92,.55],[168,28,.4]].forEach(a=>half+=at(...a,live(bloom)));
let panel=vine('M110 0C10 100 210 200 100 300S10 500 120 600')+'<path d="M225 0V600M233 0V600" stroke="#a9546f" fill="none" opacity=".4"/>';
for(let y=40;y<600;y+=55)panel+=at(105,y,1.3,leaf,y%110?200:-20);
[70,230,390,540].forEach((y,i)=>panel+=at(i%2?160:65,y,1.4,bloom));
export const floraSvg = half + `<g transform="translate(400) scale(-1 1)">${half}</g>`
export const panelSvg = panel
