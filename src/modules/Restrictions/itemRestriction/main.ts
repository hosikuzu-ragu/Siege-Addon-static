import { EntityComponentTypes, ItemStack } from "@minecraft/server";
import { eventManager } from "@hosikuzu/shared/core/EventManager/stable";
import { clearMainHandItem, isBannedItem } from "../helper.ts";
import { hasExclusionTag } from "../../../utils/hasExcludePlayer.ts";

eventManager.worldAfterEvent.on('playerHotbarSelectedSlotChange', (ev) => {
    if (hasExclusionTag(ev.player)) return
    if (ev.itemStack && isBannedItem(ev.itemStack)) clearMainHandItem(ev.player)
})

eventManager.worldAfterEvent.on('playerInventoryItemChange', (ev) => {
    if (hasExclusionTag(ev.player)) return
    if (ev.itemStack && isBannedItem(ev.itemStack)) {
        const container = ev.player.getComponent(EntityComponentTypes.Inventory)?.container
        if (!container) return
        container.setItem(ev.slot, new ItemStack('minecraft:air'))
    }
})

eventManager.worldBeforeEvent.on('itemUse', (ev) => {
    if (hasExclusionTag(ev.source)) return
    if (isBannedItem(ev.itemStack)) ev.cancel = true
})
