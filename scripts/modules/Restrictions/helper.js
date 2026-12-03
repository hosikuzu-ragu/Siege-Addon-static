// @ts-check

import { Block, Entity, EntityComponentTypes, EquipmentSlot, ItemStack, Player } from "@minecraft/server"
import { allowedEntities, allowedInteractBlockSuffix, banItemSuffixList } from "./config.js"

// block
/**
 * @param {Block} block
 */
export const isAllowedInteractBlock = (block) => {
    return allowedInteractBlockSuffix.some(suffix => block.typeId.endsWith(suffix))
}

// player
/**
 * @param {Player} player
 */
export const getMainHandItem = (player) => {
    return player.getComponent(EntityComponentTypes.Equippable)?.getEquipment(EquipmentSlot.Mainhand)
}
/**
 * @param {Player} player
 */
export const clearMainHandItem = (player) => {
    return player.getComponent(EntityComponentTypes.Equippable)?.setEquipment(EquipmentSlot.Mainhand, undefined)
}

// entity
/**
 * @param {Entity} entity 
 */
export const isAllowedEntity = (entity) => {
    try {
        return allowedEntities.some(o => (o.nameTag ? entity.nameTag === o.nameTag : true) && entity.typeId === o.typeId)
    } catch (e) { }
}

// itemStack
/**
 * @param {ItemStack} itemStack 
 */
export const isBannedItem = (itemStack) => {
    return banItemSuffixList.some(suffix => itemStack.typeId.endsWith(suffix))
}
