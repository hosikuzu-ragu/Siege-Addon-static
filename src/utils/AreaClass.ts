import { system, world } from "@minecraft/server"
import type { Dimension, Vector3 } from "@minecraft/server"

export class Area {
    pos1: Vector3
    pos2: Vector3
    // コンストラクタ内の system.run で非同期に設定される（元の JS と同じ挙動）
    dimension!: Dimension

    constructor(pos1: Vector3, pos2: Vector3, dimensionId = "minecraft:overworld") {
        this.pos1 = {
            x: Math.min(pos1.x, pos2.x),
            y: Math.min(pos1.y, pos2.y),
            z: Math.min(pos1.z, pos2.z),
        }
        this.pos2 = {
            x: Math.max(pos1.x, pos2.x),
            y: Math.max(pos1.y, pos2.y),
            z: Math.max(pos1.z, pos2.z),
        }
        system.run(() => {
            this.dimension = world.getDimension(dimensionId)
        })
    }

    in(location: Vector3, dimension: Dimension): boolean {
        if (
            (this.pos1.x <= location.x && location.x <= this.pos2.x) &&
            (this.pos1.y <= location.y && location.y <= this.pos2.y) &&
            (this.pos1.z <= location.z && location.z <= this.pos2.z) &&
            dimension === this.dimension
        ) return true

        return false
    }
}
