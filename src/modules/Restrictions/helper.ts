import { EntityComponentTypes, EquipmentSlot } from "@minecraft/server"
import type { Block, Entity, ItemStack, Player } from "@minecraft/server"
import { allowedEntities, allowedInteractBlockSuffix, banItemList, banItemSuffixList } from "./config.ts"

// block
export const isAllowedInteractBlock = (block: Block) => {
    return allowedInteractBlockSuffix.some(suffix => block.typeId.endsWith(suffix))
}

// player
export const getMainHandItem = (player: Player) => {
    return player.getComponent(EntityComponentTypes.Equippable)?.getEquipment(EquipmentSlot.Mainhand)
}
export const clearMainHandItem = (player: Player) => {
    return player.getComponent(EntityComponentTypes.Equippable)?.setEquipment(EquipmentSlot.Mainhand, undefined)
}

// entity
export const isAllowedEntity = (entity: Entity) => {
    try {
        return (
            allowedEntities.some(o => (o.nameTag ? entity.nameTag === o.nameTag : true) && entity.typeId === o.typeId)
        )
    } catch (e) { }
}

// itemStack
export const isBannedItem = (itemStack: ItemStack) => {
    return (
        banItemSuffixList.some(suffix => itemStack.typeId.endsWith(suffix))
        || banItemList.some(itemId => itemId === itemStack.typeId)
    )
}
