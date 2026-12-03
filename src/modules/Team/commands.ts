import { CommandPermissionLevel, CustomCommandStatus, Player, world } from "@minecraft/server";
import { CustomCommandBuilder, setCustomCommandNameSpace } from "@hosikuzu/shared/core/CustomCommandManager";
import { hasExclusionTag } from "../../utils/hasExcludePlayer.ts";
import { getTeam } from "./helper.ts";
import { Teams } from "./config.ts";

// 名前空間は元の pack 内 config.js の値（'siege-s'）を shared の
// CustomCommandManager へ渡す。コマンド組み立てより前に設定すること。
setCustomCommandNameSpace("siege-s");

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
