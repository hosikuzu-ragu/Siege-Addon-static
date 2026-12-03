import type { Player } from "@minecraft/server"
import { exclusionTagList } from "../globalConfig/globalConfig.ts"

export const hasExclusionTag = (player: Player) => {
    return exclusionTagList.some(tag => player.hasTag(tag))
}
