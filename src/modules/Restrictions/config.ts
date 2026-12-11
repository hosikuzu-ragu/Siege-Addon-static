import { MinecraftDimensionTypes, MinecraftEntityTypes, MinecraftItemTypes } from "@minecraft/vanilla-data"
import { COMMAND_DIMENSION_ID } from "../../globalConfig/globalConfig.ts"
import { Area } from "../../utils/AreaClass.ts"

export const commandArea = new Area(
    { x: -16.0, y: -64, z: -16.0 },
    { x: 16.0, y: 320, z: 16.0 },
    COMMAND_DIMENSION_ID
)

export const siegeFieldArea = new Area(
    { x: 20, y: -51, z: -5 },
    { x: 70.9, y: -21.1, z: 105.9 },
    MinecraftDimensionTypes.Overworld,
)

// allow list
export const allowedEntities: { nameTag: string | undefined, typeId: string }[] = [
    { nameTag: undefined, typeId: 'minecraft:item' },
    { nameTag: undefined, typeId: 'minecraft:falling_block' },
    { nameTag: 'mato', typeId: MinecraftEntityTypes.ArmorStand },
    { nameTag: undefined, typeId: MinecraftEntityTypes.Arrow },
]

export const allowedInteractBlockSuffix: string[] = [
    'fence_gate',
    'door',
    'trapdoor'
]

// deny list
export const banItemSuffixList: string[] = [
    'map',
    'bundle',
    'bed',
    'cushion',
    'campfire',
    'bucket',
    'boat',
    'raft',
    'minecart',
    'button',
    'pressure_plate',
    'spawn_egg',
    'sculk_sensor',
]

export const banItemList: string[] = [
    MinecraftItemTypes.IronDoor,
    MinecraftItemTypes.IronTrapdoor,
    MinecraftItemTypes.Slime,
    MinecraftItemTypes.HoneyBlock,
    MinecraftItemTypes.Trident,
    MinecraftItemTypes.FishingRod,
    MinecraftItemTypes.Snowball,
    MinecraftItemTypes.WindCharge,
    MinecraftItemTypes.GoatHorn,
    MinecraftItemTypes.ExperienceBottle,
    MinecraftItemTypes.Potion,
    MinecraftItemTypes.OminousBottle,
    MinecraftItemTypes.EnderPearl,
    MinecraftItemTypes.EndCrystal,
    MinecraftItemTypes.EnderChest,
    MinecraftItemTypes.RedstoneTorch,
    MinecraftItemTypes.TripwireHook,
    MinecraftItemTypes.Observer,
    MinecraftItemTypes.Hopper,
    MinecraftItemTypes.Target,
    MinecraftItemTypes.ChorusFruit,
    MinecraftItemTypes.SculkShrieker,
]
