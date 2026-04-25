// fixed visual identity for each tray
// tray number should always map to the same colour/shape
export const TRAY_VISUALS = [
    { trayNumber: 1, colour: "red", shape: "triangle", label: "Tray 1" },
    { trayNumber: 2, colour: "green", shape: "square", label: "Tray 2" },
    { trayNumber: 3, colour: "yellow", shape: "circle", label: "Tray 3" },
    { trayNumber: 4, colour: "blue", shape: "diamond", label: "Tray 4" },
    { trayNumber: 5, colour: "purple", shape: "hexagon", label: "Tray 5" },
    { trayNumber: 6, colour: "orange", shape: "star", label: "Tray 6" }
];

// pathfinding traversal costs
// normal walkable cells are cheap
// congested cells are more expensive
export const COSTS = {
    normal: 1,
    congested: 3
};

// pick-rate threshold bands used in the metrics panel
export const PICK_RATE_BANDS = {
    redMax: 169,
    orangeMax: 184,
    greenMax: 190
};

// timing assumptions used to estimate performance
export const TIMING = {
    secondsPerStep: 1.0,
    secondsPerPick: 8.0
};