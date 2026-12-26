// The places. Each has its own light, so a cut to another place is felt before it is read. Fields: DAY in engine/stage.js.
import * as THREE from 'three'
import { add, box } from './engine/kit.js'

const nowhere = new THREE.Group()
add(nowhere, box(60, 1, 60, 0.2), '#e4e7f0', [0, -0.5, 0])
export const PLACES = { nowhere: { g: nowhere, bg: '#cfe0f5', fog: ['#cfe0f5', 40, 90] } }
