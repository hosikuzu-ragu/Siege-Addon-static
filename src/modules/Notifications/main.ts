import { world } from "@minecraft/server";
import { eventManager } from "@hosikuzu/shared/core/EventManager/stable";
import { PACK_CONFIG } from "../../globalConfig/globalConfig.ts";
import { messageBuilder } from "../../utils/logger.ts";

const loadMessage = messageBuilder(`Loaded S.A.S. ${PACK_CONFIG.version.join('.')}`)
console.log(loadMessage)
eventManager.worldAfterEvent.on('worldLoad', () => {
    world.sendMessage(loadMessage)
})
