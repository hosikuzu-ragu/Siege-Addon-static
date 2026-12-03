// @ts-check

import { world } from '@minecraft/server'
import { eventManager } from '../../core/EventManager/main.js'
import { messageBuilder } from '../../utils/logger.js'
import { Teams } from './config.js'
import { getTeam } from './helper.js'

eventManager.worldBeforeEvent.on('playerLeave', ev => {
    const { player } = ev
    const team = getTeam(player)
    if (team) {
        world.sendMessage(messageBuilder(`${player.name}`, `Player Left ${Teams[team].teamColor}${Teams[team].displayName}`))
    }
})
