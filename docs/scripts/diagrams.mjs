import fs from 'node:fs';
import path from 'node:path';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dark='#30241f', accent='#993804', peach='#ffc897', ink='#30241f';
const txt=(x,y,t,size=26,color=ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${color}">${e(t)}</text>`;
const box=(x,y,w,h,color,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
export function draw(root,c,n){
 const number=String(n).padStart(2,'0');
 let out=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="396" viewBox="0 0 760 396" role="img" aria-labelledby="t d"><title id="t">${e(c.fig)}</title><desc id="d">${e(c.rows.map(r=>r.join(' ')).join('。'))}</desc><g font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif">`;
 out+=box(0,0,760,396,'#fff0df',22)+txt(36,60,c.fig,34,dark,700)+box(639,24,88,46,dark,23)+txt(683,56,number,26,'#fff',600,'middle');
 if(n===6){
  out+=box(24,94,712,276,'#fff');
  out+=txt(52,141,'链接写法',23,ink,650)+txt(405,141,'页面小节',23,ink,650)+txt(640,141,'结果',23,ink,650);
  for(const [i,link] of ['#time','#seat','#seats'].entries()){
   let y=157+i*66,failed=i===1,col=failed?'#a43326':'#116446';
   out+=box(44,y,225,53,failed?'#ffede9':'#e9f7f1',8)+txt(62,y+36,'href="'+link+'"',25,col,600);
   out+='<path d="M287 '+(y+26)+'h88m-10 -8 10 8-10 8" stroke="'+col+'" stroke-width="3" fill="none" '+(failed?'stroke-dasharray="6 4"':'')+'/>';
   out+=txt(405,y+36,i===0?'id="time"':'id="seats"',25,ink,600)+txt(640,y+36,failed?'缺 s':'匹配',24,col,650)
  }
 }else if(n===7){
  out+=box(25,92,710,279,'#fff')+txt(47,135,'场次',22,ink,650)+txt(178,135,'已知席数',22,ink,650)+txt(525,135,'还要核对什么',22,ink,650);
  for(const [i,r] of [['下午',4,1,'R04 儿童数'],['晚间',2,2,'已确认 4 席']].entries()){
   const y=147+i*77;
   out+=txt(47,y+45,r[0],27,ink,600);
   for(let k=0;k<r[1]+r[2];k++)out+=box(177+k*50,y+11,42,42,k<r[1]?accent:'#ffc897',8);
   if(!i)out+=txt(444,y+46,'?',35,accent,700);
   out+=txt(525,y+45,r[3],24,ink,550);
  }
  out+=box(44,311,23,23,accent,5)+txt(80,332,'成人',23)+box(190,311,23,23,'#ffc897',5)+txt(226,332,'儿童',23)+txt(367,332,'每一格代表已知的 1 席',23)
 }else if(n===8){
  for(const [i,[label,note]] of c.rows.entries()){
   const x=25+i*240,hot=i===1;
   out+=box(x,98,230,182,hot?accent:'#fff',12)+txt(x+115,155,label,31,hot?'#fff':ink,650,'middle')+txt(x+115,205,note,29,hot?'#fff':accent,650,'middle')+txt(x+115,253,['零席申请','刚好坐满','超过上限'][i],22,hot?'#fff0d8':ink,500,'middle')
  }
  out+=box(25,295,710,75,dark)+txt(380,343,'申请人数要大于 0，合计人数可等于 12',26,'#fff',600,'middle');
 }else if([1,4,5,9,10,12,14,15,16,19,20].includes(n)){
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(25,y,710,82,'#fff')+box(25,y,210,82,i===2?'#ffc897':'#ffe4cd')+txt(130,y+51,label,label.length>7?24:27,ink,650,'middle')+txt(255,y+51,note,note.length>17?23:27,ink,500);
  }
 }else{
  out+=box(62,133,4,190,'#dba47e',2);
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(106,y,628,82,'#fff')+box(36,y+13,56,56,i===2?peach:accent,28)+txt(64,y+51,i+1,26,i===2?ink:'#fff',600,'middle')+txt(132,y+51,label,label.length>6?24:27,accent,650)+txt(335,y+51,note,note.length>14?23:26);
  }
 }
 out+='</g></svg>';
 const rel='assets/guide-'+number+'.svg';fs.writeFileSync(path.join(root,rel),out);
 return '!['+c.fig+']('+rel+')';
}
