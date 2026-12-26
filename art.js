function emblem(i){
 const marks=['M23 36Q40 16 57 36Q40 56 23 36M40 27V45M34 36H46','M27 54V30A13 13 0 0 1 53 30V54M34 54V32Q40 22 46 32V54M20 54H60','M26 19H54L29 53H51L26 19M40 13V60','M17 36Q40 10 63 36Q40 62 17 36M32 36A8 8 0 1 0 48 36A8 8 0 1 0 32 36','M40 14V58M18 36H62M25 21L55 51M55 21L25 51M30 36A10 10 0 1 0 50 36A10 10 0 1 0 30 36','M26 55H54L50 29L55 19H46V25H34V19H25L30 29ZM30 33H50M40 43V55','M40 18V56M30 26H50M20 39Q40 70 60 39L51 42M20 39L29 42','M23 18H57M40 18V55L27 42M40 55L53 42M28 25L52 25','M26 33A14 14 0 1 1 49 44V53H31V44ZM32 34H37M43 34H48M40 46V54','M45 17A20 20 0 1 0 59 45A19 19 0 0 1 45 17M47 26V40M40 33H54','M40 13L46 26L40 48L34 26ZM26 43H54M40 43V59','M22 51L53 20M42 20H53V31M27 18Q61 22 58 55L27 18','M39 16Q16 20 27 40Q36 52 42 38Q46 24 32 30M49 16Q63 39 40 55L28 51','M40 55V23M40 46Q17 45 21 28Q37 27 40 46M40 39Q61 35 57 19Q41 22 40 39','M40 15Q17 44 40 55Q63 44 40 15M32 37H48M40 29V47','M25 48L19 23L32 35L40 17L48 35L61 23L55 48ZM25 54H55','M40 17V54M20 26H60M28 26L18 42H38L28 26M52 26L42 42H62L52 26M31 54H49','M17 18L29 27L40 54L51 27L63 18L55 38L40 54L25 38ZM32 31H48','M21 22L59 50M21 50L59 22M32 27Q45 16 53 31L32 47Q19 36 32 27Z','M40 16L60 50H20ZM20 25H60L40 57Z','M40 14V58M18 36H62M25 21L55 51M55 21L25 51M26 36A14 14 0 1 1 54 36A14 14 0 1 1 26 36','M20 36A20 20 0 1 1 40 56Q23 55 28 35Q38 19 50 33Q55 48 40 45L37 37']
 return '<svg aria-hidden="true" class="emblem" viewBox="0 0 80 90" stroke="#e7c28b" fill="none"><path fill="#17131e" d="M4 2H76V78L40 88L4 78Z"/><circle cx="40" cy="36" r="26"/><path opacity=".55" d="M5 36L40 4L75 36L40 70ZM8 7H72V74L40 83L8 74Z"/><path stroke-width="2.2" stroke-linejoin="round" d="'+marks[i]+'"/><text x="40" y="78" fill="#efcb90" stroke="none" font-size="11" text-anchor="middle">'+String(i+1).padStart(2,'0')+'</text></svg>'
}
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
function paint(index=0){
 let seed=2107+index*193,rand=()=>((seed=seed*16807%2147483647)/2147483647),w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio)
 canvas.width=w*d;canvas.height=h*d;c.scale(d,d)
 function rect(x,y,a,b,fill){c.fillStyle=fill;c.fillRect(x,y,a,b)}
 function path(pts,fill,line,width=1){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}}
 function circle(x,y,r,fill,line){c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=.8;c.stroke()}}
 function glow(x,y,r,a,b){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);circle(x,y,r,g)}
 let sky=c.createLinearGradient(0,0,0,h);['#090c1e','#34233c','#a44952','#362735','#0b0c16'].forEach((v,i)=>sky.addColorStop(i/4,v));rect(0,0,w,h,sky)
 for(let i=0;i<500;i++){let x=rand()*w,y=rand()*h*.55;circle(x,y,rand(), '#fbe5cb99');if(i%31===0){path([x-3,y,x+3,y],null,'#ffe2b488');path([x,y-5,x,y+5],null,'#ffe2b488')}}
 let x=w*.735,y=h*.292,r=Math.min(w*.142,h*.148)
 glow(x,y,r*2.6,'#fc474590','#e03d3a00')
 for(let a of [1.17,1.22,1.58])circle(x,y,a*r,null,'#f9cc9870')
 for(let i=0;i<72;i++){let t=i*Math.PI/36,u=Math.cos(t),v=Math.sin(t);path([x+1.22*r*u,y+1.22*r*v,x+(i%6?1.25:1.34)*r*u,y+(i%6?1.25:1.34)*r*v],null,'#ffdfa69a');if(i%12===0)circle(x+1.58*r*u,y+1.58*r*v,2.3,'#efbf8d')}
 circle(x,y,r,'#ad2339','#ffd2a9');glow(x-r*.16,y-r*.18,r*1.32,'#ffaf78','#db163b00')
 c.save();circle(x,y,r,null);c.clip()
 for(let i=0;i<2600;i++)circle(x+(rand()*2-1)*r,y+(rand()*2-1)*r,rand()**3*r*.14,i%3?'#5e122512':'#ffc49017')
 c.restore()
 function haze(top,shade){for(let i=0;i<78;i++){let a=rand()*w,b=top+rand()*h*.09;c.beginPath();c.ellipse(a,b,rand()*w*.28,rand()*h*.011,-.055,0,Math.PI*2);c.fillStyle=shade;c.fill()}}
 haze(h*.33,'#49273f29')
 function spire(a,b,s,k,clock=false){
 rect(a-s/2,b,s,Math.max(s*3.5,h*.25),k)
 path([a-s*.59,b,a-s*.32,b-s*.3,a,b-s*1.9,a+s*.32,b-s*.3,a+s*.59,b],k)
 path([a,b-s*2.16,a,b],null,k,1.5);path([a-s*.1,b-s*1.95,a+s*.1,b-s*1.95],null,k)
 for(let j of [-.48,.48])path([a+s*(j-.08),b+s*.08,a+s*j,b-s*.83,a+s*(j+.08),b+s*.08],k)
 for(let j=0;j<4;j++){rect(a-s*.57,b+s*j*.65,s*1.14,s*.06,k);for(let f=-1;f<=1;f++)rect(a+f*s*.23-s*.042,b+(j*.65+.2)*s,s*.08,s*.26,rand()<.6?'#fba36692':'#080917')}
 if(clock){let cy=b+s*.45;circle(a,cy,s*.4,'#251825','#c08568');circle(a,cy,s*.31,'#ffc075');glow(a,cy,s,'#ffac593b','#ef963100');path([a-s*.18,cy-s*.12,a,cy,a+s*.06,cy-s*.27],null,k,2)}
 }
 for(let l=0;l<4;l++){
 let k=['#643247','#48263b','#251d30','#10111e'][l],base=h*(.55+l*.078)
 for(let a=-5;a<w;){let s=9+rand()*w*.05,b=base-rand()*h*.105
 rect(a,b,s,h*.3,k);path([a,b,a+s*.18,b-s*.42,a+s*.83,b-s*.42,a+s,b],k)
 rect(a+s*.7,b-s*.67,s*.12,s,k)
 for(let f=3;f<s-2;f+=6)for(let j=4;j<50;j+=9)if(rand()<.35)rect(a+f,b+j,2,4,rand()<.5?'#ffbc73a0':'#ffd69442')
 if(rand()<.18)spire(a,b-h*rand()*.09,s*.41,k);a+=s}
 if(l===1)spire(w*.47,h*.418,Math.min(w,h)*.057,'#261925',true)
 if(l===2){spire(w*.14,h*.51,w*.052,'#171525');spire(w*.89,h*.47,w*.058,'#171525')}
 haze(base+.01*h,'#e2a0980e')
 }
 for(let i=0;i<12;i++){let a=w*(.45+.36*rand()),b=h*(.25+.18*rand()),z=3+rand()*7;path([a-z,b-z*.4,a,b,a+z,b-z*.64,a,b+2],'#1b1222')}
 let fade=c.createLinearGradient(0,h*.56,0,h);fade.addColorStop(0,'#08091100');fade.addColorStop(1,'#060910');rect(0,0,w,h,fade)
 for(let i=0;i<130;i++)circle(rand()*w,h*(.55+.43*rand()),rand()*1.3,'#ffaa5888')
}
new ResizeObserver(()=>paint(typeof game==='undefined'?0:game?.city||0)).observe(canvas)

