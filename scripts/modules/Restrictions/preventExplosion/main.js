// @ts-check

import { eventManager } from "../../../core/EventManager/main.js"

eventManager.worldBeforeEvent.on("explosion", (ev) => {
    ev.setImpactedBlocks([])
})
