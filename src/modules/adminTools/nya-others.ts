// 元の JS はファイル全体がコメントアウトされた WIP で、
// adminTools/main.ts からも import されていない（元の状態のまま移植）。
// 再開する際は、Scheduler の import 先が shared に変わっている点に注意。
/*
import { world } from "@minecraft/server"
import { TaskScheduler } from "@hosikuzu/shared/core/Scheduler"

TaskScheduler.register(() => {
    world.getAllPlayers().forEach((p) => {
        p.onScreenDisplay.setActionBar(`${p.location.x}, ${p.location.y}, ${p.location.z}`)
    })
})
*/
