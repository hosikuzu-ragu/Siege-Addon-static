// @ts-check

import { CommandPermissionLevel, CustomCommandStatus, Player, world } from "@minecraft/server";
import { CustomCommandBuilder } from "../../core/CustomCommandManager/main.js";
import { hasExclusionTag } from "../../utils/hasExcludePlayer.js";
import { getTeam } from "./helper.js";
import { Teams } from "./config.js";

new CustomCommandBuilder()
    .details({
        name: 't',
        description: 'チームチャットへメッセージを送信',
        permissionLevel: CommandPermissionLevel.Any
    })
    .string('message')
    .handler((origin, message) => {
        if (origin.sourceEntity instanceof Player) {
            const player = origin.sourceEntity
            const team = getTeam(player)
            if (team === undefined) return { message: "§cYou don't belong to any team", status: CustomCommandStatus.Failure }
            message = `${Teams[team].teamColor}<${player.name}> §r${message}`
            world.getAllPlayers().forEach(p => {
                if (hasExclusionTag(p) || p.hasTag(team)) {
                    p.sendMessage(message)
                }
            })
        }
    })