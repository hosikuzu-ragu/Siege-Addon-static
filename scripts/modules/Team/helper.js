// @ts-check

import { Player } from "@minecraft/server"
import { Teams } from "./config.js"

/**
 * @param {Player} player
 * @returns {keyof typeof Teams | undefined}
 */
export const getTeam = (player) => {
    return Object.keys(Teams).find(tag => player.hasTag(tag))
}