import { Box3, Mesh, PerspectiveCamera, Scene, Vector3 } from 'three'
import { buildModel } from '../src/model'

// Development server only. Measure visible solids in millimetres, without floor shadows.
export function envelopes() {
  const scene=new Scene(), camera=new PerspectiveCamera()
  const model=buildModel(scene)
  const result:number[][]=[]
  for(const wall of [0,1]) {
    camera.position.z=wall?6000:2000
    model.update(0,0,wall,0,0,0,camera,0)
    scene.updateMatrixWorld()
    const bounds=new Box3()
    scene.traverseVisible(object=>{
      if(object instanceof Mesh && !object.material.transparent) bounds.expandByObject(object,true)
    })
    result.push(bounds.getSize(new Vector3()).toArray().map(value=>Number(value.toFixed(3))))
  }
  return result
}
