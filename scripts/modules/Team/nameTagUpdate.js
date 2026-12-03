// @ts-check

import { world } from "@minecraft/server";
import { TaskScheduler } from "../../core/Scheduler/main.js";
import { Teams } from "./config.js";
import { getTeam } from "./helper.js";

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