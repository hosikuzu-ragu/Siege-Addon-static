// @ts-check

import { Direction } from "@minecraft/server";
import { eventManager } from "../../../core/EventManager/main.js";
import { siegeFieldArea } from "../config.js";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.js";

eventManager.worldBeforeEvent.on('playerBreakBlock', (ev) => {
    if (hasExclusionTag(ev.player)) return
    if (!siegeFieldArea.in(ev.block.location, ev.dimension)) {
        ev.cancel = true
    }
})

eventManager.worldBeforeEvent.on('playerInteractWithBlock', (ev) => {
    if (hasExclusionTag(ev.player)) return

    const checkLocation = ev.block.location
    switch (ev.blockFace) {
        case Direction.Down:
            checkLocation.y -= 1
            break
        case Direction.Up:
            checkLocation.y += 1
            break
        case Direction.East:
            checkLocation.x += 1
            break
        case Direction.North:
            checkLocation.z -= 1
            break
        case Direction.South:
            checkLocation.z += 1
            break
        case Direction.West:
            checkLocation.x -= 1
            break
    }

    if (!siegeFieldArea.in(
        checkLocation,
        ev.block.dimension
    )) {
        ev.cancel = true
    }
})

eventManager.worldAfterEvent.on('playerPlaceBlock', (ev) => {
    if (hasExclusionTag(ev.player)) return
    if (!siegeFieldArea.in(ev.block.location, ev.dimension)) {
        ev.block.setType('minecraft:air')
    }
})