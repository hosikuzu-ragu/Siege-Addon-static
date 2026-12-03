export interface TeamData {
    teamColor: string
    displayName: string
}

export const Teams: Record<string, TeamData> = {
    "aqua": { teamColor: "§b", displayName: "BLUE" },
    "red": { teamColor: "§c", displayName: "RED" },
    "gold": { teamColor: "§6", displayName: "GOLD" },
}
