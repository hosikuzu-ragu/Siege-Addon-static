// @ts-check

import { eventManager } from "../../../core/EventManager/main.js";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.js";
import { isAllowedEntity } from "../helper.js";

eventManager.worldBeforeEvent.on('playerInteractWithEntity', (ev) => {
    if (hasExclusionTag(ev.player)) return
    ev.cancel = true
})

eventManager.worldAfterEvent.on('entitySpawn', (ev) => {
    if (isAllowedEntity(ev.entity)) return
    ev.entity.remove()
})