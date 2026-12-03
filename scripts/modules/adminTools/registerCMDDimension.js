// @ts-check

import { eventManager } from "../../core/EventManager/main.js"
import { COMMAND_DIMENSION_ID } from "../../globalConfig/globalConfig.js"

eventManager.systemBeforeEvent.on("startup", (ev) => {
    ev.dimensionRegistry.registerCustomDimension(COMMAND_DIMENSION_ID)
})