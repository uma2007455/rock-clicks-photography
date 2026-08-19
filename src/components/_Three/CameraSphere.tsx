"use client";
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function Lens(){
  const ref = useRef<any>();
  useFrame(({clock, mouse})=>{
    if(ref.current){
      ref.current.rotation.y = (mouse.x * 0.3) * 0.1;
      ref.current.rotation.x = (mouse.y * 0.3) * 0.1;
      ref.current.position.x += (mouse.x * 0.05 - ref.current.position.x) * 0.05;
      ref.current.position.y += ( -mouse.y * 0.05 - ref.current.position.y) * 0.05;
    }
  });

  return (
    <mesh ref={ref} scale={[1.2,1.2,1.2]}>
      <sphereGeometry args={[0.8, 64, 64]} />
      <meshStandardMaterial {...({ color: '#222222', metalness: 0.6, roughness: 0.1, envMapIntensity: 0.8, opacity: 0.95, transparent: true } as any)} />
    </mesh>
  );
}

export default function CameraSphere(){
  return (
    <Canvas camera={{position:[0,0,3.5], fov:45}} style={{background:'transparent'}}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5,5,5]} intensity={0.6} />
      <Lens />
    </Canvas>
  );
}
