// TypeScript declarations for @react-three/fiber
import { Object3DNode, MaterialNode, extend } from '@react-three/fiber'
import * as THREE from 'three'

declare module '@react-three/fiber' {
  interface ThreeElements {
    mesh: Object3DNode<THREE.Mesh, typeof THREE.Mesh>
    group: Object3DNode<THREE.Group, typeof THREE.Group>
    scene: Object3DNode<THREE.Scene, typeof THREE.Scene>
    
    // Geometries
    icosahedronGeometry: Object3DNode<THREE.IcosahedronGeometry, typeof THREE.IcosahedronGeometry>
    torusGeometry: Object3DNode<THREE.TorusGeometry, typeof THREE.TorusGeometry>
    boxGeometry: Object3DNode<THREE.BoxGeometry, typeof THREE.BoxGeometry>
    sphereGeometry: Object3DNode<THREE.SphereGeometry, typeof THREE.SphereGeometry>
    
    // Materials
    meshStandardMaterial: MaterialNode<THREE.MeshStandardMaterial, typeof THREE.MeshStandardMaterial>
    meshBasicMaterial: MaterialNode<THREE.MeshBasicMaterial, typeof THREE.MeshBasicMaterial>
    
    // Lights
    ambientLight: Object3DNode<THREE.AmbientLight, typeof THREE.AmbientLight>
    directionalLight: Object3DNode<THREE.DirectionalLight, typeof THREE.DirectionalLight>
    pointLight: Object3DNode<THREE.PointLight, typeof THREE.PointLight>
    spotLight: Object3DNode<THREE.SpotLight, typeof THREE.SpotLight>
  }
}
