// calculates route and picking performance metrics for the simulation

// timing assumptions used to convert movement + picking into time
const SECONDS_PER_STEP = 1;
const SECONDS_PER_PICK = 8;

// calculates all route metrics for a completed route
export function calculateRouteMetrics(layout, trayOrders, orderedStops, pathSegments, computationTimeMs = 0) {
    const totalItems = getTotalItems(trayOrders); // total quantity picked
    const uniqueStops = orderedStops.length; // number of unique pick locations visited
    const totalSteps = getTotalSteps(pathSegments); // raw movement steps
    const totalTravelCost = getTotalTravelCost(layout, pathSegments); // weighted movement cost (affected by congestion)

    // converts movement + picking into time
    const walkingTimeSeconds = totalTravelCost * SECONDS_PER_STEP;
    const pickingTimeSeconds = totalItems * SECONDS_PER_PICK;
    const totalTimeSeconds = walkingTimeSeconds + pickingTimeSeconds;

    // calculates pick efficiency (items per hour)
    const pickRateItemsPerHour =
        totalTimeSeconds > 0 ? (totalItems / totalTimeSeconds) * 3600 : 0;

    return {
        totalItems,
        uniqueStops,
        totalSteps,
        totalTravelCost,
        walkingTimeSeconds,
        pickingTimeSeconds,
        totalTimeSeconds,
        pickRateItemsPerHour,
        pickRateBand: getPickRateBand(pickRateItemsPerHour), // used for UI colour coding
        computationTimeMs // used to compare algorithm performance
    };
}

// totals all tray item quantities across all trays
function getTotalItems(trayOrders) {
    return trayOrders.reduce((trayTotal, tray) => {
        const trayItemCount = tray.items.reduce((itemTotal, item) => {
            return itemTotal + item.quantity;
        }, 0);

        return trayTotal + trayItemCount;
    }, 0);
}

// counts number of steps taken across all route segments
// subtracts 1 because movement is between points, not including the starting cell
function getTotalSteps(pathSegments) {
    return pathSegments.reduce((total, segment) => {
        if (!segment || segment.length === 0) {
            return total;
        }

        return total + (segment.length - 1);
    }, 0);
}

// sums movement cost across the entire route
// uses weighted cost so congested cells increase total travel time
function getTotalTravelCost(layout, pathSegments) {
    return pathSegments.reduce((total, segment) => {
        if (!segment || segment.length < 2) {
            return total;
        }

        // skip first point as it is the starting position
        for (let i = 1; i < segment.length; i++) {
            const point = segment[i];
            const cell = layout.cells.find((cell) => cell.x === point.x && cell.y === point.y);

            // default cost is 1 unless congestion has increased it
            total += cell?.cost ?? 1;
        }

        return total;
    }, 0);
}

// assigns a performance band based on pick rate
// used for visual feedback in the UI
function getPickRateBand(pickRate) {
    if (pickRate < 170) {
        return "red";
    }

    if (pickRate <= 184) {
        return "orange";
    }

    if (pickRate <= 190) {
        return "green";
    }

    return "blue";
}