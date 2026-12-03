import { GameMode } from "@minecraft/server";
import { eventManager } from "@hosikuzu/shared/core/EventManager/stable";
import { isAllowedInteractBlock } from "../helper.ts";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.ts";

eventManager.worldBeforeEvent.on('playerInteractWithBlock', ev => {
    if (hasExclusionTag(ev.player)) return
    if (isAllowedInteractBlock(ev.block)) return
    if (ev.player.getGameMode() !== GameMode.Creative) {
        ev.cancel = true
    }
})
