// @ts-check

import { Player } from "@minecraft/server"
import { exclusionTagList } from "../globalConfig/globalConfig.js"

/**
 * @param {Player} player
 */
export const hasExclusionTag = (player) => {
    return exclusionTagList.some(tag => player.hasTag(tag))
}