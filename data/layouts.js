// defines predefined supermarket layouts using text-based grid maps
// W = walkway (walkable)
// S = shelf (non-walkable)
// D = depot (start/end position, also treated as walkway)

// converts a text-based layout into a structured object the rest of the system can use
function parseLayoutMap(layoutMap) {
    const cells = []; // stores every cell as an object with coordinates + type
    let depot = null; // stores depot coordinate once found

    // loops through each row (y = vertical position)
    for (let y = 0; y < layoutMap.length; y++) {
        const row = layoutMap[y];

        // loops through each character in the row (x = horizontal position)
        for (let x = 0; x < row.length; x++) {
            const char = row[x];

            // shelves are treated as obstacles (not walkable)
            if (char === "S") {
                cells.push({
                    x,
                    y,
                    type: "shelf"
                });
            } else {
                // everything else is walkable space
                cells.push({
                    x,
                    y,
                    type: "walkway"
                });

                // stores the depot position when found
                if (char === "D") {
                    depot = { x, y };
                }
            }
        }
    }

    // returns a structured layout object used by pathfinding and rendering
    return {
        width: layoutMap[0].length, // number of columns
        height: layoutMap.length,   // number of rows
        depot,
        cells
    };
}

// small layout
// simpler grid used for testing
const smallLayoutMap = [
    "WWWWWWWWWWWWWWW",
    "WWSSWWSSWWWWWDW",
    "WWSSWWSSWWWWWWW",
    "WWSSWWSSWWWWWWW",
    "WWSSWWSSWWWWWWW",
    "WWSSWWSSWWWWWWW",
    "WWSSWWWWWWSSWWW",
    "WWSSWWWWWWSSWWW",
    "WWWWWWWWWWSSWWW",
    "WWWWWWWWWWSSWWW",
    "WWWWWWWWWWSSWWW",
    "WWWWWWWWWWWWWWW"
];

// convert text map into structured layout obj
const parsedSmallLayout = parseLayoutMap(smallLayoutMap);

// export layout to be used elsewhere in the app
export const SMALL_LAYOUT = {
    id: "small",
    name: "Small Layout",
    width: parsedSmallLayout.width,
    height: parsedSmallLayout.height,
    depot: parsedSmallLayout.depot,
    cells: parsedSmallLayout.cells
};

// large layout
// more complex grid with longer aisles to better simulate a real supermarket
const largeLayoutMap = [
    "WWWWWWWWWWWWWWWWDWWWWWWWWWWWWWWW",
    "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW",

    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",

    "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW",
    "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW",
    "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW",

    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",
    "WSSWWSSWWSSWWSSWWSSWWSSWWSSWWSSW",

    "WSSWWSSWWWWWWWWWWWWWWWWWWWWWWWWW",
    "WSSWWSSWWWWWWWWWWWWWWWWWWWWWWWWW",
    "WSSWWSSWWWWWWWWWWWWWWWWWWWWWWWWW",
    "WSSWWSSWWWWWWWWWWWWWWWWWWWWWWWWW",
    "WSSWWSSWWWWWWWWWWWWWWWWWWWWWWWWW",

    "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW"
];

// convert text map into structured layout obj
const parsedLargeLayout = parseLayoutMap(largeLayoutMap);

// export layout
export const LARGE_LAYOUT = {
    id: "large",
    name: "Large Layout",
    width: parsedLargeLayout.width,
    height: parsedLargeLayout.height,
    depot: parsedLargeLayout.depot,
    cells: parsedLargeLayout.cells
};

// helper function to return the correct layout based on user selection
// defaults to small if anything else is passed in
export function getLayoutById(layoutId) {
    return layoutId === "large" ? LARGE_LAYOUT : SMALL_LAYOUT;
}