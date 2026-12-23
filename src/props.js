const wood='#9b542d', oak='#de9858', iron='#292634', brass='#e9ae57', cream='#fff0ce'
const people = [
  ['#b66a40','#281b21','#17797a'], ['#f1b783','#6a3523','#e7a52b'],
  ['#de9462','#211c24','#d75a3a'], ['#8c4c35','#261923','#6c77a8'],
  ['#ffcc98','#b64c2d','#31745e'], ['#bf734c','#382129','#e6cf9a']
]
export function props(m) {
  const {box,soft,ball,gem,cyl,pot,rod,lit,group,ao,hoop,rnd,bulb,animate}=m
  function plant(x,y,z,s=1,color='#ba5632') {
    group(x,y,z,0,s,()=>{
      ao(0,0,0,1.1,1.1)
      pot(0,.32,0,.73,.64,color)
      cyl(0,.6,0,.8,.15,color)
      cyl(0,.685,0,.67,.025,'#392326')
      for(let i=0;i<16;i++){
        const a=i*2.39,r=.1+rnd()*.52,h=1.45-r+rnd()*.55
        const x=Math.sin(a)*r,z=Math.cos(a)*r
        rod([0,.55,0],[x,h,z],.038,'#4f6426')
        gem(x,h,z,.26+rnd()*.23,.66+rnd()*.45,.14,['#386333','#68953b','#255441','#89a137'][i%4],r*1.9,a)
      }
    })
  }
  function mug(x,y,z,color=cream) {
    ao(x,y,z,.38,.38)
    cyl(x,y+.11,z,.19,.22,color)
    cyl(x,y+.222,z,.156,.01,'#5b2d18')
    hoop(x+.093,y+.125,z,.14,.14,.23,color)
  }
  function laptop(x,y,z,yaw=0){
    group(x,y,z,yaw,1,()=>{
      ao(0,0,0,1.24,.87)
      soft(0,.035,0,.84,.057,.54,'#adb2b8')
      box(0,.067,-.04,.748,.01,.33,iron)
      for(let i=0;i<4;i++)box(0,.074,.08-i*.076,.7,.008,.052,'#706774')
      const lid=group(0,.075,-.25,0,1,()=>{
        soft(0,.285,0,.85,.57,.05,iron)
        soft(0,.285,-.022,.84,.56,.039,'#828691')
        lit(0,.29,-.046,.1,.1,.008,'#fff9e0').rotation.z=.785
        lit(0,.285,.028,.77,.49,.008,'#26324b')
        for(let i=0;i<6;i++)lit(-.16+rnd()*.16,.46-i*.06,.034,.12+rnd()*.3,.02,.006,i%2?'#ecab63':'#90d7d7')
      })
      lid.rotation.x=-.28
    })
  }
  function person(x,y,z,yaw,id,seated,story,s=1){
    group(x,y,z,yaw,s,()=>{
      const [skin,hair,shirt]=people[id%6]
      const waist=seated?.64:.96
      ao(0,0,0,1.26,1.18)
      for(const k of [-1,1]){
        if(seated)soft(k*.185,.65,.25,.31,.28,.69,'#323246')
        soft(k*.185,waist/2,seated?.49:0,.285,waist,.32,'#323246')
        soft(k*.185,.115,seated?.55:.06,.32,.22,.48,iron)
        soft(k*.185,.055,seated?.55:.06,.33,.09,.5,cream)
      }
      const torso=group(0,waist,0,0,1,()=>{
        soft(0,.4,0,.76,.86,.52,shirt)
        cyl(0,.82,0,.35,.29,skin)
        if(id%2===0)soft(0,.69,-.22,.71,.34,.35,shirt)
        const head=group(0,.87,0,0,1,()=>{
          soft(0,.34,.015,.72,.74,.68,skin)
          soft(0,.675,-.054,.8,.31,.76,hair)
          soft(0,.42,-.25,.77,.52,.4,hair)
          for(const k of [-1,1]){
            ball(k*.36,.31,.04,.17,.24,.19,skin)
            soft(k*.16,.35,.361,.059,.098,.024,iron)
            soft(k*.16,.47,.367,.125,.034,.018,hair)
            if(id%3===0)hoop(k*.166,.35,.38,.32,.26,.18,iron)
          }
          if(id%3===0)box(0,.37,.384,.09,.036,.024,iron)
          soft(0,.25,.365,.08,.08,.065,skin)
          soft(0,.147,.36,.114,.022,.02,hair)
          if(id%6===0){
            soft(0,.064,.15,.71,.2,.45,hair)
            soft(-.18,.735,.22,.58,.24,.37,hair,0,0,.18)
          } else if(id%6===2||id%6===5) {
            soft(0,.76,0,.86,.33,.81,id%6===2?'#ca5030':'#205963')
            soft(0,.64,.38,.81,.095,.51,id%6===2?'#a73927':'#184053')
          } else if(id%6===3) {
            for(let i=0;i<13;i++)gem(rnd()*.65-.33,.77+rnd()*.12,rnd()*.68-.34,.4,.38,.37,hair)
          } else {
            soft(0,.29,-.34,.86,.96,.35,hair)
            soft(-.323,.4,.11,.19,.64,.52,hair,0,0,-.12)
            soft(-.138,.656,.318,.6,.22,.18,hair,0,0,.26)
            if(id%6===4)ball(0,.89,-.26,.54,.55,.56,hair)
          }
        })
        animate(head,(t,active)=>{
          head.rotation.x=(seated?.18:0)+Math.sin(t*2+id)*.055
          head.rotation.y=Math.sin(t*.97+id*2)*(active===story?.42:.16)
        })
        for(const k of [-1,1]){
          const hand=group(k*.394,.64,.02,0,1,()=>{
            rod([0,0,0],[k*.05,-.318,.16],.255,shirt)
            ball(k*.05,-.31,.16,.25,.244,.24,shirt)
            rod([k*.05,-.31,.16],[-k*.095,-.29,.59],.186,skin)
            soft(-k*.09,-.29,.6,.19,.155,.216,skin)
          })
          animate(hand,(t,active)=>{
            const phase=t*6+id*41+k*2
            hand.rotation.x=seated?-.16+Math.sin(phase)*.055:active===story?-.72+Math.sin(phase*.46)*.4:.35+Math.sin(phase*.36)*.21
          })
        }
      })
      torso.rotation.x=seated?.075:0
    })
  }
  function team(x,y,z,yaw,s,count,story,offset=0){
    group(x,y,z,yaw,s,()=>{
      const length=count>4?5:3.46
      ao(0,0,0,length*1.45,3.8)
      for(const k of [-1,1])for(const i of [-1,1]){
        box(k*(length/2-.29),.48,i*.8,.155,.96,.155,iron)
      }
      soft(0,.957,0,length,.18,2.08,wood)
      soft(0,1.023,0,length+.02,.11,2.1,oak)
      for(let i=0;i<count;i++){
        const side=i%2?-1:1, along=(Math.floor(i/2)-(Math.ceil(count/2)-1)/2)*1.54
        group(along,0,1.42*side,side===1?Math.PI:0,1,()=>{
          for(const k of [-1,1])for(const n of [-1,1]){
            box(.31*k,.285,.29*n,.09,.57,.09,wood)
          }
          soft(0,.54,0,.86,.13,.83,wood)
          soft(0,.986,-.4,.83,.925,.132,wood)
          soft(0,1.036,-.472,.705,.58,.046,'#914329')
          person(0,0,0,0,i+offset,true,story)
          laptop(0,1.08,.87,Math.PI)
          mug(.56,1.08,.88,i%2?cream:'#274e52')
        })
      }
      plant(0,1.08,0,.317,cream)
      soft(-1.34,1.117,0,.6,.065,.37,'#b3482b',0,.12)
      soft(-1.34,1.156,0,.56,.012,.34,cream,0,.12)
    })
  }
  function lights(x1,z1,x2,z2,y,count){
    let prev=[x1,y,z1]
    for(let i=1;i<=count;i++){
      const f=i/count,x=x1+(x2-x1)*f,z=z1+(z2-z1)*f,h=y-.52*Math.sin(f*Math.PI)
      rod(prev,[x,h,z],.027,iron)
      prev=[x,h,z]
      cyl(x,h-.058,z,.065,.135,iron)
      bulb(x,h-.16,z,.134,6)
    }
  }
  function plinth(w,d){
    soft(0,-.47,0,w-.37,.55,d-.37,'#3d2330')
    soft(0,-.29,0,w-.1,.14,d-.1,brass)
    soft(0,-.16,0,w,.29,d,'#7e3e27')
    const rows=Math.ceil(d/.45)
    for(let i=0;i<rows;i++) {
      const z=(i+.5)*d/rows-d/2
      const join=((i*3.22)%5)-2.5
      for(const k of [-1,1])box(k*w/4+join/2,-.036,z,w/2-k*join-.012,.072,d/rows-.012,['#c57c46','#db9557','#ce894f','#d08c50'][Math.floor(rnd()*4)])
    }
  }
  return {plant,mug,laptop,person,team,lights,plinth}
}
