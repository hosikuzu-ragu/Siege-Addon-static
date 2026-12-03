// @ts-check

import { world } from "@minecraft/server";
import { eventManager } from "../../../core/EventManager/main.js";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.js";

eventManager.worldAfterEvent.on('playerDimensionChange', (ev) => {
    if (hasExclusionTag(ev.player)) return
    if (ev.fromDimension === world.getDimension('overworld')) {
        ev.player.teleport(ev.fromLocation, { dimension: ev.fromDimension })
    }
})