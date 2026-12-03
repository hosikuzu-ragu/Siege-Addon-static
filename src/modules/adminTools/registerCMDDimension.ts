import { eventManager } from "@hosikuzu/shared/core/EventManager/stable"
import { COMMAND_DIMENSION_ID } from "../../globalConfig/globalConfig.ts"

eventManager.systemBeforeEvent.on("startup", (ev) => {
    ev.dimensionRegistry.registerCustomDimension(COMMAND_DIMENSION_ID)
})
