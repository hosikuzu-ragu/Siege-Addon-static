// @ts-check

import { world } from "@minecraft/server";
import { TaskScheduler } from "../../../core/Scheduler/main.js";
import { siegeFieldArea } from "../config.js";

TaskScheduler.register(() => {
    world.getAllPlayers().forEach(p => {
        if (!siegeFieldArea.in(p.location, p.dimension)) {
            p.addEffect('saturation', 1, { amplifier: 255, showParticles: false })
            p.addEffect('instant_health', 1, { amplifier: 255, showParticles: false })
        }
    })
})