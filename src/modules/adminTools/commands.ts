import { CommandPermissionLevel, Player, system, world } from '@minecraft/server'
import type { Vector3 } from '@minecraft/server'
import { CustomCommandBuilder, setCustomCommandNameSpace } from "@hosikuzu/shared/core/CustomCommandManager"

// 名前空間は元の pack 内 config.js の値（'siege-s'）を shared の
// CustomCommandManager へ渡す。コマンド組み立てより前に設定すること。
setCustomCommandNameSpace('siege-s')

const SITES: Record<string, { coordinate: Vector3, dimensionId: string }> = {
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
