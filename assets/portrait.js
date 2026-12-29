// 200 × 100 pixel portraits. The registry is keyed only by the name on the ID.
function paintPortrait(canvas,name){
 const registry=new Map([
 // motif, complexion, hair, cloth, face half-width, eye style, beard
 ['아르키메데스',['screw',1,'snow','cream',21,'wise','wild']],
 ['동굴 벽의 화가',['paint',2,'umber','hide',21,'wide','stubble']],
 ['떠돌이 사냥꾼',['grain',2,'black','moss',23,'straight','short']],
 ['쿠푸',['pharaoh',2,'black','lapis',20,'kohl','false']],
 ['함무라비왕',['stele',2,'umber','cream',22,'straight','rings']],
 ['갠지스강의 사제',['fire',3,'silver','cream',19,'calm','flow']],
 ['무정',['shell',1,'black','jade',21,'down','fork']],
 ['주 무왕',['axe',1,'black','rust',24,'sharp','short']],
 ['페리클레스',['helmet',1,'iron','lapis',21,'straight','crop']],
 ['알렉산드로스',['armor',0,'gold','rust',19,'wide','']],
 ['소크라테스',['sage',1,'silver','hide',24,'wise','wild']],
 ['키루스 2세',['persia',2,'black','violet',22,'kohl','rings']],
 ['티베리우스 그라쿠스',['speak',1,'umber','cream',20,'wide','']],
 ['옥타비아누스',['laurel',0,'gold','cream',19,'straight','']],
 ['콘스탄티누스 대제',['gems',1,'umber','violet',23,'large','']],
 ['시황제',['qin',1,'black','ink',21,'sharp','fork']],
 ['고타마 싯다르타',['tree',3,'black','ochre',20,'calm','']],
 ['장건',['staff',2,'umber','hide',21,'straight','crop']],
 ['한비자',['bamboo',1,'black','jade',18,'sharp','thin']],
 ['한 무제',['han',1,'black','rust',23,'straight','thin']],
 ['아소카왕',['lion',2,'black','jade',22,'wide','mustache']],
 ['사마천',['history',1,'iron','lapis',19,'tired','thin']]
 ])
 const [motif,tone,hue,dye,w,eyes,beard]=registry.get(name)||['visitor',1,'umber','jade',20,'straight','']
 const g=canvas.getContext('2d')
 const ink='#151c2b',gold='#eab356',sun='#ffe49a',brass='#955631',jade='#66dfc0',white='#fff1d1',red='#bd4934'
 const [deep,shade,skin,light]=[
 ['#7c4140','#c77859','#f1b482','#ffdaaa'],['#783e37','#b46648','#e49a69','#ffc78b'],
 ['#613438','#985036','#cc7c4a','#f4ab69'],['#462a32','#753e31','#a55c3e','#da8851']][tone]
 const [root,hair,shine]={
 black:['#111522','#262333','#494153'],umber:['#29202a','#563431','#87503a'],
 silver:['#524454','#a79a92','#eee0c4'],iron:['#322d39','#665357','#aa9181'],
 snow:['#716975','#dbd5c6','#fff6df'],
 gold:['#673b30','#be7136','#ffbf57']}[hue]
 const [fold,cloth,trim]={
 cream:['#948178','#dbceb3','#fff4d6'],lapis:['#1c304f','#29527c','#588cb0'],
 jade:['#153b41','#28665f','#6baa87'],rust:['#572332','#a23a32','#e36a3c'],
 violet:['#392642','#693657','#af5a71'],hide:['#5f372f','#a0613d','#d09558'],
 ink:['#101622','#26273a','#464357'],ochre:['#963e27','#db7427','#ffb641'],
 moss:['#393538','#6d6443','#ac975a']}[dye]
 const is=(...keys)=>keys.includes(motif)
 // Integer scan lines keep the contours crisp at the game's native resolution.
 function r(x,y,a,b,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
 function oval(x,y,a,b,c){
  for(let j=-b;j<=b;j++){let dx=Math.round(a*Math.sqrt(1-j*j/(b*b)));r(x-dx,y+j,2*dx+1,1,c)}
 }
 function line(x,y,X,Y,c,k=1){
  let n=Math.max(1,Math.abs(X-x),Math.abs(Y-y))
  for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,k,k,c)
 }
 function poly(c,...v){
  const ys=v.filter((_,i)=>i%2)
  for(let y=Math.min(...ys);y<Math.max(...ys);y++){
   let xs=[]
   for(let i=0;i<v.length;i+=2){
    let j=(i+2)%v.length,a=v[i+1],b=v[j+1]
    if(y>=Math.min(a,b)&&y<Math.max(a,b))xs.push(Math.round(v[i]+(y-a)*(v[j]-v[i])/(b-a)))
   }
   xs.sort((a,b)=>a-b)
   for(let i=0;i<xs.length;i+=2)r(xs[i],y,xs[i+1]-xs[i],1,c)
  }
 }
 function jewel(x,y,c=jade){
  oval(x,y,5,6,brass);oval(x,y,4,5,sun);oval(x,y,3,4,c);r(x-1,y-2,2,2,white)
 }
 function curl(x,y,a=5){
  oval(x,y,a,a,root);oval(x,y-1,a-1,a-1,hair);r(x-2,y-a+1,4,2,shine);r(x,y,3,2,root)
 }
 function hand(x,y,open=false){
  r(x-6,y,13,27,deep);r(x-4,y,10,26,skin)
  oval(x,y,9,10,deep);oval(x,y-2,8,9,skin)
  for(let j=0;j<4;j++){
   let h=open?[11,16,18,14][j]:3
   r(x-8+j*4,y-5-h,4,h+7,deep);r(x-7+j*4,y-4-h,3,h+4,skin)
   r(x-7+j*4,y-4-h,2,3,light)
  }
  line(x+5,y,x+11,y-9,deep,5);line(x+5,y,x+11,y-8,skin,4)
 }
 function bamboo(x,y,n){
  for(let j=0;j<n;j++){
   let a=x+6*j,b=y+(j%3)*2
   r(a,b,6,45,'#593932');r(a+1,b+1,5,44,'#d7a65d');r(a+1,b+1,1,44,sun)
   for(let i=0;i<4;i++)r(a+2,b+8+i*5,2+i%2,3,'#634630')
  }
  for(let k of [5,30])r(x,y+k,n*6,2,ink)
 }
 // Shared inspection booth and lighting.
 r(0,0,200,100,'#172637')
 for(let x=0;x<200;x+=20){
  r(x,0,18,100,'#304859');r(x+2,0,14,100,'#263e50')
  for(let y=10;y<100;y+=8)r(x+3,y,12,1,'#375362')
 }
 for(let x of [0,174]){
  r(x,0,26,100,ink);r(x+3,7,20,58,'#2a4052')
  for(let i=0;i<7;i++)r(x+6,12+i*7,14,2,i===0?gold:'#64adab')
 }
 for(let x of [33,164]){r(x,0,3,92,'#4b7b82');r(x,5,3,25,jade)}
 r(0,85,200,15,ink)
 if(is('stele')){
  oval(45,29,21,24,ink);r(24,29,43,69,ink);oval(45,29,18,21,'#4d4950');r(27,29,37,68,'#4d4950')
  r(30,28,31,2,'#ae9270');oval(45,19,6,6,gold)
  for(let y=34;y<88;y+=6)for(let x=31;x<60;x+=6){line(x,y,x+3,y+1,'#c5a277');line(x+1,y,x+1+(x+y)%4,y+3,'#b49b81')}
 }
 if(is('tree')){
  poly('#54372f',34,100,45,48,17,19,21,12,49,33,66,0,77,0,56,47,64,100)
  line(44,81,51,39,'#996440',3)
  for(let j=0;j<17;j++){
   let x=12+j*11,y=4+(j*19)%16
   oval(x,y,15,12,'#19433c');oval(x-4,y-4,11,8,'#34705a');line(x-5,y,x-1,y+3,'#81ac61',2)
  }
 }
 if(is('lion')){
  r(144,44,21,55,'#b17950');r(148,44,8,55,'#e3ae6a')
  r(137,40,35,7,brass);r(136,39,37,4,sun)
  for(let x of [144,165,154]){
   oval(x,25,11,15,brass);oval(x,25,9,13,gold)
   oval(x-6,16,4,4,'#d59042');oval(x+6,16,4,4,'#d59042')
   r(x-6,22,4,2,brass);r(x+3,22,4,2,brass);oval(x,30,5,4,sun);r(x-2,27,5,3,brass)
  }
 }
 if(is('staff')){
  r(43,9,5,91,brass);r(44,9,2,91,sun);oval(45,9,4,5,gold)
  poly(red,44,14,26,13,9,20,22,27,13,38,30,33,44,35);line(26,16,40,17,gold,2)
  for(let j=0;j<3;j++){oval(45,39+j*9,5,4,white);r(40,40+j*9,11,2,gold)}
 }
 // Torso and layered fabrics.
 const broad=is('axe','armor','han','gems')?8:0
 poly(ink,37-broad,100,44-broad,84,63,74,88,66,112,66,137,74,156+broad,84,163+broad,100)
 poly(fold,40-broad,100,47-broad,85,85,69,116,69,154+broad,85,160+broad,100)
 poly(cloth,54,100,60,81,88,68,125,73,149+broad,84,157+broad,100)
 poly(trim,117,70,153+broad,84,159+broad,99,145,87,123,82)
 poly(deep,86,51,114,51,116,71,101,91,84,71)
 poly(shade,93,59,112,55,114,72,101,85,94,75)
 if(is('qin','han','shell','history','bamboo','staff','axe')){
  let edge=is('qin')?red:is('han')?ink:fold
  line(75,72,107,96,edge,8);line(121,70,84,99,edge,9)
  line(74,72,100,91,gold,2);line(123,71,87,99,gold,2)
  if(is('han','qin'))for(let x of [59,137])for(let y of [83,93]){r(x,y,7,6,brass);r(x+2,y+1,4,3,gold)}
 }else if(is('paint','grain','tree','sage','fire','screw')){
  poly(skin,67,77,86,68,101,86,86,97,59,85);line(119,71,76,99,trim,8);line(126,76,92,99,fold,3)
  if(is('paint','grain'))for(let j=0;j<9;j++)line(111-j*5,73+j*3,118-j*5,79+j*3,j%2?fold:trim,3)
 }else{
  for(let j=0;j<3;j++){line(70-j*7,74+j*3,96-j*6,99,trim,4);line(123+j*7,73+j*3,94+j*7,99,fold,4)}
  if(is('laurel','gems'))line(68,76,89,99,'#873849',6)
  if(is('armor','axe','helmet'))for(let x of [50,129])for(let j=0;j<3;j++){
   r(x-j*2,81+j*7,23,6,'#5c4440');r(x-j*2,81+j*7,23,3,gold)
  }
  if(!is('speak','visitor'))jewel(130,82,is('gems')?red:jade)
 }
 if(is('pharaoh','lion','persia')){
  for(let j=0;j<3;j++)for(let x=-24;x<=24;x+=3)r(100+x,81+j*5-Math.round(x*x/54),3,4,j===1?jade:gold)
 }
 if(is('paint','persia','tree','armor','grain'))oval(100,41,w+7,33,root)
 if(is('pharaoh')){
  poly(ink,65,83,70,22,81,6,119,6,130,22,135,83,115,78,100,42,85,78)
  for(let j=0;j<12;j++){let a=27+Math.floor(j/2);r(100-a,20+j*5,2*a,5,cloth);r(100-a,20+j*5,2*a,2,gold)}
 }
 // Jaw, cheek planes and ears.
 for(let side of [-1,1]){
  let x=100+side*w
  oval(x,47,5,8,deep);oval(x,46,4,6,skin);r(x-1,45,3,5,shade)
  if(is('lion','pharaoh','tree','persia'))oval(x,55,2,4,gold)
 }
 let jaw=is('axe','gems','grain')?16:is('bamboo','laurel','armor')?8:12
 for(let j=0;j<3;j++){
  const a=w-j,b=jaw-j
  poly([ink,shade,skin][j],100-a+(j===2?5:0),24,100+a,23,100+a,49,100+b,65-j,107,70-j,93+j*2,70-j,100-b+j,65-j,100-a+j*2,49)
 }
 oval(102,27,w-4,14,skin)
 poly(light,108,28,97+w,28,98+w,41,113,37,110,36)
 line(97+w,47,111,54,light,2)
 for(let side of [-1,1]){
  let x=100+side*(w-10),y=eyes==='down'?46:43
  let lift=eyes==='sharp'?4:eyes==='wise'?-3:eyes==='tired'?-2:1
  line(x-side*5,y-5,x+side*6,y-5-lift,deep,3)
  line(x-side*5,y-6,x+side*6,y-6-lift,root,2)
  if(eyes==='calm'){line(x-4,y,x+4,y,deep,2);r(x-2,y+2,5,1,shade);continue}
  let h=eyes==='large'?6:eyes==='sharp'||eyes==='tired'?2:4
  r(x-5,y-1,11,h+1,deep);r(x-4,y,9,h,white);r(x-2,y,5,h,ink);r(x+1,y,1,1,white)
  if(eyes==='kohl'||eyes==='sharp')line(x,y-1,x+side*8,y-3,ink,2)
  r(x-3,y+h+1,7,1,shade)
  if(eyes==='tired'||eyes==='wise'){r(x-4,y+h+2,8,1,deep);line(x+side*5,y+2,x+side*8,y+5,shade)}
 }
 if(is('history','sage','stele','fire','screw')){r(92,30,16,1,shade);r(95,33,10,1,shade)}
 line(99,44,97,53,shade,2);r(98,53,6,2,deep);r(101,46,2,6,light)
 if(is('sage')){oval(100,52,6,4,light);r(96,53,3,2,deep);r(102,53,3,2,deep)}
 r(94,59,13,2,deep);r(97,62,7,1,light)
 if(is('speak')){r(95,58,11,5,deep);r(96,58,9,2,white)}
 // Hairline and headdress silhouettes.
 if(is('screw')){
  // A high forehead framed by unruly white locks.
  for(let j=-3;j<=3;j++)curl(100+j*6,12+j*j,6)
  for(let side of [-1,1]){
   for(let j=0;j<4;j++)curl(100+side*(20+j%2*2),23+j*6,5)
   curl(100+side*14,20,5)
   line(100+side*5,37,100+side*15,34,shine,2)
  }
 }else if(is('sage','fire')){
  oval(100,26,w,16,shade);oval(103,26,w-4,15,skin);oval(109,19,6,3,light)
  if(is('fire')){oval(100,9,10,8,root);r(90,11,20,3,gold);r(98,30,5,5,red)}
  for(let x of [100-w,100+w])for(let j=0;j<3;j++)curl(x,30+j*5,4)
 }else{
  oval(100,23,w+2,15,root);oval(101,21,w,13,hair)
  for(let s of [-1,1])r(98+s*(w-1),23,5,17,root)
  if(is('armor','paint','grain','tree')){
   if(is('tree'))oval(100,9,10,9,root)
   for(let j=-3;j<=3;j++)curl(100+6*j,13+j*j,6)
   for(let j=-3;j<=3;j++)curl(100+6*j,23+Math.round(j*j*.6)+(j%2)*2,5)
   for(let s of [-1,1])for(let j=0;j<(is('paint')?7:3);j++)curl(100+s*(w+2),29+j*6,5)
   if(is('paint')){line(82,27,116,19,'#863c2c',4);line(85,27,111,21,trim)}
   if(is('grain')){line(78,23,121,25,fold,4);line(78,24,121,26,trim,2)}
   if(is('tree'))oval(100,34,1,2,sun)
  }else{
   for(let j=-3;j<=3;j++){
    let x=100+j*5,y=29+Math.abs(j)+((j+3)*7)%4
    poly(hair,x-6,20,x+4,20,x+3,y)
    line(x-5,17+Math.abs(j),x,22+Math.abs(j),shine,2)
   }
  }
 }
 if(is('pharaoh')){
  poly(cloth,71,25,78,10,89,5,111,5,122,10,129,25)
  for(let j=0;j<4;j++)r(85-j*3,7+j*4,30+j*6,2,gold)
  r(74,22,52,6,gold);r(77,23,46,2,sun);r(98,9,5,16,brass);oval(100,10,4,5,sun);r(99,10,3,5,red)
 }
 if(is('stele')){
  oval(100,18,24,15,root);oval(101,17,22,13,'#784737')
  r(74,17,52,10,root);r(75,18,50,6,'#ae7047');r(78,19,44,2,gold)
 }
 if(is('shell','axe','bamboo','history','staff')){
  if(is('history')){
   poly(ink,76,29,81,12,79,3,117,3,121,29)
   r(84,6,30,5,'#434054');r(77,21,46,5,'#59483f');r(99,21,4,5,gold)
  }else if(is('staff')){
   poly(fold,72,31,80,10,116,8,127,27,136,62,125,53,120,28)
   line(78,22,115,11,trim,5);line(75,26,121,20,cloth,5);line(83,29,122,22,gold)
  }else{
   r(88,4,24,15,root);r(91,6,18,7,hair);r(82,10,36,2,gold)
   if(is('bamboo')){r(80,22,40,5,fold);r(80,24,40,1,jade)}
   else{
    let metal=is('axe')?'#50877b':brass
    poly(metal,75,32,74,14,88,21,100,10,112,21,126,14,125,32,100,26)
    line(75,29,99,24,gold,2);line(99,24,124,29,gold,2);jewel(100,22)
   }
  }
 }
 if(is('qin','han')){
  r(83,7,34,18,ink);r(85,18,30,5,is('han')?red:brass)
  r(64,3,72,8,ink);r(65,5,70,2,is('han')?gold:'#79968e')
  for(let x=67;x<135;x+=6){
   let n=Math.abs(x-100)>21?8:is('han')?4:3
   r(x,11,1,n*4,brass)
   for(let j=0;j<n;j++)r(x-1,11+j*4,3,3,j%2?sun:is('han')?red:jade)
  }
 }
 if(is('helmet')){
  poly('#9e4430',75,20,64,11,81,2,111,1,128,8,117,12)
  oval(100,23,26,17,brass);oval(103,22,22,14,'#ce8b43')
  r(74,23,52,8,brass);r(74,26,52,3,sun)
  for(let x of [85,105]){r(x,17,11,5,ink);r(x,16,11,1,gold)}
  r(98,9,5,23,gold);r(100,9,2,22,sun)
 }
 if(is('laurel')){
  for(let s of [-1,1])for(let j=0;j<6;j++){
   let x=100+s*(22-j*3),y=30-j*4
   line(x,y,x-s*4,y-4,'#495e36',4)
   line(x,y,x+s*3,y-7,'#97ac50',3);r(x,y-3,2,3,sun)
  }
 }
 if(is('persia','gems')){
  if(is('persia')){
   r(74,5,52,20,brass);r(76,6,48,18,cloth)
   for(let x=75;x<=120;x+=9){r(x,2,6,13,gold);r(x+1,4,2,8,sun)}
  }
  r(76,18,48,8,gold);r(77,19,46,2,sun)
  for(let x=79;x<125;x+=7)r(x,21,4,4,red)
  jewel(100,21,is('persia')?jade:'#277aa3')
 }
 if(is('lion')){
  oval(100,17,28,16,fold);oval(100,16,26,14,trim)
  for(let j=0;j<3;j++){
   line(77+j*4,12-j*4,104+j*5,24-j*4,cloth,5);line(76+j*4,12-j*4,104+j*5,24-j*4,sun)
  }
  line(95,25,121,10,fold,6);line(95,25,121,10,gold,2);jewel(105,22,red)
 }
 // Facial hair
 if(beard==='false'){
  poly(ink,93,65,107,65,105,86,95,86)
  for(let j=0;j<5;j++)r(95,67+j*4,10,2,gold)
 }else if(beard==='stubble'){
  for(let j=-6;j<7;j++)r(100+2*j,65-Math.floor(j*j/5),1,2,deep)
 }else if(beard){
  if(['rings','flow','wild','short','crop'].includes(beard)){
   const end={rings:90,flow:87,wild:85,short:70,crop:75}[beard]
   poly(root,100-w,46,89,58,100,65,111,58,100+w,46,117,65,109,end,91,end,83,65)
   for(let j=-3;j<=3;j++){
    let x=100+j*5,y=65-Math.abs(j)*3
    if(beard==='rings'||beard==='wild'){
     for(let t=y;t<end-Math.abs(j)*3;t+=6)curl(x,t,beard==='wild'?6:4)
    }else line(x,y,100+j*3,end-Math.abs(j)*2,j%2?hair:shine,3)
   }
  }
  if(beard==='thin'||beard==='fork'){
   for(let s of [-1,1])poly(root,91,65,109,65,100+s*(beard==='fork'?10:3),is('bamboo')?76:85)
   r(96,64,8,6,hair)
  }
  for(let s of [-1,1]){
   line(99,56,99+s*10,58,root,3);line(99+s*10,58,99+s*14,beard==='mustache'?54:63,hair,3)
  }
 }
 // The sitter's attributes, kept to the edges of the face.
 if(is('screw')){
  // Blue woven border on the mantle, then a cutaway wooden pump.
  for(let j of [0,6])line(132+j,76+j,103+j,99,'#356384',3)
  line(62,27,69,16,ink,5);line(69,16,59,9,ink,5)
  line(60,10,55,17,ink,5);line(63,28,70,17,gold,3)
  line(70,17,60,10,brass,3);line(60,10,56,16,sun,3)
  poly(ink,14,77,55,20,74,34,33,91)
  poly('#503337',17,77,55,23,71,34,33,88)
  line(25,81,63,28,brass,5);line(26,81,64,28,gold,2)
  for(let j=0;j<5;j++){
   let x=20+j*7,y=74-j*10
   poly(brass,x,y,x+19,y-1,x+16,y+5,x-2,y+6)
   line(x,y,x+17,y-1,gold,3);line(x+2,y,x+15,y-1,sun)
  }
  line(16,76,55,22,'#be7c44',3);line(32,88,71,34,'#bc7540',3)
  for(let [x,y] of [[16,76],[54,23]]){
   line(x,y,x+17,y+12,brass,4);line(x,y,x+17,y+12,sun,2)
  }
  hand(47,77)
 }
 if(is('speak','paint')){
  hand(47,64,true)
  if(is('paint')){
   for(let j=0;j<4;j++)r(40+j*4,[49,44,42,46][j],3,8,'#bd3d24')
   oval(46,62,6,5,'#ae351f');r(50,66,2,9,red)
  }
 }
 if(is('grain')){
  hand(47,75);poly(ink,36,66,34,52,43,25,48,20,57,45,60,65)
  poly('#798587',38,62,38,49,47,25,56,54,54,63);poly('#bbc2b0',39,52,47,27,46,49)
  line(48,40,53,54,'#475567',3)
  for(let j=-1;j<=1;j++){
   let x=155+j*11,y=29+Math.abs(j)*7
   line(155,80,x,y,gold,2)
   for(let k=0;k<6;k++)line(x,y+k*4,x+(k%2?4:-4),y+k*4-5,sun,3)
  }
  hand(155,82)
 }
 if(is('axe')){
  r(41,16,6,84,brass);r(42,17,2,83,gold)
  poly('#356660',29,24,53,25,64,18,62,50,52,42,29,42)
  line(63,19,61,49,jade,2);r(38,25,11,16,gold);r(41,27,5,11,brass);hand(44,77)
 }
 if(is('fire')){
  for(let x of [41,53,62]){
   let y=x===53?38:53
   poly('#e45927',x-11,84,x-10,68,x-4,y,x+3,65,x+8,y+5,x+10,84)
   poly(sun,x-6,84,x,61,x+6,84)
  }
  r(24,82,55,5,gold);r(28,87,47,13,brass)
 }
 if(is('shell')){
  for(let x of [32,63]){r(x,65,10,16,'#699886');r(x+3,68,4,10,ink)}
  r(25,77,55,23,'#37615c');r(23,77,59,4,'#9ab792')
  for(let x of [33,48,63]){r(x,85,10,10,'#80a582');r(x+2,87,6,6,'#315854')}
  hand(150,84);oval(147,65,15,21,brass);oval(147,65,13,19,'#efd498')
  line(145,47,149,83,brass);line(146,62,138,58,brass);line(147,68,155,60,brass);line(147,70,141,77,brass)
 }
 if(is('staff')){hand(45,78);for(let j=0;j<14;j++)r(58+j*3,85+j*7%14,2,2,'#c79561')}
 if(is('bamboo')){bamboo(31,53,7);hand(42,91)}
 if(is('history')){bamboo(25,72,7);bamboo(48,84,7);bamboo(132,80,8)}
 for(let y=0;y<100;y+=3)r(0,y,200,1,'#14263a16')
 r(0,98,200,2,ink)
}
