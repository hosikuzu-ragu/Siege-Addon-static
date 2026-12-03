import { world } from '@minecraft/server'
import { eventManager } from '@hosikuzu/shared/core/EventManager/stable'
import { messageBuilder } from '../../utils/logger.ts'
import { Teams } from './config.ts'
import { getTeam } from './helper.ts'

eventManager.worldBeforeEvent.on('playerLeave', ev => {
    const { player } = ev
    const team = getTeam(player)
    if (team) {
        world.sendMessage(messageBuilder(`${player.name}`, `Player Left ${Teams[team].teamColor}${Teams[team].displayName}`))
    }
})
