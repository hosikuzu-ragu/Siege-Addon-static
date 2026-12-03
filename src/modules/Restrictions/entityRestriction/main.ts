import { eventManager } from "@hosikuzu/shared/core/EventManager/stable";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.ts";
import { isAllowedEntity } from "../helper.ts";

eventManager.worldBeforeEvent.on('playerInteractWithEntity', (ev) => {
    if (hasExclusionTag(ev.player)) return
    ev.cancel = true
})

eventManager.worldAfterEvent.on('entitySpawn', (ev) => {
    if (isAllowedEntity(ev.entity)) return
    ev.entity.remove()
})
