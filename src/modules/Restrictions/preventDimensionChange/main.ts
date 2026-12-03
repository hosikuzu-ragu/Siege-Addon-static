import { world } from "@minecraft/server";
import { eventManager } from "@hosikuzu/shared/core/EventManager/stable";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.ts";

eventManager.worldAfterEvent.on('playerDimensionChange', (ev) => {
    if (hasExclusionTag(ev.player)) return
    if (ev.fromDimension === world.getDimension('overworld')) {
        ev.player.teleport(ev.fromLocation, { dimension: ev.fromDimension })
    }
})
