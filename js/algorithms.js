// implements pathfinding algorithms for the supermarket grid
// avoiding shelf cells and moving only up, down, left and right.

// a*
export function findPathAStar(layout, start, goal) {
    const openSet = []; // cells still waiting to be checked
    const closedSet = new Set(); // cells already checked

    const cameFrom = new Map(); // stores the previous cell for each cell in the path
    const gScore = new Map(); // actual cost from the start to this cell
    const fScore = new Map(); // estimated total cost from start to goal through this cell

    const startKey = getPointKey(start);
    const goalKey = getPointKey(goal);

    // start begins with no movement cost
    openSet.push(start);
    gScore.set(startKey, 0);

    // a* starts by estimating distance from start to goal using manhattan distance
    fScore.set(startKey, getManhattanDistance(start, goal));

    while (openSet.length > 0) {
        // chooses the cell with the lowest estimated total cost
        const currentIndex = getLowestScoreIndex(openSet, fScore);
        const current = openSet[currentIndex];
        const currentKey = getPointKey(current);

        // if the goal has been reached, rebuild and return the path
        if (currentKey === goalKey) {
            return reconstructPath(cameFrom, current);
        }

        // move current cell from open to closed
        openSet.splice(currentIndex, 1);
        closedSet.add(currentKey);

        const neighbours = getWalkableNeighbours(layout, current);

        neighbours.forEach((neighbour) => {
            const neighbourKey = getPointKey(neighbour);

            // ignore neighbours that have already been fully checked
            if (closedSet.has(neighbourKey)) {
                return;
            }

            // movement cost can increase if the cell is congested
            const moveCost = getTraversalCost(layout, neighbour);

            // cost from start to this neighbour through the current cell
            const tentativeGScore = (gScore.get(currentKey) ?? Infinity) + moveCost;
            const existingGScore = gScore.get(neighbourKey) ?? Infinity;

            // only update the neighbour if this path is cheaper than the previous one
            if (tentativeGScore < existingGScore) {
                cameFrom.set(neighbourKey, current);
                gScore.set(neighbourKey, tentativeGScore);

                // estimated total = actual cost so far + heuristic estimate to goal
                const estimatedTotal = tentativeGScore + getManhattanDistance(neighbour, goal);
                fScore.set(neighbourKey, estimatedTotal);

                // add neighbour to be checked if it is not already waiting
                if (!openSet.some((point) => point.x === neighbour.x && point.y === neighbour.y)) {
                    openSet.push(neighbour);
                }
            }
        });
    }

    // returns an empty path if no route can be found
    return [];
}


// dijkstra
export function findPathDijkstra(layout, start, goal) {
    const openSet = []; // cells still waiting to be checked
    const closedSet = new Set(); // cells already checked

    const cameFrom = new Map(); // stores the previous cell for each cell in the path
    const distance = new Map(); // shortest known distance from the start to each cell

    const startKey = getPointKey(start);
    const goalKey = getPointKey(goal);

    // start begins with zero travel cost
    openSet.push(start);
    distance.set(startKey, 0);

    while (openSet.length > 0) {
        // chooses the cell with the lowest known distance from the start
        const currentIndex = getLowestScoreIndex(openSet, distance);
        const current = openSet[currentIndex];
        const currentKey = getPointKey(current);

        // if the goal has been reached, rebuild and return the path
        if (currentKey === goalKey) {
            return reconstructPath(cameFrom, current);
        }

        // move current cell from open to closed
        openSet.splice(currentIndex, 1);
        closedSet.add(currentKey);

        const neighbours = getWalkableNeighbours(layout, current);

        neighbours.forEach((neighbour) => {
            const neighbourKey = getPointKey(neighbour);

            // ignore neighbours that have already been fully checked
            if (closedSet.has(neighbourKey)) {
                return;
            }

            // movement cost can increase if the neighbour is congested
            const moveCost = getTraversalCost(layout, neighbour);

            // distance from start to neighbour through the current cell
            const tentativeDistance = (distance.get(currentKey) ?? Infinity) + moveCost;
            const existingDistance = distance.get(neighbourKey) ?? Infinity;

            // update if this route to the neighbour is cheaper
            if (tentativeDistance < existingDistance) {
                cameFrom.set(neighbourKey, current);
                distance.set(neighbourKey, tentativeDistance);

                // add neighbour to be checked if it is not already waiting
                if (!openSet.some((point) => point.x === neighbour.x && point.y === neighbour.y)) {
                    openSet.push(neighbour);
                }
            }
        });
    }

    // returns an empty path if no route can be found
    return [];
}

// returns the four possible neighbouring cells around a point
function getWalkableNeighbours(layout, point) {
    const possibleNeighbours = [
        { x: point.x, y: point.y - 1 }, // up
        { x: point.x + 1, y: point.y }, // right
        { x: point.x, y: point.y + 1 }, // down
        { x: point.x - 1, y: point.y }  // left
    ];

    // filters out shelves and cells outside the layout
    return possibleNeighbours.filter((candidate) => isWalkableCell(layout, candidate));
}

// checks whether a cell exists and can be walked through
function isWalkableCell(layout, point) {
    const cell = getCell(layout, point);
    return cell && cell.type === "walkway";
}

// returns the cost of moving into a cell
// normal cells cost 1, while congested cells can have higher costs
function getTraversalCost(layout, point) {
    const cell = getCell(layout, point);

    if (!cell || cell.type !== "walkway") {
        return Infinity;
    }

    return cell.cost ?? 1;
}

// finds a cell object from its x/y coordinate
function getCell(layout, point) {
    return layout.cells.find((cell) => cell.x === point.x && cell.y === point.y);
}

// rebuilds the route by walking backwards from the goal to the start
function reconstructPath(cameFrom, current) {
    const path = [current];
    let currentKey = getPointKey(current);

    while (cameFrom.has(currentKey)) {
        const previous = cameFrom.get(currentKey);
        path.unshift(previous);
        currentKey = getPointKey(previous);
    }

    return path;
}

// finds the index of the point with the lowest score in the open set
// used by both algorithms to choose which cell to explore next
function getLowestScoreIndex(openSet, scoreMap) {
    let lowestIndex = 0;
    let lowestValue = scoreMap.get(getPointKey(openSet[0])) ?? Infinity;

    for (let i = 1; i < openSet.length; i++) {
        const value = scoreMap.get(getPointKey(openSet[i])) ?? Infinity;

        if (value < lowestValue) {
            lowestValue = value;
            lowestIndex = i;
        }
    }

    return lowestIndex;
}

// manhattan distance is suitable because movement is only horizontal and vertical
function getManhattanDistance(pointA, pointB) {
    return Math.abs(pointA.x - pointB.x) + Math.abs(pointA.y - pointB.y);
}

// creates a string key so coordinates can be stored in maps and sets
function getPointKey(point) {
    return `${point.x},${point.y}`;
}