// @ts-check

import { world } from "@minecraft/server";
import { eventManager } from "../../core/EventManager/main.js";
import { PACK_CONFIG } from "../../globalConfig/globalConfig.js";
import { messageBuilder } from "../../utils/logger.js";

const loadMessage = messageBuilder(`Loaded S.A.S. ${PACK_CONFIG.version.join('.')}`)
console.log(loadMessage)
eventManager.worldAfterEvent.on('worldLoad', () => {
    world.sendMessage(loadMessage)
})