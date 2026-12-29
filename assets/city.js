// The checkpoint at dusk. Draw the static layers once at a low resolution.
function skyline(canvas){
 const g=canvas.getContext('2d'),W=640,H=360
 let seed=9,R=()=> (seed=seed*16807%2147483647)/2147483647
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
 const line=(x,y,X,Y,c,w=1)=>{let n=Math.max(Math.abs(X-x),Math.abs(Y-y));for(let i=0;i<=n;i++)rect(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c)}
 const circle=(x,y,r,c)=>{for(let j=-r;j<=r;j++){let a=Math.round(Math.sqrt(r*r-j*j));rect(x-a,y+j,2*a+1,1,c)}}
 const sky=g.createLinearGradient(0,0,0,265)
 ;['#192640','#52446a','#b75f75','#ff9866','#ffdb8b'].forEach((c,i)=>sky.addColorStop(i/4,c))
 rect(0,0,W,H,sky)
 for(let i=0;i<160;i++)rect(R()*W,R()*125,1,1,'#ffeac587')
 for(let i=0;i<65;i++){
 let x=R()*W,y=R()*185+20,w=R()*76
 for(let j=0;j<7;j++)rect(x+R()*w,y+R()*9,R()*w,1+R()*2,j===6?'#ffac8059':'#412e5526')
 }
 const black='#101727',steel='#293049',cream='#ffdf94',cyan='#76f6e8'
 for(let k=0;k<3;k++){
 for(let x=-2;x<640;){
 let w=6+R()*15,h=R()*65+10+k*4,y=220+k*23-h,c=['#a55667','#643f59','#302e47'][k]
 rect(x,y,w,260-y+k*15,c);rect(x+2,y-5,w*.52,6,c);rect(x+4,y-18,1,20,c)
 if(R()<.4)rect(x+4,y-18,1,1,cream)
 for(let j=y+4;j<260;j+=5)for(let a=x+2;a<x+w-2;a+=4)if(R()<.36)rect(a,j,2,1,R()<.8?'#ffae73':'#9abdc6')
 x+=w+R()*3
 }}
 function tower(x,y,w){
 rect(x,y,w,300-y,black);rect(x+3,y+3,w-6,265-y,steel)
 rect(x+w-4,y,3,202,'#99556a');rect(x+5,y-10,w-11,11,black)
 rect(x+9,y-48,2,43,black);rect(x+9,y-49,2,2,'#ff784d')
 for(let a=y+9;a<250;a+=9){rect(x,a,w,4,black);rect(x+6,a+1,w*.4,1,R()<.3?cyan:'#b97966')}
 }
 tower(305,126,29);tower(347,166,21);tower(556,134,27);tower(595,87,50)
 for(let j=0;j<4;j++)for(let x=0;x<640;x++){
 let t=(x-315)/302
 rect(x,92+12*j+Math.sin(t*Math.PI)*54-24*t,1,1,black)
 }
 const X=460,Y=162
 function radial(a,r){return [X+Math.sin(a)*r,Y-Math.cos(a)*r]}
 function arc(r,c,w=1,start=0,end=2*Math.PI){for(let a=start;a<end;a+=.005)rect(...radial(a,r),w,w,c)}
 circle(X,Y,98,black);circle(X,Y,95,'#935569');circle(X,Y,93,steel)
 arc(90,black,3);arc(82,'#101927',4);arc(81,cyan);arc(78,'#448d98',2)
 for(let i=0;i<60;i++){
 let a=i*Math.PI/30
 line(...radial(a,84),...radial(a,88),i%5?'#846077':cream,i%5?1:2)
 if(!(i%5)){line(...radial(a,91),...radial(a,100),black,4);arc(94,'#fda36c',2,a+.06,a+.34)}
 }
 circle(X,Y,76,black);circle(X,Y,72,'#43b8c6')
 const glow=g.createRadialGradient(X,194,1,X,Y,73)
 ;['#fffde2','#afffe9','#56d6d7','#28649a','#182444'].forEach((c,i)=>glow.addColorStop(i/4,c))
 circle(X,Y,70,glow);arc(69,'#c0ffff',2)
 for(let i=0;i<240;i++){let a=R()*6.28,r=R()*65;rect(...radial(a,r),R()*6,1,'#caffff77')}
 for(let i=0;i<14;i++)arc(33+R()*34,'#9ef6ec77',1,i,i+R()*2)
 for(let j=0;j<12;j++){let a=j*Math.PI/6;line(...radial(a,59),...radial(a,65),'#ebfff4',2)}
 line(X,Y,X-18,Y-24,cream,2);line(X,Y,X+31,Y-34,cream,2);circle(X,Y,4,cream)
 for(let x of [375,525]){
 rect(x-5,193,28,98,black);rect(x,187,17,83,steel);rect(x+3,192,2,45,cyan)
 for(let j=0;j<5;j++)rect(x+9,194+j*5,5,2,'#bd755e')
 }
 rect(0,246,W,120,black)
 for(let j=0;j<17;j++){
 let w=49+j*6,y=220+j*6
 rect(X-w,y,w*2,6,'#202439');rect(X-w,y,w*2,1,j<7?'#81cdd5':'#55506a')
 rect(X-w,y,6,2,cream);rect(X+w-6,y,6,2,cream)
 }
 for(let x of [294,568]){
 rect(x,173,4,100,black);rect(x-2,171,30,6,black);rect(x+6,177,20,3,cream)
 rect(x+8,184,20,28,black);g.fillStyle=cream;g.font='bold 13px monospace';g.fillText('07',x+10,202)
 }
 for(let x=0;x<640;x+=12)if(x<378||x>536){rect(x,234,2,35,black);rect(x,235,13,2,black);rect(x,243,13,2,black);rect(x,262,7,1,'#ee875f')}
 // Inspector in a long coat
 circle(X,227,6,black);rect(452,223,16,2,black);rect(451,234,18,23,black)
 for(let j=0;j<17;j++)rect(450-j*.28,246+j,20+j*.55,1,black)
 for(let x of [452,463])rect(x,260,5,13,black)
 rect(453,235,1,14,'#8ec9c5');rect(455,231,10,3,'#e67c4d');rect(469,251,10,12,black)
 for(let x of [0,617]){rect(x,0,23,H,black);for(let j=0;j<20;j++)rect(x+3,j*20,12,4,steel)}
 rect(0,314,640,50,black)
}
