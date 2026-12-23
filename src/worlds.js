import { model } from './model.js'
import { props } from './props.js'

const oak='#cb8246', walnut='#713b27', brass='#eda949', iron='#302532', teal='#174848', white='#fff1d8'
const half=Math.PI/2

function cafe(m,p) {
  const {box,soft,cyl,pot,ball,lit,rod,bulb,art,group,ao,text,rnd}=m
  p.plinth(10,8)
  // Timber-framed shop window and a long cushioned bench.
  box(-4.85,.72,0,.25,1.44,7.94,teal)
  box(-4.84,1.44,0,.42,.13,8,oak)
  for(let i=0;i<=8;i++){
    box(-4.846,2.26,-3.84+.96*i,i%4?.105:.29,4.52,i%4?.095:.26,i%4?iron:walnut)
  }
  for(const y of [1.59,3.61,4.42])box(-4.85,y,0,.18,.114,7.92,iron)
  box(-4.84,4.6,0,.32,.21,8.045,walnut)
  box(-4.19,.36,-.37,1.04,.72,5.3,walnut)
  soft(-4.18,.78,-.37,1.1,.22,5.4,'#b85536')
  for(let i=0;i<4;i++)soft(-4.52,1.1,-2.36+i*1.32,.27,.83,1.29,'#bf6940',0,0,.13)
  for(let i=0;i<2;i++){
    const z=i*2.5-1.53
    cyl(-3.28,.53,z,.09,1.06,iron);cyl(-3.28,.06,z,.64,.12,iron)
    cyl(-3.28,1.11,z,1.21,.11,oak)
    p.plant(-3.46,1.17,z,.32,white);p.mug(-3.06,1.17,z+.18)
  }
  // Deep green tile, walnut battens, a lit house sign and stocked shelves.
  box(0,2.25,-3.85,9.75,4.5,.27,walnut)
  for(let i=0;i<49;i++)box(-4.72+i*.196,2.28,-3.69,.173,4.4,.09,i%3?'#975234':'#a45e3a')
  box(0,4.58,-3.82,10,.24,.39,walnut)
  box(4.83,2.26,-3.81,.3,4.52,.38,walnut)
  box(.24,2.19,-3.594,4.39,4.39,.16,teal)
  for(let i=0;i<13;i++)box(-1.92+i*.36,1.28,-3.491,.018,2.56,.021,'#34645a')
  for(let i=0;i<8;i++)box(.24,.12+i*.32,-3.49,4.33,.012,.022,'#34645a')
  art(.24,3.42,-3.484,3.96,1.86,(c,w,h)=>{
    c.translate(w/2,h/2)
    c.shadowColor='#ff9b28';c.shadowBlur=24
    c.strokeStyle=c.fillStyle='#ffe396';c.lineWidth=8;c.lineCap='round'
    c.beginPath();c.arc(0,-90,59,0,Math.PI);c.closePath();c.stroke()
    c.beginPath();c.arc(61,-72,20,-half,half);c.stroke()
    for(const k of [-1,0,1]){
      c.beginPath();c.moveTo(26*k,-112);c.bezierCurveTo(26*k+14,-124,26*k-14,-134,26*k,-148);c.stroke()
    }
    c.textAlign='center';c.font='900 87px sans-serif';c.fillText('EXTRA PLAYER',0,65,693)
    c.font='bold 46px sans-serif';c.fillText('C O F F E E',0,138)
    for(const k of [-1,1])c.fillRect(224*k-60,117,120,5)
  })
  for(const x of [-3.25,3.55]){
    for(const y of [2.22,3.25]){
      box(x,y,-3.42,2.12,.106,.5,oak)
      lit(x,y-.062,-3.25,1.94,.026,.071,'#ffd17b')
      for(let j=0;j<4;j++){
        const a=x-.72+j*.38
        if(j===0&&y>3)p.plant(a,y+.06,-3.39,.46)
        else if(y>3){
          soft(a,y+.35,-3.38,.32,.56,.27,[white,teal,'#e09244','#bd5530'][j])
          box(a,y+.36,-3.24,.17,.15,.02,white)
        }else {
          cyl(a,y+.25,-3.38,.258,.37,j%2?white:'#7e4833')
          cyl(a,y+.457,-3.38,.272,.067,brass)
        }
      }
      p.plant(x+.78,y+.06,-3.35,.41,white)
    }
  }
  box(.4,.61,-2.96,8.23,1.22,1.13,teal)
  box(.4,1.28,-2.96,8.4,.126,1.2,oak)
  // Espresso bar, twin grinders, a pastry case and register.
  soft(-.05,1.696,-2.91,1.8,.704,.785,'#b9afa0')
  box(-.05,1.687,-2.52,1.64,.508,.046,iron)
  for(let i=0;i<3;i++){
    const x=-.55+i*.5
    cyl(x,1.817,-2.43,.185,.145,'#aba393')
    rod([x,1.783,-2.38],[x+.1,1.79,-2.16],.078,iron)
    p.mug(x,1.38,-2.37)
    p.mug(x,2.05,-2.84)
    bulb(x,1.946,-2.486,.047)
  }
  for(const x of [1.32,1.88]){
    soft(x,1.6,-2.82,.43,.54,.5,iron)
    pot(x,2.03,-2.84,.46,.366,'#653623');cyl(x,2.24,-2.84,.49,.062,iron)
  }
  p.plant(-2.42,1.35,-2.87,.61,white)
  box(.96,.589,-1.86,6.67,1.178,.87,walnut)
  for(let i=0;i<34;i++)box(-2.24+.193*i,.61,-1.414,.143,1.15,.09,oak)
  soft(.96,1.24,-1.86,6.88,.173,1.13,'#f7c585')
  lit(.96,1.135,-1.34,6.66,.038,.07,'#ffca67')
  group(-1.48,1.33,-1.8,0,1,()=>{
    for(const k of [-1,1])for(const n of [-1,1])box(k*.667,.4,n*.33,.045,.8,.046,brass)
    for(let i=0;i<3;i++){
      box(0,i*.37+.05,0,1.46,.056,.76,i===2?brass:walnut)
      if(i<2)for(let j=0;j<6;j++)ball((j%3-1)*.4,i*.37+.159,j<3?.17:-.17,.34,.21,.25,i?'#e39037':'#b25827')
    }
  })
  p.plant(3.82,1.34,-1.88,.59)
  for(let i=0;i<4;i++)p.mug(.7+.28*i,1.33,-1.96)
  p.laptop(2.73,1.33,-1.78,.25)
  // Woven geometric rug, founders and early builders.
  box(.25,.016,1.27,5.95,.027,4.54,'#a63928')
  for(const k of [-1,1]){
    box(.25,.034,1.27+k*2.14,5.74,.009,.062,'#fcbb6c')
    box(.25+k*2.84,.034,1.27,.061,.01,4.31,'#fcbb6c')
    for(let i=0;i<24;i++)box(-2.4+i*.23,.031,1.27+k*2.31,.114,.01,.11,white)
    for(let i=0;i<12;i++)box(.25+k*2.605,.038,-.59+i*.336,.164,.01,.164,'#ed9053',0,.785)
  }
  p.team(.25,.04,1.21,0,1,6,0)
  p.plant(-3.96,0,3.074,1.22)
  p.plant(-3.144,0,3.445,.62,white)
  p.plant(4.23,0,-.54,1.14,'#ce6338')
  p.plant(4.39,0,2.86,.546,white)
  group(3.962,0,1.674,.43,1,()=>{
    ao(0,0,0,2,1.4)
    for(const k of [-1,1]) {
      box(k*.59,.88,-.14,.11,1.84,.12,oak,.285)
      box(k*.59,.88,.27,.11,1.84,.12,oak,-.192)
    }
    const sign=group(0,.98,.26,0,1,()=>{
      box(0,0,0,1.23,1.48,.138,oak)
      box(0,0,.074,1.035,1.29,.026,'#1c3532')
      text(0,.323,.092,.87,'JACK IN',white)
      for(const k of [-1,1])rod([-.18,-.064+k*.15,.108],[.15,-.064,.108],.046,brass)
      text(0,-.41,.096,.76,'WELCOME')
    })
    sign.rotation.x=-.192
  })
  for(const x of [-2.07,.25,2.57]){
    const y=3.44+rnd()*.16
    rod([x,y,-.97],[x,4.9,-.97],.035,iron)
    cyl(x,y+.29,-.97,.147,.356,brass)
    mShapeLamp(x,y)
  }
  function mShapeLamp(x,y){
    cyl(x,y,-.97,.741,.047,brass)
    ball(x,y+.05,-.97,.727,.384,.72,iron)
    bulb(x,y-.09,-.97,.283,5)
  }
  p.lights(-4.76,3.76,-4.76,-3.66,4.58,11)
  p.lights(-4.63,-3.34,4.77,-3.34,4.84,14)
}

function meetup(m,p) {
  const {box,soft,text,group,lit,bulb}=m
  p.plinth(12,9)
  box(0,2.23,-4.35,11.94,4.46,.26,teal)
  for(const x of [-5.75,-2.28,2.28,5.75]){
    box(x,2.34,-4.11,.217,4.68,.272,oak)
    bulb(x,3.72,-3.93,.238)
  }
  box(0,.15,-3.012,6.31,.3,2.42,oak)
  soft(0,2.38,-4.12,4.124,2.66,.22,iron)
  lit(0,2.38,-3.988,3.95,2.49,.037,'#304166')
  text(0,2.904,-3.957,3.28,'AI  •  BUILD NIGHT')
  for(let i=0;i<8;i++)lit(-1.38+i*.396,1.67+i*.06,-3.952,.26,.29+i*.12,.03,i%2?'#faa34e':'#63cabb')
  p.person(1.71,.31,-2.77,-.29,1,false,0)
  p.plant(-2.49,.3,-2.96,.989)
  p.team(-2.515,0,.345,.16,.875,4,1)
  p.team(2.426,0,.285,-.29,.857,4,1,2)
  p.team(-.88,0,3.075,0,.704,4,1,5)
  group(4.18,0,2.97,-.32,1,()=>{
    box(0,.596,0,2.7,1.192,.785,teal)
    box(0,1.245,0,2.853,.119,.94,oak)
    text(0,.68,.401,2.3,'LOCAL PARTNERS')
    p.person(.4,0,-.73,0,4,false,2)
    p.laptop(.29,1.31,0,Math.PI)
    p.plant(-.953,1.31,0,.43)
  })
  for(const k of [-1,1]) {
    text(k*4,3.45,-4.155,2.8,k===1?'EXTRA PLAYER':'LAS VEGAS')
    p.plant(k*4.9,0,-3.186,1.337)
    box(k*5.76,2,4.195,.13,4,.13,walnut)
    p.lights(k*5.76,4.195,k*5.76,-4,4,11)
  }
  p.plant(-5.26,0,3.68,.962)
}

function campus(m,p) {
  const {box,soft,group,text,lit,bulb}=m
  p.plinth(14,11)
  const departments=['the Library','the Arsenal','Client studio','Workshops']
  for(let i=0;i<4;i++){
    group(i%2?3.593:-3.593,0,i>1?2.34:-2.865,0,1,()=>{
      const height=i>1?3.02:4.209
      const color=[teal,'#a34427','#344667','#46634a'][i]
      soft(0,.092,0,6.29,.184,4.75,'#f6c382')
      box(0,height/2,-2.22,6.279,height,.26,color)
      box(0,height,-2.2,6.415,.15,.39,oak)
      text(0,height-.523,-2.057,3.824,departments[i])
      for(const k of [-1,1]){
        box(k*3,height/2,-2.109,.16,height,.26,walnut)
        bulb(k*2.578,height-.51,-2.016,.183)
        p.plant(k*2.568,.19,1.577,.665)
      }
      if(i<2)for(let row=0;row<4;row++){
        const y=.51+row*.676
        box(0,y,-1.87,5.3,.088,.431,oak)
        for(let j=0;j<22;j++){
          const h=.33+m.rnd()*.21
          if(i===0)box(-2.434+j*.23,y+.04+h/2,-1.874,.199,h,.272,[white,brass,'#913028','#408585'][Math.floor(m.rnd()*4)])
          else if(j%4===0){
            box(-2.3+j*.23,y+.31,-1.874,.722,.52,.19,iron)
            lit(-2.3+j*.23,y+.31,-1.771,.602,.382,.012,j%3?'#f6a345':'#67b7bf')
          }
        }
      }
      else {
        box(0,1.311,-2,3.31,1.54,.11,white)
        for(let j=0;j<10;j++)box(-1.225+j%5*.598,1.597-Math.floor(j/5)*.61,-1.927,.42,.394,.016,j%2?brass:'#468b84')
      }
      p.team(-.46,.19,.312,0,.727,4,i,i)
      p.person(1.833,.19,.013,-1.23,i+2,false,i,.909)
    })
  }
  p.lights(-6.58,-5.024,6.58,-5.024,4.477,16)
}

function network(m,p,national) {
  const {box,cyl,group,text,gem,rod,bulb,lit,animate,rnd,ao}=m
  const hubs=national?
    [[0,0,'Summit'],[-5,2.7,'Las Vegas'],[4.9,2.7,'Partners'],[-4.7,-3.9,'the Library'],[4.7,-3.9,'the Arsenal'],[0,5,'Jack In'],[0,-5.2,'East Coast']]:
    [[0,0,'Las Vegas'],[-5,2.4,'Los Angeles'],[5,2.4,'Phoenix'],[-4.6,-3.85,'Reno'],[4.6,-3.85,'Salt Lake City']]
  hubs.forEach(([x,z,label],i)=>{
    const scale=i===0?1.24:national?.775:.9
    group(x,0,z,0,scale,()=>{
      cyl(0,-.46,0,4.94,.746,'#603631')
      cyl(0,-.177,0,5,.092,brass)
      cyl(0,-.062,0,5,.14,'#e5ae71')
      const color=[teal,'#98442e','#2f4860','#853c46','#246265'][i%5]
      for(let j=-2;j<=2;j++){
        const h=1.18+rnd()*(national?3.115:2.193)
        const x=j*.715,z=-1.65+Math.abs(j)*.238
        box(x,h/2,z,.637,h,.674,color)
        box(x,h,z,.667,.09,.719,oak)
        for(let row=.3;row<h-.19;row+=.32)for(let c=-1;c<=1;c++)
          if(rnd()>.24)lit(x+c*.163,row,z+.345,.097,.136,.02,rnd()>.5?'#ffbc62':'#fff1b3')
        if(j===0)rod([x,h,z],[x,h+.64,z],.04,brass)
      }
      box(0,1.076,-.465,3.43,2.151,.885,white)
      box(0,1.649,.019,3.61,.734,.271,color)
      text(0,1.65,.17,3.063,label)
      for(let j=-2;j<3;j++)box(j*.624,.616,.021,.51,1.232,.151,teal)
      for(const k of [-1,1]){
        ao(k*1.745,0,.863,1,.777)
        cyl(k*1.745,.535,.863,.11,1.07,walnut)
        gem(k*1.745,1.16,.863,.818,1.497,.818,'#55813c')
      }
      p.team(0,.01,1.22,0,.414,4,i,i)
      p.person(1.103,0,1.332,-1.202,i+1,false,i,.47)
      if(i===0)p.lights(-1.76,.84,1.76,.84,2.24,8)
    })
    if(i===0)return
    const point=f=>[x*f,.15+Math.sin(Math.PI*f)*1.89,z*f]
    for(let j=1;j<=24;j++)rod(point((j-1)/24),point(j/24),.038,'#ffcc66',true)
    const dot=group(0,0,0,0,1,()=>bulb(0,0,0,.17,0))
    animate(dot,t=>dot.position.set(...point((t*.213+i*.34)%1)))
  })
}

export function makeWorld(index) {
  const m=model(),p=props(m)
  if(index===0)cafe(m,p)
  else if(index===1)meetup(m,p)
  else if(index===2)campus(m,p)
  else network(m,p,index===4)
  return m.finish()
}
