/* Drawn example designs: every picture is built from little gems, like the real thing */
const GEM={y:['#FFD84D','#FFE98F','#F2B705'],p:['#FF7EB6','#FFB3D3','#E0348A'],v:['#8E59D9','#B892EE','#6B34BE'],b:['#2E78EF','#7FB0FA','#1C57BD'],s:['#AEE6FF','#D8F4FF','#6CC3EE'],w:['#FFFFFF','#F3EAFF','#D9C8F2'],k:['#D61F78','#FF5FA5','#A3125A'],g:['#7BD389','#B4EBBC','#46A857'],n:['#3A1C78','#4D2A96','#2C1460']};
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
const F5={A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',H:'10001100011000111111100011000110001',K:'10001100101010011000101001001010001',M:'10001110111010110101100011000110001',N:'10001110011010110011100011000110001',O:'01110100011000110001100011000101110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',Y:'10001100010101000100001000010000100'};
function word(t,cx,cy){const w=t.length*6-1,x0=Math.round(cx-w/2),y0=Math.round(cy-3.5);return(x,y)=>{const i=x-x0,j=y-y0;if(i<0||j<0||i>=w||j>6||i%6==5)return false;return F5[t[i/6|0]][j*5+i%6]=='1'}}
const heart=(cx,cy,r)=>(x,y)=>{const a=(x-cx)/r,b=(cy-y)/r+.18;return(a*a+b*b-.62)**3-a*a*b*b*b*1.5<0};
const ring=(cx,cy,r,q)=>(x,y)=>{const d=Math.hypot(x-cx,y-cy);return d<=r&&d>q};
const star=(cx,cy,r)=>(x,y)=>{const a=Math.atan2(x-cx,cy-y),d=Math.hypot(x-cx,y-cy),k=Math.abs(((a/(2*Math.PI)*5+10.5)%1)-.5)*2;return d<=r*(1-.55*k)};
const flower=(cx,cy,r)=>(x,y)=>{const a=Math.atan2(y-cy,x-cx),d=Math.hypot(x-cx,y-cy);return d<=r*(.68+.34*Math.cos(5*a+1.57))};
const pick=(r,s)=>s[r()*s.length|0];
/* f(x,y,r) gives a gem colour letter, or nothing for bare cover */
function gems(W,H,ox,oy,pitch,seed,f){const r=rng(seed);let o='';for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=f(x,y,r);if(!c)continue;const[a,l,d]=GEM[c],X=(ox+x*pitch+(r()-.5)*.5).toFixed(1),Y=(oy+y*pitch+(r()-.5)*.5).toFixed(1),R=pitch*.47;
o+=`<circle cx="${X}" cy="${Y}" r="${R.toFixed(2)}" fill="${d}"/><circle cx="${X}" cy="${Y}" r="${(R*.8).toFixed(2)}" fill="${a}"/><circle cx="${(X-R*.25).toFixed(2)}" cy="${(Y-R*.3).toFixed(2)}" r="${(R*.36).toFixed(2)}" fill="${l}"/>`}return o}
const img=(body,vb='0 0 200 190')=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="400" height="380">${body}</svg>`);
const COL={v:'#8E59D9',b:'#2E78EF',n:'#3A1C78',p:'#FF9CC7',w:'#fff'};
/* closed book, front on, with its spine and page edges */
function book(base,f,seed){return img(`<ellipse cx="102" cy="180" rx="66" ry="6" fill="#2E1550" opacity=".12"/><path d="M42 12h118a5 5 0 0 1 5 5v156a5 5 0 0 1-5 5H42z" fill="#fff" stroke="#CDB8EA"/><path d="M160 16v158M162.500 16v158" stroke="#E3D3F5"/><rect x="36" y="9" width="121" height="166" rx="5" fill="${COL[base]}"/><rect x="36" y="9" width="9" height="166" rx="4" fill="#000" opacity=".16"/>${gems(21,31,50.500,14.500,5,seed,f)}`)}
function mark(base,f,seed){const t={v:'#FF7EB6',p:'#8E59D9',b:'#FFC21F'}[base];return img(`<g transform="rotate(7 100 95)"><path d="M100 30C96 8 112 2 124 12s18 22 26 26" fill="none" stroke="${t}" stroke-width="3"/><path d="M144 36h13l4 44h-21z" fill="${t}"/><path d="M147 48l-2 31M151 48v31M155 48l2 31" stroke="#fff" opacity=".5"/><rect x="142.500" y="34" width="16" height="9" rx="4" fill="#FFD84D"/><rect x="72" y="22" width="56" height="160" rx="8" fill="${COL[base]}"/><circle cx="100" cy="31" r="4.500" fill="#fff"/>${gems(11,29,75,39,5,seed,f)}</g>`)}
function card(edge,f,seed,W=29,H=40,q=4){return img(`<ellipse cx="100" cy="180" rx="66" ry="5" fill="#2E1550" opacity=".12"/><path d="M150 14l17 9v148l-17 5z" fill="#E3D3F5"/><rect x="33" y="10" width="121" height="166" rx="4" fill="#fff" stroke="${edge}" stroke-width="2.500"/>${gems(W,H,37.500,14.500,q,seed,f)}`)}
const edge=(W,H,x,y)=>x==0||y==0||x==W-1||y==H-1;
const cake=(x,y)=>{if(y>=24&&y<=31&&x>=5&&x<=23)return y==24||y==25&&x%4<2?'w':y==28?'y':'p';if(y>=17&&y<=23&&x>=8&&x<=20)return y==17||y==18&&x%4<2?'w':'v';if([10,14,18].includes(x)&&y>=12&&y<=16)return x==14?'s':'b';if([10,14,18].includes(x)&&(y==10||y==11))return'y'};
const ART={
'Gem Heart':()=>book('v',(x,y,r)=>heart(10,15.500,8)(x,y)?pick(r,'kkkp'):pick(r,'vvvpyws'),11),
'Rainbow Sparkle':()=>book('v',(x,y,r)=>{const d=Math.hypot(x-10,y-24),i=Math.floor((d-3.600)/2);return y>24?pick(r,'wwws'):d>3.600&&i<5?'vbsyp'[i]=='v'?'b':'vbsyk'[i]:d<=3.600?pick(r,'vvw'):pick(r,'vvvvwp')},23),
'Starry Night':()=>book('n',(x,y,r)=>star(7,9,6.500)(x,y)||star(15,20,4.500)(x,y)||star(5,25,3.500)(x,y)?'y':pick(r,'nnnnnbvbvw'),37),
'Flower Garden':()=>book('p',(x,y,r)=>{for(const[a,b,s,c]of[[5.500,6,6,'v'],[15,13,6.500,'w'],[5,20,6,'b'],[15,26,5.500,'v']]){if(Math.hypot(x-a,y-b)<1.700)return'y';if(flower(a,b,s)(x,y))return c}return pick(r,'ppppg')},41),
'Ocean Blue':()=>book('b',(x,y,r)=>{const w=y+1.600*Math.sin(x/2.300);return w<8?pick(r,'sssw'):w<9.500||(w>16&&w<17.500)||(w>24&&w<25.500)?'w':w<17?pick(r,'sbs'):pick(r,'bbbbs')},53),
'Name in Gems':()=>book('v',(x,y,r)=>edge(21,31,x,y)?'y':word('MAE',10.500,15)(x,y)?pick(r,'pppw'):heart(10,5.500,3)(x,y)||heart(10,25,3)(x,y)?'k':'',61),
'Heart Bookmark':()=>mark('v',(x,y,r)=>heart(5,5,4)(x,y)||heart(5,14,4)(x,y)||heart(5,23,4)(x,y)?pick(r,'pk'):pick(r,'vvwy'),71),
'Daisy Bookmark':()=>mark('b',(x,y,r)=>{for(const b of[4.500,14,23.500]){if(Math.hypot(x-5,y-b)<1.500)return'y';if(flower(5,b,5.200)(x,y))return'w'}return pick(r,'bbbs')},83),
'Initial Bookmark':()=>mark('p',(x,y,r)=>edge(11,29,x,y)?'v':word('M',5.500,14)(x,y)?pick(r,'vb'):star(5,5,3.600)(x,y)||star(5,23,3.600)(x,y)?'y':'',97),
'Happy Birthday Card':()=>card('#FF7EB6',(x,y,r)=>edge(29,40,x,y)?pick(r,'pyvs'):cake(x,y-1),101),
'Thank You Card':()=>card('#8E59D9',(x,y,r)=>edge(37,51,x,y)?'v':word('THANK',18.500,15)(x,y)?'p':word('YOU',18.500,26)(x,y)?'v':heart(18,38,5)(x,y)?'k':'',103,37,51,3.110),
'Any Occasion Card':()=>card('#2E78EF',(x,y,r)=>{if(edge(29,40,x,y))return pick(r,'bs');for(const[a,b,s,c]of[[14,13,7.500,'p'],[7,24,5.500,'v'],[21,24,5.500,'b']]){if(Math.hypot(x-a,y-b)<1.900)return'y';if(flower(a,b,s)(x,y))return c}return y>18&&y<36&&(x==14||y>29&&Math.abs(x-14)==Math.round((36-y)*.7))?'g':''},107)
};
