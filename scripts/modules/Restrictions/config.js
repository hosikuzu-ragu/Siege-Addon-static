// @ts-check

import { COMMAND_DIMENSION_ID } from "../../globalConfig/globalConfig"
import { Area } from "../../utils/AreaClass.js"

export const commandArea = new Area(
    { x: -16.0, y: -64, z: -16.0 },
    { x: 16.0, y: 320, z: 16.0 },
    COMMAND_DIMENSION_ID
)

export const siegeFieldArea = new Area(
    { x: 20, y: -51, z: -5 },
    { x: 70.9, y: -21.1, z: 105.9 },
    'overworld'
)

// allow list
/**
 * @type {{nameTag: string | undefined, typeId: string}[]}
 */
export const allowedEntities = [
    { nameTag: undefined, typeId: 'minecraft:item' },
    { nameTag: undefined, typeId: 'minecraft:falling_block' },
    { nameTag: 'mato', typeId: 'minecraft:armor_stand' },
    { nameTag: undefined, typeId: 'minecraft:arrow' },
]

/**@type {string[]} */
export const allowedInteractBlockSuffix = [
    'fence_gate',
    'door',
    'trapdoor'
]

// deny list
/**@type {string[]} */
export const banItemSuffixList = [
    'iron_door',
    'iron_trapdoor',
    'slime',
    'honey_block',
    'trident',
    'fishing_rod',
    'snowball',
    'wind_charge',
    'wind_charge',
    'map',
    'goat_horn',
    'bundle',
    'experience_bottle',
    'potion',
    'ominous_bottle',
    'bed',
    'cushion',
    'campfire',
    'bucket',
    'ender_pearl',
    'end_crystal',
    'boat',
    'raft',
    'minecart',
    'redstone_torch',
    'button',
    'tripwire_hook',
    'pressure_plate',
    'observer',
    'hopper',
    'target',
    'chorus_fruit',
    'spawn_egg',
    'sculk_sensor',
    'sculk_shrieker',
]