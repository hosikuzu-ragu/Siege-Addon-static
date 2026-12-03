import type { Player } from "@minecraft/server"
import { Teams } from "./config.ts"

export const getTeam = (player: Player): keyof typeof Teams | undefined => {
    return Object.keys(Teams).find(tag => player.hasTag(tag))
}
