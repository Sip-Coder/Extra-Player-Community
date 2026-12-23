import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { makeWorld } from './worlds.js'
import { paintSky } from './sky.js'
import { stages } from './stages.js'

const atmospheres=[
  ['#fff9f0','#dbcae5',1.72,'#fff4de',2.24,'#b4dbff',.82],
  ['#ffe2c1','#ffc1bd',1.36,'#ffda92',2.48,'#ffbb87',1.07],
  ['#b5c6ff','#a888bf',1.06,'#bdc7ff',1.3,'#ff954a',1.55]
]
const clamp=T.MathUtils.clamp
export const compact=()=>innerWidth<760 || innerWidth/innerHeight<1.1
const reduced=matchMedia('(prefers-reduced-motion: reduce)')

export function scene(canvas,onMove) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false
  const space=new T.Scene()
  const camera=new T.PerspectiveCamera(30,1,.1,180)
  const controls=new OrbitControls(camera,canvas)
  controls.enablePan=false
  controls.minPolarAngle=.09
  controls.maxPolarAngle=Math.PI*.495
  controls.enableDamping=true
  controls.dampingFactor=.095
  controls.rotateSpeed=.61
  controls.minDistance=4
  controls.maxDistance=92
  const fill=new T.HemisphereLight(),sun=new T.DirectionalLight(),rim=new T.DirectionalLight()
  const warmth=new T.PointLight('#ffab54',6,9,1.7)
  sun.position.set(-7,11,6)
  rim.position.set(4,4,-6)
  warmth.position.set(.15,3.4,0)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.1,far:36})
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.normalBias=.022
  sun.shadow.bias=-.00022
  sun.shadow.radius=3
  space.add(fill,sun,rim,warmth)
  const sky=document.querySelector('#sky')
  let world,index=0,active=-1,mood=1,pins=[],flight,transition,hidden=false,framing=0
  let last=0,dirty=true,elapsed=0
  const projected=new T.Vector3()
  function atmosphere(value){
    mood=value
    const [top,bottom,ambient,key,power,edge,strength]=atmospheres[mood]
    fill.color.set(top);fill.groundColor.set(bottom);fill.intensity=ambient
    sun.color.set(key);sun.intensity=power
    rim.color.set(edge);rim.intensity=strength
    warmth.intensity=[3,7,12][mood]
    paintSky(sky,mood)
    dirty=true
  }
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.8))
    renderer.setSize(innerWidth,innerHeight,false)
    const offsetX=hidden||compact()?0:innerWidth*.088
    const offsetY=hidden?0:compact()?innerHeight*.009:-innerHeight*.026
    camera.setViewOffset(innerWidth,innerHeight,-offsetX,-offsetY,innerWidth,innerHeight)
    camera.updateProjectionMatrix()
    paintSky(sky,mood)
    if(framing!==null)fly(framing,true)
    dirty=true
  }
  function fly(view=0,snap=false){
    framing=view
    const focus=view<0
    const point=focus?stages[index].stories[-view-1][1]:[0,index<3?1.74:1.12,0]
    const target=new T.Vector3(...point)
    const width=[13.1,15.6,18.6,15.7,16.6][index]
    const aspect=innerWidth/innerHeight
    const height=focus?(index>2?8.1:6.45):width*(view===2?1.08:.821)
    const room=hidden?.92:compact()?.565:.73
    const horizontal=hidden?.945:compact()?.944:.637
    const distance=Math.max(height/room,(focus?8.6:width)/(horizontal*aspect)) / (2*Math.tan(Math.PI/12))
    const angle=focus?(point[0]<-2?.67:.32):[.621,.035,.45][view]
    const pitch=focus?.385:[index<2?.506:.615,.278,1.269][view]
    const start=new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
    if(Math.abs(start.theta-angle)>Math.PI)start.theta+=Math.sign(angle-start.theta)*Math.PI*2
    const end=new T.Spherical(distance,Math.PI/2-pitch,angle)
    controls.maxDistance=Math.max(distance*1.7,92)
    if(snap||reduced.matches||!world){
      flight=null
      controls.target.copy(target)
      camera.position.setFromSpherical(end).add(target)
      controls.update()
    }else flight={time:performance.now(),start,end,from:controls.target.clone(),target}
    dirty=true
  }
  function install(stage){
    if(world){
      space.remove(world.display)
      world.dispose()
    }
    index=stage
    world=makeWorld(stage)
    space.add(world.display)
    renderer.shadowMap.needsUpdate=true
    fly(0,true)
  }
  function change(stage,buttons){
    pins=buttons
    active=-1
    flight=null
    if(!world||reduced.matches){
      install(stage)
      transition=null
    }else {
      transition={time:performance.now(),stage,swapped:false}
      pins.forEach(pin=>pin.hidden=true)
    }
    dirty=true
  }
  function story(id){
    active=id
    if(transition) {
      if(!transition.swapped)install(transition.stage)
      transition=null
      world.display.scale.setScalar(1)
      world.display.rotation.y=0
      renderer.shadowMap.needsUpdate=true
    }
    fly(id<0?0:-id-1)
  }
  function interrupt(){
    flight=null
    framing=null
    onMove()
  }
  controls.addEventListener('start',interrupt)
  controls.addEventListener('change',()=>{dirty=true})
  function zoom(step){
    interrupt()
    const distance=clamp(controls.getDistance()*step,controls.minDistance,controls.maxDistance)
    camera.position.sub(controls.target).setLength(distance).add(controls.target)
    controls.update()
    dirty=true
  }
  function positionPins(){
    if(transition||hidden)return
    const placed=[]
    pins.forEach((pin,i)=>{
      projected.set(...stages[index].stories[i][1]).project(camera)
      const x=(projected.x+1)*innerWidth/2,y=(1-projected.y)*innerHeight/2
      pin.hidden=projected.z>1||projected.z<0||active>=0&&i!==active||
        placed.some(p=>Math.hypot(p.x-x,p.y-y)<44)
      if(!pin.hidden){
        placed.push({x,y})
        pin.style.transform=`translate3d(${x}px,${y}px,0)`
      }
    })
  }
  function render(now){
    const dt=now-last
    if(!dirty && !transition && !flight && (reduced.matches||dt<33))return
    last=now
    elapsed+=Math.min(dt,100)*.001
    if(transition) {
      const f=clamp((now-transition.time)/775,0,1)
      if(f>=.5&&!transition.swapped){
        install(transition.stage)
        transition.swapped=true
      }
      const v=Math.cos(Math.PI*f)
      world.display.scale.setScalar(Math.abs(v))
      world.display.rotation.y=Math.sign(v)*(1-Math.abs(v))*.94
      if(f===1)transition=null
      renderer.shadowMap.needsUpdate=true
    }
    if(flight){
      const {time,from,start,end,target}=flight
      const f=clamp((now-time)/1060,0,1)
      const t=f*f*(3-2*f), mix=(a,b)=>T.MathUtils.lerp(a,b,t)
      controls.target.lerpVectors(from,target,t)
      camera.position.setFromSphericalCoords(mix(start.radius,end.radius),mix(start.phi,end.phi),mix(start.theta,end.theta)).add(controls.target)
      if(f===1)flight=null
    }
    controls.update()
    if(!reduced.matches)world.tick(elapsed,active)
    renderer.render(space,camera)
    positionPins()
    sky.style.transform=`translateX(${-Math.sin(controls.getAzimuthalAngle()-.621)*3.6}%)`
    dirty=false
  }
  window.addEventListener('resize',resize)
  resize()
  atmosphere(mood)
  renderer.setAnimationLoop(render)
  return {atmosphere,change,story,fly,zoom,present(value){hidden=value;resize()}}
}
