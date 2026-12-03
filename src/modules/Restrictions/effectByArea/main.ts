import { world } from "@minecraft/server";
import { TaskScheduler } from "@hosikuzu/shared/core/Scheduler";
import { siegeFieldArea } from "../config.ts";

TaskScheduler.register(() => {
    world.getAllPlayers().forEach(p => {
        if (!siegeFieldArea.in(p.location, p.dimension)) {
            p.addEffect('saturation', 1, { amplifier: 255, showParticles: false })
            p.addEffect('instant_health', 1, { amplifier: 255, showParticles: false })
        }
    })
})
