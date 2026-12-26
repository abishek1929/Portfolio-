import {Canvas,useFrame} from '@react-three/fiber'
import {Float} from '@react-three/drei'
import {useMemo,useRef,useEffect} from 'react'
const mouse={x:0,y:0}
function World({still,small}){
 const pts=useRef()
 const pos=useMemo(()=>Float32Array.from({length:(small?400:1200)*3},()=>(Math.random()-.5)*20),[small])
 useFrame(({camera},d)=>{if(still)return
  pts.current.rotation.y+=d*.02
  camera.position.x+=(mouse.x-camera.position.x)*.03
  camera.position.y+=(-mouse.y-scrollY*.0005-camera.position.y)*.03
  camera.lookAt(0,0,0)})
 const shapes=[[-4.5,2,-2,'#3b82f6'],[4.5,-1.5,-1,'#8b5cf6'],[3,2.5,-4,'#22d3ee']]
 return <>
  <points ref={pts}><bufferGeometry><bufferAttribute attach="attributes-position" count={pos.length/3} array={pos} itemSize={3}/></bufferGeometry><pointsMaterial size={.03} color="#93c5fd" transparent opacity={.7}/></points>
  {shapes.map(([x,y,z,c],i)=><Float key={c} speed={still?0:2} rotationIntensity={2}><mesh position={[small?x/2.5:x,y,z]}>
   {i===0?<icosahedronGeometry args={[.9,0]}/>:i===1?<torusKnotGeometry args={[.55,.16,80,12]}/>:<octahedronGeometry args={[.8]}/>}
   <meshBasicMaterial color={c} wireframe transparent opacity={.45}/></mesh></Float>)}
 </>}
export default function Scene(){
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches, small=innerWidth<768
 useEffect(()=>{const m=e=>{mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5};addEventListener('pointermove',m);return()=>removeEventListener('pointermove',m)},[])
 return <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden><Canvas dpr={[1,1.5]} camera={{position:[0,0,6]}} frameloop={still?'demand':'always'}><World still={still} small={small}/></Canvas></div>}
