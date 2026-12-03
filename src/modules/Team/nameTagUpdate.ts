import { world } from "@minecraft/server";
import { TaskScheduler } from "@hosikuzu/shared/core/Scheduler";
import { Teams } from "./config.ts";
import { getTeam } from "./helper.ts";

TaskScheduler.register(() => {
    world.getPlayers().forEach((player) => {
        const team = getTeam(player)
        if (team === undefined) {
            player.nameTag = player.name
        } else {
            player.nameTag = Teams[team].teamColor + player.name
        }
    })
})
