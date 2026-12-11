import { world } from "@minecraft/server";
import { MinecraftEffectTypes } from "@minecraft/vanilla-data";
import { TaskScheduler } from "@hosikuzu/shared/core/Scheduler";
import { siegeFieldArea } from "../config.ts";

TaskScheduler.register(() => {
    world.getAllPlayers().forEach(p => {
        if (!siegeFieldArea.in(p.location, p.dimension)) {
            p.addEffect(MinecraftEffectTypes.Saturation, 1, { amplifier: 255, showParticles: false })
            p.addEffect(MinecraftEffectTypes.InstantHealth, 1, { amplifier: 255, showParticles: false })
        }
    })
})
