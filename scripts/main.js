// node_modules/@hosikuzu/shared/src/core/EventManager/EventRegistry.ts
var EventRegistry = class {
  constructor(signals) {
    this.signals = signals;
  }
  signals;
  id = 0;
  events = /* @__PURE__ */ new Map();
  /** 本物のAPIに渡したコールバックを保持（unsubscribe用） */
  subscriptions = /* @__PURE__ */ new Map();
  on(eventName, callback, options = {}) {
    const handler = {
      id: ++this.id,
      priority: options.priority ?? 0,
      callback
    };
    let list = this.events.get(eventName);
    if (!list) {
      list = [];
      this.events.set(eventName, list);
    }
    list.push(handler);
    list.sort((a, b) => b.priority - a.priority);
    if (!this.subscriptions.has(eventName)) {
      const signal = this.signals[eventName];
      if (signal) {
        const wrapperCallback = (event) => this.emit(eventName, event);
        signal.subscribe(wrapperCallback);
        this.subscriptions.set(eventName, wrapperCallback);
      } else {
        console.error(`${String(eventName)} is undefined`);
      }
    }
    return handler.id;
  }
  emit(eventName, event) {
    const list = this.events.get(eventName);
    if (!list) return;
    for (const handler of [...list]) {
      try {
        handler.callback(event);
      } catch (e) {
        console.error(e);
      }
    }
  }
  off(handlerId) {
    for (const [eventName, list] of this.events.entries()) {
      const index = list.findIndex((h) => h.id === handlerId);
      if (index !== -1) {
        list.splice(index, 1);
        if (list.length === 0) {
          this.events.delete(eventName);
          const wrapperCallback = this.subscriptions.get(eventName);
          const signal = this.signals[eventName];
          if (signal && wrapperCallback) {
            signal.unsubscribe(wrapperCallback);
          }
          this.subscriptions.delete(eventName);
        }
        return;
      }
    }
  }
};

// node_modules/@hosikuzu/shared/src/core/EventManager/factory.ts
function createEventManager(signals) {
  return {
    worldBeforeEvent: new EventRegistry(signals.worldBefore),
    worldAfterEvent: new EventRegistry(signals.worldAfter),
    systemBeforeEvent: new EventRegistry(signals.systemBefore),
    systemAfterEvent: new EventRegistry(signals.systemAfter)
  };
}

// node_modules/@hosikuzu/shared/src/core/EventManager/generated/stable-2.12.0/signals.ts
import { system, world } from "@minecraft/server";
var WorldBeforeEventSignals = {
  effectAdd: world.beforeEvents.effectAdd,
  entityHeal: world.beforeEvents.entityHeal,
  entityHurt: world.beforeEvents.entityHurt,
  entityItemPickup: world.beforeEvents.entityItemPickup,
  entityRemove: world.beforeEvents.entityRemove,
  entityTamed: world.beforeEvents.entityTamed,
  explosion: world.beforeEvents.explosion,
  itemUse: world.beforeEvents.itemUse,
  playerBreakBlock: world.beforeEvents.playerBreakBlock,
  playerGameModeChange: world.beforeEvents.playerGameModeChange,
  playerInteractWithBlock: world.beforeEvents.playerInteractWithBlock,
  playerInteractWithEntity: world.beforeEvents.playerInteractWithEntity,
  playerLeave: world.beforeEvents.playerLeave,
  weatherChange: world.beforeEvents.weatherChange,
  worldClockOnRestart: world.beforeEvents.worldClockOnRestart
};
var WorldAfterEventSignals = {
  blockContainerClosed: world.afterEvents.blockContainerClosed,
  blockContainerOpened: world.afterEvents.blockContainerOpened,
  blockExplode: world.afterEvents.blockExplode,
  buttonPush: world.afterEvents.buttonPush,
  dataDrivenEntityTrigger: world.afterEvents.dataDrivenEntityTrigger,
  effectAdd: world.afterEvents.effectAdd,
  entityContainerClosed: world.afterEvents.entityContainerClosed,
  entityContainerOpened: world.afterEvents.entityContainerOpened,
  entityDie: world.afterEvents.entityDie,
  entityHeal: world.afterEvents.entityHeal,
  entityHealthChanged: world.afterEvents.entityHealthChanged,
  entityHitBlock: world.afterEvents.entityHitBlock,
  entityHitEntity: world.afterEvents.entityHitEntity,
  entityHurt: world.afterEvents.entityHurt,
  entityItemDrop: world.afterEvents.entityItemDrop,
  entityItemPickup: world.afterEvents.entityItemPickup,
  entityLoad: world.afterEvents.entityLoad,
  entityRemove: world.afterEvents.entityRemove,
  entitySpawn: world.afterEvents.entitySpawn,
  entityStartSneaking: world.afterEvents.entityStartSneaking,
  entityStopSneaking: world.afterEvents.entityStopSneaking,
  entityTamed: world.afterEvents.entityTamed,
  entityUpgrade: world.afterEvents.entityUpgrade,
  explosion: world.afterEvents.explosion,
  gameRuleChange: world.afterEvents.gameRuleChange,
  itemCompleteUse: world.afterEvents.itemCompleteUse,
  itemReleaseUse: world.afterEvents.itemReleaseUse,
  itemStartUse: world.afterEvents.itemStartUse,
  itemStartUseOn: world.afterEvents.itemStartUseOn,
  itemStopUse: world.afterEvents.itemStopUse,
  itemStopUseOn: world.afterEvents.itemStopUseOn,
  itemUse: world.afterEvents.itemUse,
  leverAction: world.afterEvents.leverAction,
  pistonActivate: world.afterEvents.pistonActivate,
  playerBreakBlock: world.afterEvents.playerBreakBlock,
  playerButtonInput: world.afterEvents.playerButtonInput,
  playerCancelBreakingBlock: world.afterEvents.playerCancelBreakingBlock,
  playerCraftRecipe: world.afterEvents.playerCraftRecipe,
  playerCursorItemGrab: world.afterEvents.playerCursorItemGrab,
  playerCursorItemRelease: world.afterEvents.playerCursorItemRelease,
  playerDimensionChange: world.afterEvents.playerDimensionChange,
  playerEmote: world.afterEvents.playerEmote,
  playerGameModeChange: world.afterEvents.playerGameModeChange,
  playerHotbarSelectedSlotChange: world.afterEvents.playerHotbarSelectedSlotChange,
  playerInputModeChange: world.afterEvents.playerInputModeChange,
  playerInputPermissionCategoryChange: world.afterEvents.playerInputPermissionCategoryChange,
  playerInteractWithBlock: world.afterEvents.playerInteractWithBlock,
  playerInteractWithEntity: world.afterEvents.playerInteractWithEntity,
  playerInventoryItemChange: world.afterEvents.playerInventoryItemChange,
  playerJoin: world.afterEvents.playerJoin,
  playerLeave: world.afterEvents.playerLeave,
  playerPlaceBlock: world.afterEvents.playerPlaceBlock,
  playerSpawn: world.afterEvents.playerSpawn,
  playerStartBreakingBlock: world.afterEvents.playerStartBreakingBlock,
  playerSwingStart: world.afterEvents.playerSwingStart,
  pressurePlatePop: world.afterEvents.pressurePlatePop,
  pressurePlatePush: world.afterEvents.pressurePlatePush,
  projectileHitBlock: world.afterEvents.projectileHitBlock,
  projectileHitEntity: world.afterEvents.projectileHitEntity,
  soundCompleted: world.afterEvents.soundCompleted,
  targetBlockHit: world.afterEvents.targetBlockHit,
  tripWireTrip: world.afterEvents.tripWireTrip,
  weatherChange: world.afterEvents.weatherChange,
  worldClockOnPaused: world.afterEvents.worldClockOnPaused,
  worldClockOnResumed: world.afterEvents.worldClockOnResumed,
  worldClockOnTimeMarker: world.afterEvents.worldClockOnTimeMarker,
  worldClockOnTimeModified: world.afterEvents.worldClockOnTimeModified,
  worldLoad: world.afterEvents.worldLoad
};
var SystemBeforeEventSignals = {
  shutdown: system.beforeEvents.shutdown,
  startup: system.beforeEvents.startup
};
var SystemAfterEventSignals = {
  scriptEventReceive: system.afterEvents.scriptEventReceive
};
var EventSignals = {
  WorldBeforeEventSignals,
  WorldAfterEventSignals,
  SystemBeforeEventSignals,
  SystemAfterEventSignals
};

// node_modules/@hosikuzu/shared/src/core/EventManager/stable.ts
var eventManager = createEventManager({
  worldBefore: EventSignals.WorldBeforeEventSignals,
  worldAfter: EventSignals.WorldAfterEventSignals,
  systemBefore: EventSignals.SystemBeforeEventSignals,
  systemAfter: EventSignals.SystemAfterEventSignals
});

// src/globalConfig/globalConfig.ts
var globalConfig_default = {
  logPrefix: "[\xA7eSIEGE-S\xA7r]"
};
var PACK_CONFIG = {
  version: [4, 0, 1],
  lastEdited: 20261113
};
var COMMAND_DIMENSION_ID = "siege-s:cmd";
var exclusionTagList = [
  "except",
  "op"
];

// src/modules/adminTools/registerCMDDimension.ts
eventManager.systemBeforeEvent.on("startup", (ev) => {
  ev.dimensionRegistry.registerCustomDimension(COMMAND_DIMENSION_ID);
});

// src/modules/adminTools/commands.ts
import { CommandPermissionLevel, Player, system as system4, world as world2 } from "@minecraft/server";

// node_modules/@hosikuzu/shared/src/core/CustomCommandManager/config.ts
var CustomCommandConfig = {
  // pack 側が setCustomCommandNameSpace() で設定するまで空。
  // 未設定のままコマンドを組み立てると名前が ":コマンド名" になってしまうので、
  // パックのエントリ冒頭で必ず設定すること。
  NAME_SPACE: "",
  defaultSettings: {
    cheatsRequired: true
  }
};
function setCustomCommandNameSpace(nameSpace) {
  CustomCommandConfig.NAME_SPACE = nameSpace;
}

// node_modules/@hosikuzu/shared/src/core/CustomCommandManager/main.ts
import {
  CustomCommandParamType,
  CustomCommandStatus,
  system as system2
} from "@minecraft/server";
var config = CustomCommandConfig;
var CustomCommandLoaders = [];
system2.beforeEvents.startup.subscribe((ev) => {
  for (const loader of CustomCommandLoaders) {
    loader(ev);
  }
});
var CustomCommandBuilder = class {
  static success(message) {
    return { message, status: CustomCommandStatus.Success };
  }
  static failure(message) {
    return { message, status: CustomCommandStatus.Failure };
  }
  name;
  description;
  permissionLevel;
  cheatsRequired;
  #mandatoryParameters;
  #optionalParameters;
  #CCenums;
  #handler;
  constructor() {
    this.name = void 0;
    this.description = void 0;
    this.permissionLevel = void 0;
    this.cheatsRequired = config.defaultSettings.cheatsRequired;
    this.#mandatoryParameters = [];
    this.#optionalParameters = [];
    this.#CCenums = [];
    this.#handler = null;
  }
  /**
   * Prepends the namespace to a given name and converts it to lower case.
   */
  #getNamespacedName(name) {
    return `${config.NAME_SPACE}:${name.toLowerCase()}`;
  }
  /**
   * Adds a command parameter, ensuring that mandatory parameters are not added after optional ones.
   */
  #addParameter(customCommandParameter, isOptional) {
    if (isOptional) {
      this.#optionalParameters.push(customCommandParameter);
      return;
    }
    if (this.#optionalParameters.length > 0) {
      throw new Error(
        "You cannot add a mandatory parameter after adding an optional parameter."
      );
    }
    this.#mandatoryParameters.push(customCommandParameter);
  }
  /**
   * Creates a parameter object and adds it to the command.
   */
  #createAndAddParameter(name, type, isOptional) {
    this.#addParameter(
      {
        name: this.#getNamespacedName(name),
        type
      },
      isOptional
    );
  }
  /** @deprecated */
  details(customCommandDetails) {
    this.name = this.#getNamespacedName(customCommandDetails.name);
    this.description = customCommandDetails.description;
    this.permissionLevel = customCommandDetails.permissionLevel;
    if (customCommandDetails.cheatsRequired !== void 0)
      this.cheatsRequired = customCommandDetails.cheatsRequired;
    return this;
  }
  setName(name) {
    this.name = this.#getNamespacedName(name);
    return this;
  }
  setDescription(contents) {
    this.description = contents;
    return this;
  }
  setPermissionLevel(permissionLevel) {
    this.permissionLevel = permissionLevel;
    return this;
  }
  setCheatsRequired(cheatsRequired) {
    this.cheatsRequired = cheatsRequired;
  }
  // ------parameters------
  blockType(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.BlockType,
      isOptional
    );
    return this;
  }
  boolean(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.Boolean,
      isOptional
    );
    return this;
  }
  entitySelector(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.EntitySelector,
      isOptional
    );
    return this;
  }
  entityType(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.EntityType,
      isOptional
    );
    return this;
  }
  enum(name, values, isOptional = false) {
    const namespacedName = this.#getNamespacedName(name);
    this.#addParameter(
      {
        name: namespacedName,
        type: CustomCommandParamType.Enum
      },
      isOptional
    );
    this.#CCenums.push({
      name: namespacedName,
      values
    });
    return this;
  }
  float(name, isOptional = false) {
    this.#createAndAddParameter(name, CustomCommandParamType.Float, isOptional);
    return this;
  }
  integer(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.Integer,
      isOptional
    );
    return this;
  }
  itemtype(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.ItemType,
      isOptional
    );
    return this;
  }
  location(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.Location,
      isOptional
    );
    return this;
  }
  playerSelector(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.PlayerSelector,
      isOptional
    );
    return this;
  }
  string(name, isOptional = false) {
    this.#createAndAddParameter(
      name,
      CustomCommandParamType.String,
      isOptional
    );
    return this;
  }
  // ------handler------
  handler(handler) {
    this.#handler = handler;
    return this;
  }
  register() {
    const loader = (ev) => {
      const customCommandRegistry = ev.customCommandRegistry;
      for (const CCenum of this.#CCenums) {
        customCommandRegistry.registerEnum(CCenum.name, CCenum.values);
      }
      if (this.name !== void 0 && this.description !== void 0 && this.permissionLevel !== void 0) {
        const customCommand = {
          name: this.name,
          description: this.description,
          permissionLevel: this.permissionLevel,
          cheatsRequired: this.cheatsRequired,
          mandatoryParameters: this.#mandatoryParameters,
          optionalParameters: this.#optionalParameters
        };
        if (this.#handler) {
          customCommandRegistry.registerCommand(customCommand, this.#handler);
        } else {
          throw new Error("The handler is undefined.");
        }
      } else {
        throw new Error(
          `The parameters name, description, or permissionLevel is missing.
name:${this.name}, description:${this.description}, permissionLevel:${this.permissionLevel}`
        );
      }
    };
    CustomCommandLoaders.push(loader);
  }
};

// node_modules/@hosikuzu/shared/src/core/CustomCommandManager/manager.ts
import {
  CustomCommandParamType as CustomCommandParamType2,
  CustomCommandStatus as CustomCommandStatus2,
  system as system3
} from "@minecraft/server";
var CustomCommandLoaders2 = [];
system3.beforeEvents.startup.subscribe((ev) => {
  for (const loader of CustomCommandLoaders2) {
    loader(ev);
  }
});

// src/modules/adminTools/commands.ts
setCustomCommandNameSpace("siege-s");
var SITES = {
  "respawn": {
    coordinate: { x: 4.5, y: -45, z: 60.5 },
    dimensionId: "overworld"
  },
  "cmd": {
    coordinate: { x: 0, y: 10, z: 0 },
    dimensionId: "siege-s:cmd"
  }
};
new CustomCommandBuilder().details({
  name: "warp",
  description: "warp",
  permissionLevel: CommandPermissionLevel.Admin
}).enum("site", Object.keys(SITES)).handler((origin, siteType) => {
  if (origin.sourceEntity instanceof Player) {
    const player = origin.sourceEntity;
    const site = SITES[siteType];
    system4.run(() => {
      player.teleport(site.coordinate, { dimension: world2.getDimension(site.dimensionId) });
    });
  }
}).register();

// src/modules/Notifications/main.ts
import { world as world3 } from "@minecraft/server";

// src/utils/logger.ts
var LOG_PREFIX = globalConfig_default.logPrefix;
var messageBuilder = (content, sender = "SYSTEM") => {
  return `\xA7e${sender} \xA7f| \xA7r${content}`;
};

// src/modules/Notifications/main.ts
var loadMessage = messageBuilder(`Loaded S.A.S. ${PACK_CONFIG.version.join(".")}`);
console.log(loadMessage);
eventManager.worldAfterEvent.on("worldLoad", () => {
  world3.sendMessage(loadMessage);
});

// src/modules/Restrictions/blockRestriction/main.ts
import { GameMode } from "@minecraft/server";

// src/modules/Restrictions/helper.ts
import { EntityComponentTypes, EquipmentSlot } from "@minecraft/server";

// src/utils/AreaClass.ts
import { system as system5, world as world4 } from "@minecraft/server";
var Area = class {
  pos1;
  pos2;
  // コンストラクタ内の system.run で非同期に設定される（元の JS と同じ挙動）
  dimension;
  constructor(pos1, pos2, dimensionId = "minecraft:overworld") {
    this.pos1 = {
      x: Math.min(pos1.x, pos2.x),
      y: Math.min(pos1.y, pos2.y),
      z: Math.min(pos1.z, pos2.z)
    };
    this.pos2 = {
      x: Math.max(pos1.x, pos2.x),
      y: Math.max(pos1.y, pos2.y),
      z: Math.max(pos1.z, pos2.z)
    };
    system5.run(() => {
      this.dimension = world4.getDimension(dimensionId);
    });
  }
  in(location, dimension) {
    if (this.pos1.x <= location.x && location.x <= this.pos2.x && (this.pos1.y <= location.y && location.y <= this.pos2.y) && (this.pos1.z <= location.z && location.z <= this.pos2.z) && dimension === this.dimension) return true;
    return false;
  }
};

// src/modules/Restrictions/config.ts
var commandArea = new Area(
  { x: -16, y: -64, z: -16 },
  { x: 16, y: 320, z: 16 },
  COMMAND_DIMENSION_ID
);
var siegeFieldArea = new Area(
  { x: 20, y: -51, z: -5 },
  { x: 70.9, y: -21.1, z: 105.9 },
  "overworld"
);
var allowedEntities = [
  { nameTag: void 0, typeId: "minecraft:item" },
  { nameTag: void 0, typeId: "minecraft:falling_block" },
  { nameTag: "mato", typeId: "minecraft:armor_stand" },
  { nameTag: void 0, typeId: "minecraft:arrow" }
];
var allowedInteractBlockSuffix = [
  "fence_gate",
  "door",
  "trapdoor"
];
var banItemSuffixList = [
  "iron_door",
  "iron_trapdoor",
  "slime",
  "honey_block",
  "trident",
  "fishing_rod",
  "snowball",
  "wind_charge",
  "wind_charge",
  "map",
  "goat_horn",
  "bundle",
  "experience_bottle",
  "potion",
  "ominous_bottle",
  "bed",
  "cushion",
  "campfire",
  "bucket",
  "ender_pearl",
  "end_crystal",
  "boat",
  "raft",
  "minecart",
  "redstone_torch",
  "button",
  "tripwire_hook",
  "pressure_plate",
  "observer",
  "hopper",
  "target",
  "chorus_fruit",
  "spawn_egg",
  "sculk_sensor",
  "sculk_shrieker"
];

// src/modules/Restrictions/helper.ts
var isAllowedInteractBlock = (block) => {
  return allowedInteractBlockSuffix.some((suffix) => block.typeId.endsWith(suffix));
};
var clearMainHandItem = (player) => {
  return player.getComponent(EntityComponentTypes.Equippable)?.setEquipment(EquipmentSlot.Mainhand, void 0);
};
var isAllowedEntity = (entity) => {
  try {
    return allowedEntities.some((o) => (o.nameTag ? entity.nameTag === o.nameTag : true) && entity.typeId === o.typeId);
  } catch (e) {
  }
};
var isBannedItem = (itemStack) => {
  return banItemSuffixList.some((suffix) => itemStack.typeId.endsWith(suffix));
};

// src/utils/hasExcludePlayer.ts
var hasExclusionTag = (player) => {
  return exclusionTagList.some((tag) => player.hasTag(tag));
};

// src/modules/Restrictions/blockRestriction/main.ts
eventManager.worldBeforeEvent.on("playerInteractWithBlock", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  if (isAllowedInteractBlock(ev.block)) return;
  if (ev.player.getGameMode() !== GameMode.Creative) {
    ev.cancel = true;
  }
});

// src/modules/Restrictions/effectByArea/main.ts
import { world as world5 } from "@minecraft/server";

// node_modules/@hosikuzu/shared/src/core/Scheduler/main.ts
import { system as system6 } from "@minecraft/server";
var nextId = 0;
var TaskScheduler = class _TaskScheduler {
  static tasks = /* @__PURE__ */ new Map();
  /**
   * タスクを登録する
   * @param callback 実行するコールバック
   * @param interval tick間隔（デフォルト 1）
   * @returns タスクID
   */
  static register(callback, interval = 1) {
    const task = {
      id: ++nextId,
      callback
    };
    if (!_TaskScheduler.tasks.has(interval)) {
      _TaskScheduler.tasks.set(interval, []);
    }
    _TaskScheduler.tasks.get(interval)?.push(task);
    return nextId;
  }
  /**
   * タスクを削除する
   * @param id タスクID
   */
  static delete(id) {
    for (const list of _TaskScheduler.tasks.values()) {
      const index = list.findIndex((t) => t.id === id);
      if (index !== -1) {
        list.splice(index, 1);
        return;
      }
    }
  }
};
system6.runInterval(() => {
  for (const [interval, tasks] of TaskScheduler.tasks) {
    if (system6.currentTick % interval !== 0) continue;
    for (const task of tasks) {
      try {
        task.callback();
      } catch (e) {
        console.error(`[TaskScheduler] Task ${task.id} failed:`, e);
      }
    }
  }
});

// src/modules/Restrictions/effectByArea/main.ts
TaskScheduler.register(() => {
  world5.getAllPlayers().forEach((p) => {
    if (!siegeFieldArea.in(p.location, p.dimension)) {
      p.addEffect("saturation", 1, { amplifier: 255, showParticles: false });
      p.addEffect("instant_health", 1, { amplifier: 255, showParticles: false });
    }
  });
});

// src/modules/Restrictions/entityRestriction/main.ts
eventManager.worldBeforeEvent.on("playerInteractWithEntity", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  ev.cancel = true;
});
eventManager.worldAfterEvent.on("entitySpawn", (ev) => {
  if (isAllowedEntity(ev.entity)) return;
  ev.entity.remove();
});

// src/modules/Restrictions/itemRestriction/main.ts
import { EntityComponentTypes as EntityComponentTypes2, ItemStack } from "@minecraft/server";
eventManager.worldAfterEvent.on("playerHotbarSelectedSlotChange", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  if (ev.itemStack && isBannedItem(ev.itemStack)) clearMainHandItem(ev.player);
});
eventManager.worldAfterEvent.on("playerInventoryItemChange", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  if (ev.itemStack && isBannedItem(ev.itemStack)) {
    const container = ev.player.getComponent(EntityComponentTypes2.Inventory)?.container;
    if (!container) return;
    container.setItem(ev.slot, new ItemStack("minecraft:air"));
  }
});
eventManager.worldBeforeEvent.on("itemUse", (ev) => {
  if (hasExclusionTag(ev.source)) return;
  if (isBannedItem(ev.itemStack)) ev.cancel = true;
});

// src/modules/Restrictions/preventDimensionChange/main.ts
import { world as world6 } from "@minecraft/server";
eventManager.worldAfterEvent.on("playerDimensionChange", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  if (ev.fromDimension === world6.getDimension("overworld")) {
    ev.player.teleport(ev.fromLocation, { dimension: ev.fromDimension });
  }
});

// src/modules/Restrictions/preventExplosion/main.ts
eventManager.worldBeforeEvent.on("explosion", (ev) => {
  ev.setImpactedBlocks([]);
});

// src/modules/Restrictions/restrictionByArea/main.ts
import { Direction } from "@minecraft/server";
eventManager.worldBeforeEvent.on("playerBreakBlock", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  if (!siegeFieldArea.in(ev.block.location, ev.dimension)) {
    ev.cancel = true;
  }
});
eventManager.worldBeforeEvent.on("playerInteractWithBlock", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  const checkLocation = ev.block.location;
  switch (ev.blockFace) {
    case Direction.Down:
      checkLocation.y -= 1;
      break;
    case Direction.Up:
      checkLocation.y += 1;
      break;
    case Direction.East:
      checkLocation.x += 1;
      break;
    case Direction.North:
      checkLocation.z -= 1;
      break;
    case Direction.South:
      checkLocation.z += 1;
      break;
    case Direction.West:
      checkLocation.x -= 1;
      break;
  }
  if (!siegeFieldArea.in(
    checkLocation,
    ev.block.dimension
  )) {
    ev.cancel = true;
  }
});
eventManager.worldAfterEvent.on("playerPlaceBlock", (ev) => {
  if (hasExclusionTag(ev.player)) return;
  if (!siegeFieldArea.in(ev.block.location, ev.dimension)) {
    ev.block.setType("minecraft:air");
  }
});

// src/modules/Team/nameTagUpdate.ts
import { world as world7 } from "@minecraft/server";

// src/modules/Team/config.ts
var Teams = {
  "aqua": { teamColor: "\xA7b", displayName: "BLUE" },
  "red": { teamColor: "\xA7c", displayName: "RED" },
  "gold": { teamColor: "\xA76", displayName: "GOLD" }
};

// src/modules/Team/helper.ts
var getTeam = (player) => {
  return Object.keys(Teams).find((tag) => player.hasTag(tag));
};

// src/modules/Team/nameTagUpdate.ts
TaskScheduler.register(() => {
  world7.getPlayers().forEach((player) => {
    const team = getTeam(player);
    if (team === void 0) {
      player.nameTag = player.name;
    } else {
      player.nameTag = Teams[team].teamColor + player.name;
    }
  });
});

// src/modules/Team/notifications.ts
import { world as world8 } from "@minecraft/server";
eventManager.worldBeforeEvent.on("playerLeave", (ev) => {
  const { player } = ev;
  const team = getTeam(player);
  if (team) {
    world8.sendMessage(messageBuilder(`${player.name}`, `Player Left ${Teams[team].teamColor}${Teams[team].displayName}`));
  }
});
