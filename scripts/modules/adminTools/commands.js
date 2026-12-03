// @ts-check

import { CommandPermissionLevel, Player, system, world } from '@minecraft/server'
import { CustomCommandBuilder } from "../../core/CustomCommandManager/main.js"

/**
 * @type {Record<string, {coordinate: import('@minecraft/server').Vector3, dimensionId: string}>}
 */
const SITES = {
    'respawn': {
        coordinate: { x: 4.5, y: -45, z: 60.5 },
        dimensionId: 'overworld'
    },
    'cmd': {
        coordinate: { x: 0, y: 10, z: 0 },
        dimensionId: 'siege-s:cmd'
    },
}
new CustomCommandBuilder()
    .details({
        name: 'warp',
        description: 'warp',
        permissionLevel: CommandPermissionLevel.Admin
    })
    .enum('site', Object.keys(SITES))
    .handler((origin, siteType) => {
        if (origin.sourceEntity instanceof Player) {
            const player = origin.sourceEntity
            const site = SITES[siteType]
            system.run(() => {
                player.teleport(site.coordinate, { dimension: world.getDimension(site.dimensionId) })
            })
        }
    })
    .register()
