// main application entry point, coordinates the whole simulation workflow

import {
    renderLayout,
    renderTrayOrders,
    clearTrayOrders,
    renderMultiSegmentRoute,
    renderComparisonRoutes,
    renderStopMarkers,
    renderPickSequence,
    renderMetrics,
    clearMetrics,
    clearPickSequence
} from "./render.js";

import { generateTrayOrders } from "./orders.js";
import { findPathAStar, findPathDijkstra } from "./algorithms.js";
import { calculateRouteMetrics } from "./metrics.js";
import { SMALL_LAYOUT, getLayoutById } from "../data/layouts.js";

// central state object used to track the current simulation
const state = {
    config: null,
    layout: null,
    products: [],
    trayOrders: [],
    trolley: null,
    routeResult: null
};

// initialises the app using the current dropdown values
// this prevents the selected layout and rendered layout getting out of sync after reloads
function init() {
    const layoutSelect = document.getElementById("layoutSelect");
    const scenarioSelect = document.getElementById("scenarioSelect");

    const layoutId = layoutSelect.value;
    const congestionEnabled = scenarioSelect.value === "congested";
    const baseLayout = getLayoutById(layoutId);

    state.layout = congestionEnabled
        ? applyCongestionToLayout(baseLayout)
        : cloneLayout(baseLayout);

    renderLayout(state.layout);
    clearMetrics();
    clearPickSequence();
    wireEventListeners();
}

// connects the buttons and dropdowns to the simulation logic
function wireEventListeners() {
    const generateOrdersBtn = document.getElementById("generateOrdersBtn");
    const computeRouteBtn = document.getElementById("computeRouteBtn");
    const resetBtn = document.getElementById("resetBtn");
    const layoutSelect = document.getElementById("layoutSelect");
    const scenarioSelect = document.getElementById("scenarioSelect");

    // redraws the selected layout whenever layout or scenario changes
    // old orders are cleared so they do not mismatch the new environment
    function refreshDisplayedLayout() {
        const layoutId = layoutSelect.value;
        const congestionEnabled = scenarioSelect.value === "congested";
        const baseLayout = getLayoutById(layoutId);
    
        state.layout = congestionEnabled
            ? applyCongestionToLayout(baseLayout)
            : cloneLayout(baseLayout);
    
        renderLayout(state.layout);
    
        state.trayOrders = [];
        state.routeResult = null;
    
        clearTrayOrders();
        clearMetrics();
        clearPickSequence();
    }

    layoutSelect.addEventListener("change", () => {
        refreshDisplayedLayout();
    });

    scenarioSelect.addEventListener("change", () => {
        refreshDisplayedLayout();
    });

    // generates a new set of tray orders based on the current controls
    generateOrdersBtn.addEventListener("click", () => {
        const layoutId = layoutSelect.value;
        const temperatureClass = document.getElementById("temperatureSelect").value;
        const trayCount = Number(document.getElementById("trayCountInput").value);
        const algorithm = document.getElementById("algorithmSelect").value;
        const congestionEnabled = scenarioSelect.value === "congested";
        const baseLayout = getLayoutById(layoutId);

        state.layout = congestionEnabled
            ? applyCongestionToLayout(baseLayout)
            : cloneLayout(baseLayout);

        state.config = {
            layoutId,
            temperatureClass,
            trayCount,
            algorithm
        };

        renderLayout(state.layout);

        state.trayOrders = generateTrayOrders(layoutId, trayCount, temperatureClass);
        renderTrayOrders(state.trayOrders);
        clearMetrics();
        clearPickSequence();
        state.routeResult = null;
    });

    // computes the route once orders have been generated
    computeRouteBtn.addEventListener("click", () => {
        if (state.trayOrders.length === 0) {
            return;
        }

        const algorithm = document.getElementById("algorithmSelect").value;
        const congestionEnabled = scenarioSelect.value === "congested";
        const layoutId = layoutSelect.value;
        const baseLayout = getLayoutById(layoutId);

        state.layout = congestionEnabled ? applyCongestionToLayout(baseLayout) : cloneLayout(baseLayout);
        renderLayout(state.layout);

        // duplicate product locations are removed before routing
        const uniqueStops = buildUniqueStopsFromTrayOrders(state.trayOrders);

        // stops are ordered using a nearest-neighbour heuristic before pathfinding
        const orderedStops = orderStopsNearestNeighbour(state.layout.depot, uniqueStops);

        // comparison mode runs both algorithms on the same stops for a fair test
        if (algorithm === "compare") {
            const comparisonResults = buildComparisonResults(state.layout, state.trayOrders, orderedStops);
            const comparisonMetrics = buildComparisonMetrics(comparisonResults);

            state.routeResult = {
                algorithm,
                orderedStops,
                comparisonResults,
                metrics: comparisonMetrics
            };

            renderComparisonRoutes(comparisonResults);
            renderStopMarkers(orderedStops);
            renderPickSequence(orderedStops);
            renderMetrics(comparisonMetrics);
            return;
        }

        // normal mode runs only the selected algorithm
        const result = buildSingleAlgorithmResult(state.layout, state.trayOrders, orderedStops, algorithm);

        state.routeResult = {
            algorithm,
            orderedStops,
            pathSegments: result.pathSegments,
            metrics: result.metrics
        };

        renderMultiSegmentRoute(result.pathSegments, { algorithm });
        renderStopMarkers(orderedStops);
        renderPickSequence(orderedStops);
        renderMetrics(result.metrics);
    });

    // clears the current simulation and returns to the default layout
    resetBtn.addEventListener("click", () => {
        state.config = null;
        state.layout = SMALL_LAYOUT;
        state.products = [];
        state.trayOrders = [];
        state.trolley = null;
        state.routeResult = null;

        renderLayout(state.layout);
        clearTrayOrders();
        clearMetrics();
        clearPickSequence();
    });
}

// runs one selected algorithm and measures how long it takes
function buildSingleAlgorithmResult(layout, trayOrders, orderedStops, algorithm) {
    const startTime = performance.now();
    const pathSegments = buildPathSegments(layout, orderedStops, algorithm);
    const endTime = performance.now();
    const computationTimeMs = endTime - startTime;

    const metrics = calculateRouteMetrics(
        layout,
        trayOrders,
        orderedStops,
        pathSegments,
        computationTimeMs
    );

    metrics.algorithmLabel = getAlgorithmLabel(algorithm);

    return {
        algorithm,
        orderedStops,
        pathSegments,
        metrics
    };
}

// runs both algorithms using the same layout, orders, and ordered stops
function buildComparisonResults(layout, trayOrders, orderedStops) {
    return {
        dijkstra: buildSingleAlgorithmResult(layout, trayOrders, orderedStops, "dijkstra"),
        astar: buildSingleAlgorithmResult(layout, trayOrders, orderedStops, "astar")
    };
}

// creates a summary object for the comparison metrics panel
function buildComparisonMetrics(comparisonResults) {
    const orderedResults = [comparisonResults.dijkstra.metrics, comparisonResults.astar.metrics];

    const bestTravelCostMetric = orderedResults.reduce((best, current) => {
        return current.totalTravelCost < best.totalTravelCost ? current : best;
    });

    const fastestComputeMetric = orderedResults.reduce((best, current) => {
        return current.computationTimeMs < best.computationTimeMs ? current : best;
    });

    return {
        comparisonMode: true,
        results: orderedResults,
        bestTravelCostLabel: `${bestTravelCostMetric.algorithmLabel} (${bestTravelCostMetric.totalTravelCost.toFixed(1)})`,
        fastestComputeLabel: `${fastestComputeMetric.algorithmLabel} (${fastestComputeMetric.computationTimeMs.toFixed(2)} ms)`
    };
}

// converts internal algorithm ids into display labels
function getAlgorithmLabel(algorithm) {
    if (algorithm === "dijkstra") {
        return "Dijkstra";
    }

    if (algorithm === "astar") {
        return "A*";
    }

    return "Compare";
}

// creates a safe copy of a layout so the original data is not modified
function cloneLayout(layout) {
    return {
        ...layout,
        depot: { ...layout.depot },
        cells: layout.cells.map((cell) => ({ ...cell }))
    };
}

// helper for generating ranges of congestion coordinates
function range(start, end) {
    const values = [];

    for (let i = start; i <= end; i++) {
        values.push(i);
    }

    return values;
}

// applies higher movement costs to selected walkway cells
// this simulates congested aisles without blocking the path completely
function applyCongestionToLayout(layout) {
    const clonedLayout = cloneLayout(layout);

    const congestionZones =
        layout.id === "large"
            ? [
                {
                    cost: 6,
                    points: [
                        { x: 23, y: 12 }, { x: 23, y: 13 }, { x: 23, y: 14 }, { x: 23, y: 15 },
                        { x: 27, y: 12 }, { x: 27, y: 13 }, { x: 27, y: 14 }, { x: 27, y: 15 }
                    ]
                },
                {
                    cost: 6,
                    points: [
                        { x: 7, y: 2 }, { x: 7, y: 3 }, { x: 7, y: 4 },
                        { x: 8, y: 2 }, { x: 8, y: 3 }, { x: 8, y: 4 }
                    ]
                },
                {
                    cost: 3,
                    points: [
                        ...range(4, 27).map((x) => ({ x, y: 9 })),
                        ...range(4, 27).map((x) => ({ x, y: 10 })),
                        ...range(4, 27).map((x) => ({ x, y: 11 })),
                        { x: 5, y: 10 }, { x: 6, y: 10 }, { x: 7, y: 10 },
                        { x: 24, y: 10 }, { x: 25, y: 10 }, { x: 26, y: 10 },
                        ...range(12, 20).map((y) => ({ x: 25, y })),
                        ...range(12, 20).map((y) => ({ x: 29, y })),
                        ...range(12, 20).map((y) => ({ x: 9, y }))
                    ]
                }
            ]
            : [
                {
                    cost: 5,
                    points: [
                        { x: 9, y: 6 },
                        { x: 9, y: 7 },
                        { x: 9, y: 8 },
                        { x: 9, y: 9 }
                    ]
                }
            ];

    // applies the congestion cost only to valid walkway cells
    congestionZones.forEach((zone) => {
        zone.points.forEach((point) => {
            const cell = clonedLayout.cells.find(
                (cell) => cell.x === point.x && cell.y === point.y
            );

            if (cell && cell.type === "walkway") {
                cell.cost = zone.cost;
            }
        });
    });

    return clonedLayout;
}

// builds one list of unique pick locations from all tray orders
function buildUniqueStopsFromTrayOrders(trayOrders) {
    const stops = [];
    const seen = new Set();

    trayOrders.forEach((tray) => {
        tray.items.forEach((item) => {
            const key = `${item.pickCell.x},${item.pickCell.y}`;

            // prevents the route visiting the same location more than once
            if (!seen.has(key)) {
                seen.add(key);
                stops.push({
                    x: item.pickCell.x,
                    y: item.pickCell.y,
                    locationCode: item.locationCode,
                    productName: item.productName,
                    colour: tray.visual.colour,
                    shape: tray.visual.shape
                });
            }
        });
    });

    return stops;
}

// orders pick locations using a nearest-neighbour heuristic
// this is faster than solving the full tsp problem exactly
function orderStopsNearestNeighbour(depot, stops) {
    const remainingStops = [...stops];
    const orderedStops = [];

    let currentPoint = {
        x: depot.x,
        y: depot.y
    };

    while (remainingStops.length > 0) {
        let nearestIndex = 0;
        let nearestDistance = getManhattanDistance(currentPoint, remainingStops[0]);

        for (let i = 1; i < remainingStops.length; i++) {
            const distance = getManhattanDistance(currentPoint, remainingStops[i]);

            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = i;
            }
        }

        const nearestStop = remainingStops.splice(nearestIndex, 1)[0];
        orderedStops.push(nearestStop);
        currentPoint = nearestStop;
    }

    return orderedStops;
}

// creates path segments between the depot, each pick stop, and back to depot
function buildPathSegments(layout, orderedStops, algorithm) {
    const pathSegments = [];

    if (!orderedStops || orderedStops.length === 0) {
        return pathSegments;
    }

    let currentPoint = layout.depot;

    orderedStops.forEach((stop) => {
        const segment = findPath(layout, currentPoint, stop, algorithm);
        pathSegments.push(segment);
        currentPoint = stop;
    });

    // final segment returns the picker to the depot
    const returnSegment = findPath(layout, currentPoint, layout.depot, algorithm);
    pathSegments.push(returnSegment);

    return pathSegments;
}

// chooses which pathfinding algorithm to run
function findPath(layout, start, goal, algorithm) {
    if (algorithm === "dijkstra") {
        return findPathDijkstra(layout, start, goal);
    }

    return findPathAStar(layout, start, goal);
}

// grid distance used for nearest-neighbour stop ordering
function getManhattanDistance(pointA, pointB) {
    return Math.abs(pointA.x - pointB.x) + Math.abs(pointA.y - pointB.y);
}

init();