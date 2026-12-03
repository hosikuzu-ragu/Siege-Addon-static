// @ts-check

import { GameMode } from "@minecraft/server";
import { eventManager } from "../../../core/EventManager/main.js";
import { isAllowedInteractBlock } from "../helper.js";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.js";

eventManager.worldBeforeEvent.on('playerInteractWithBlock', ev => {
    if (hasExclusionTag(ev.player)) return
    if (isAllowedInteractBlock(ev.block)) return
    if (ev.player.getGameMode() !== GameMode.Creative) {
        ev.cancel = true
    }
})