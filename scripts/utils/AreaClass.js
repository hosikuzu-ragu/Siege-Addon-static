// @ts-check

import { Dimension, system, world } from "@minecraft/server"

export class Area {
    /**
     * @param {import("@minecraft/server").Vector3} pos1 
     * @param {import("@minecraft/server").Vector3} pos2 
     * @param {string} dimensionId
     */
    constructor(pos1, pos2, dimensionId = "minecraft:overworld") {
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

    /**
     * @param {import("@minecraft/server").Vector3} location 
     * @param {Dimension} dimension
     */
    in(location, dimension) {
        if (
            (this.pos1.x <= location.x && location.x <= this.pos2.x) &&
            (this.pos1.y <= location.y && location.y <= this.pos2.y) &&
            (this.pos1.z <= location.z && location.z <= this.pos2.z) &&
            dimension === this.dimension
        ) return true

        return false
    }
}