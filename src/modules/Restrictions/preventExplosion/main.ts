import { eventManager } from "@hosikuzu/shared/core/EventManager/stable"

eventManager.worldBeforeEvent.on("explosion", (ev) => {
    ev.setImpactedBlocks([])
})
