// handles visual rendering

// colour mapping for tray visuals
const COLOUR_MAP = {
    red: "#f87171",
    green: "#4ade80",
    yellow: "#fde047",
    blue: "#60a5fa",
    purple: "#c084fc",
    orange: "#fb923c"
};

// route colours used for algorithm comparison
const ROUTE_COLOURS = {
    dijkstra: "#6c7cff",
    astar: "#ff4fd8"
};

// draw the store layout inside the SVG container
export function renderLayout(layout) {
    const svg = document.getElementById("storeSvg");

    // clear any existing content before redrawing
    svg.innerHTML = "";

    const cellSize = 30;
    const gridWidth = layout.width * cellSize;
    const gridHeight = layout.height * cellSize;

    // scale the SVG to match the grid dimensions
    svg.setAttribute("viewBox", `0 0 ${gridWidth} ${gridHeight}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMin meet");

    // creates a repeated diagonal pattern so shelves stand out from walkways
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");

    const pattern = document.createElementNS("http://www.w3.org/2000/svg", "pattern");
    pattern.setAttribute("id", "shelfPattern");
    pattern.setAttribute("patternUnits", "userSpaceOnUse");
    pattern.setAttribute("width", "6");
    pattern.setAttribute("height", "6");

    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", "M0,0 L6,6");
    line.setAttribute("stroke", "#3f3f46");
    line.setAttribute("stroke-width", "1");

    pattern.appendChild(line);
    defs.appendChild(pattern);
    svg.appendChild(defs);

    // draw every cell in the layout
    layout.cells.forEach((cell) => {
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");

        rect.setAttribute("x", cell.x * cellSize);
        rect.setAttribute("y", cell.y * cellSize);
        rect.setAttribute("width", cellSize);
        rect.setAttribute("height", cellSize);

        // shelves are patterned, congested walkways are highlighted, and normal paths stay dark
        if (cell.type === "shelf") {
            rect.setAttribute("fill", "url(#shelfPattern)");
            rect.setAttribute("stroke", "#3f3f46");
            rect.setAttribute("stroke-width", "1.5");
        } else if (cell.type === "walkway" && cell.cost && cell.cost > 1) {
            rect.setAttribute("fill", "#3f1028");
            rect.setAttribute("stroke", "#27272a");
            rect.setAttribute("stroke-width", "1");
        } else if (cell.type === "walkway") {
            rect.setAttribute("fill", "#0f1014");
            rect.setAttribute("stroke", "#27272a");
            rect.setAttribute("stroke-width", "1");
        } else {
            rect.setAttribute("fill", "#09090b");
            rect.setAttribute("stroke", "#27272a");
        }

        svg.appendChild(rect);
    });

    // draw the depot marker after the base grid so it appears on top
    drawDepot(svg, layout.depot, cellSize);
}

// draws the start/end depot point
function drawDepot(svg, depot, cellSize) {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");

    circle.setAttribute("cx", depot.x * cellSize + cellSize / 2);
    circle.setAttribute("cy", depot.y * cellSize + cellSize / 2);
    circle.setAttribute("r", cellSize / 3);
    circle.setAttribute("fill", "#6c7cff");

    svg.appendChild(circle);
}

// renders the generated tray orders in the right-hand panel
export function renderTrayOrders(trayOrders) {
    const container = document.getElementById("trayOrdersContainer");

    // clear previous trays
    container.innerHTML = "";

    trayOrders.forEach((tray) => {
        const trayCard = document.createElement("div");
        trayCard.className = "tray-card";

        // tray header with visual marker and tray number
        const header = document.createElement("div");
        header.className = "tray-header";

        const visual = document.createElement("div");
        visual.className = "tray-visual";
        visual.style.backgroundColor = getColourValue(tray.visual.colour);
        visual.style.color = "#1f2937";
        visual.textContent = getShapeSymbol(tray.visual.shape);

        const title = document.createElement("h3");
        title.textContent = `Tray ${tray.trayNumber}`;

        header.appendChild(visual);
        header.appendChild(title);

        // summary shows the trolley temperature type and item count
        const summary = document.createElement("p");
        summary.className = "tray-summary";
        summary.textContent = `${tray.temperatureClass} • ${tray.totalItemCount} items`;

        // list each product assigned to this tray
        const list = document.createElement("ul");

        tray.items.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = `${item.productName} (${item.locationCode})`;
            list.appendChild(li);
        });

        trayCard.appendChild(header);
        trayCard.appendChild(summary);
        trayCard.appendChild(list);

        container.appendChild(trayCard);
    });
}

// clears the tray order panel
export function clearTrayOrders() {
    const container = document.getElementById("trayOrdersContainer");
    container.innerHTML = "";
}

// draws a full multi-stop route made of multiple path segments
export function renderMultiSegmentRoute(pathSegments, options = {}) {
    const svg = document.getElementById("storeSvg");

    if (!pathSegments || pathSegments.length === 0) {
        return;
    }

    const algorithm = options.algorithm || "dijkstra";
    const routeColour = ROUTE_COLOURS[algorithm] || "#2563eb";
    const cellSize = 30;

    pathSegments.forEach((segment, index) => {
        if (!segment || segment.length === 0) {
            return;
        }

        // converts each grid coordinate into SVG pixel coordinates
        const points = segment
            .map((point) => {
                const x = point.x * cellSize + cellSize / 2;
                const y = point.y * cellSize + cellSize / 2;
                return `${x},${y}`;
            })
            .join(" ");

        const route = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        route.setAttribute("points", points);
        route.setAttribute("fill", "none");
        route.setAttribute("stroke", routeColour);
        route.setAttribute("stroke-linecap", "round");
        route.setAttribute("stroke-linejoin", "round");

        const isReturnSegment = index === pathSegments.length - 1;

        // a* is dashed so it can be distinguished from dijkstra when routes overlap
        if (algorithm === "astar") {
            route.setAttribute("stroke-width", "3");
            route.setAttribute("stroke-dasharray", "4 7");
            route.setAttribute("opacity", "0.95");
        } else {
            route.setAttribute("stroke-width", "5");
            route.setAttribute("opacity", "0.85");
        }

        // the return-to-depot segment is faded instead of using another dash style
        if (isReturnSegment) {
            route.setAttribute("opacity", "0.45");
        }

        svg.appendChild(route);
    });
}

// draws both routes on the same SVG for comparison mode
export function renderComparisonRoutes(comparisonResults) {
    if (!comparisonResults) {
        return;
    }

    renderMultiSegmentRoute(comparisonResults.dijkstra.pathSegments, { algorithm: "dijkstra" });
    renderMultiSegmentRoute(comparisonResults.astar.pathSegments, { algorithm: "astar" });
    drawComparisonLegend();
}

// draws the route key in the bottom-right corner of the SVG
function drawComparisonLegend() {
    const svg = document.getElementById("storeSvg");

    const viewBox = svg.viewBox.baseVal;
    const svgWidth = viewBox.width;
    const svgHeight = viewBox.height;

    const padding = 12;
    const boxWidth = 170;
    const boxHeight = 58;

    // position the legend relative to the SVG size so it works on both layouts
    const x = svgWidth - boxWidth - padding;
    const y = svgHeight - boxHeight - padding;

    const legendGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    legendGroup.setAttribute("class", "comparison-legend");

    const background = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    background.setAttribute("x", x);
    background.setAttribute("y", y);
    background.setAttribute("width", boxWidth);
    background.setAttribute("height", boxHeight);
    background.setAttribute("rx", "8");
    background.setAttribute("fill", "#0d0d10");
    background.setAttribute("stroke", "#3f3f46");
    background.setAttribute("opacity", "0.9");

    // dijkstra line sample
    const dLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dLine.setAttribute("x1", x + 12);
    dLine.setAttribute("y1", y + 18);
    dLine.setAttribute("x2", x + 42);
    dLine.setAttribute("y2", y + 18);
    dLine.setAttribute("stroke", ROUTE_COLOURS.dijkstra);
    dLine.setAttribute("stroke-width", "4");
    dLine.setAttribute("stroke-linecap", "round");

    const dText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    dText.setAttribute("x", x + 52);
    dText.setAttribute("y", y + 22);
    dText.setAttribute("font-size", "12");
    dText.setAttribute("fill", "#f4f4f5");
    dText.textContent = "Dijkstra";

    // a* line sample
    const aLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    aLine.setAttribute("x1", x + 12);
    aLine.setAttribute("y1", y + 38);
    aLine.setAttribute("x2", x + 42);
    aLine.setAttribute("y2", y + 38);
    aLine.setAttribute("stroke", ROUTE_COLOURS.astar);
    aLine.setAttribute("stroke-width", "4");
    aLine.setAttribute("stroke-linecap", "round");
    aLine.setAttribute("stroke-dasharray", "6 5");

    const aText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    aText.setAttribute("x", x + 52);
    aText.setAttribute("y", y + 42);
    aText.setAttribute("font-size", "12");
    aText.setAttribute("fill", "#f4f4f5");
    aText.textContent = "A*";

    legendGroup.appendChild(background);
    legendGroup.appendChild(dLine);
    legendGroup.appendChild(dText);
    legendGroup.appendChild(aLine);
    legendGroup.appendChild(aText);

    svg.appendChild(legendGroup);
}

// draws numbered stop markers for an ordered stop list
export function renderStopMarkers(orderedStops) {
    const svg = document.getElementById("storeSvg");

    if (!orderedStops || orderedStops.length === 0) {
        return;
    }

    const cellSize = 30;

    orderedStops.forEach((stop, index) => {
        const stopX = stop.x * cellSize + cellSize / 2;
        const stopY = stop.y * cellSize + cellSize / 2;

        const marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        marker.setAttribute("cx", stopX);
        marker.setAttribute("cy", stopY);
        marker.setAttribute("r", cellSize / 4);
        marker.setAttribute("fill", "#111");

        // label shows the order each stop is visited
        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", stopX);
        label.setAttribute("y", stopY + 4);
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("font-size", "11");
        label.setAttribute("font-weight", "bold");
        label.setAttribute("fill", "#fff");
        label.textContent = index + 1;

        svg.appendChild(marker);
        svg.appendChild(label);
    });
}

// renders a compact pick sequence list in the right-hand panel
export function renderPickSequence(orderedStops) {
    const container = document.getElementById("pickSequenceContainer");

    // clear previous sequence
    container.innerHTML = "";

    if (!orderedStops || orderedStops.length === 0) {
        container.innerHTML = "<p>No pick sequence yet.</p>";
        return;
    }

    orderedStops.forEach((stop) => {
        const item = document.createElement("div");
        item.className = "pick-item";

        // visual marker links the pick stop back to its tray
        const visual = document.createElement("div");
        visual.className = "pick-visual";
        visual.style.backgroundColor = getColourValue(stop.colour || "blue");
        visual.style.color = "#1f2937";
        visual.textContent = getShapeSymbol(stop.shape || "circle");

        const location = document.createElement("div");
        location.className = "pick-location";
        location.textContent = stop.locationCode;

        const product = document.createElement("div");
        product.className = "pick-product";
        product.textContent = stop.productName;

        item.appendChild(visual);
        item.appendChild(location);
        item.appendChild(product);

        container.appendChild(item);
    });
}

// clears the pick sequence panel
export function clearPickSequence() {
    const container = document.getElementById("pickSequenceContainer");
    container.innerHTML = "<p>No pick sequence yet.</p>";
}

// renders the route metrics in the right-hand panel
export function renderMetrics(metrics) {
    const container = document.getElementById("metricsContainer");
    container.innerHTML = "";

    // comparison mode uses a different layout with two algorithm cards
    if (metrics.comparisonMode) {
        renderComparisonMetrics(container, metrics);
        return;
    }

    const card = document.createElement("div");
    card.className = `metric-card metric-band-${metrics.pickRateBand}`;

    card.innerHTML = `
        <p><strong>Algorithm:</strong> ${metrics.algorithmLabel}</p>
        <p><strong>Pick Rate:</strong> 
            <span class="pick-rate-label pick-rate-${metrics.pickRateBand}">
                ${metrics.pickRateItemsPerHour.toFixed(1)} items/hour
            </span>
        </p>
        <p><strong>Total Items:</strong> ${metrics.totalItems}</p>
        <p><strong>Unique Stops:</strong> ${metrics.uniqueStops}</p>
        <p><strong>Total Steps:</strong> ${metrics.totalSteps}</p>
        <p><strong>Total Travel Cost:</strong> ${metrics.totalTravelCost.toFixed(1)}</p>
        <p><strong>Total Time:</strong> ${metrics.totalTimeSeconds.toFixed(1)}s</p>
        <p><strong>Compute Time:</strong> ${metrics.computationTimeMs.toFixed(2)} ms</p>
    `;

    container.appendChild(card);
}

// renders side-by-side metrics for dijkstra and a*
function renderComparisonMetrics(container, metrics) {
    const wrapper = document.createElement("div");
    wrapper.className = "comparison-metrics";

    // summary highlights which algorithm performed best for key metrics
    const summary = document.createElement("div");
    summary.className = "comparison-summary";
    summary.innerHTML = `
        <p><strong>Best Travel Cost:</strong> ${metrics.bestTravelCostLabel}</p>
        <p><strong>Fastest Compute Time:</strong> ${metrics.fastestComputeLabel}</p>
    `;
    wrapper.appendChild(summary);

    metrics.results.forEach((result) => {
        const card = document.createElement("div");
        const extraClass = result.algorithmLabel === "Dijkstra"
            ? "comparison-card comparison-card-dijkstra"
            : "comparison-card comparison-card-astar";

        card.className = `metric-card metric-band-${result.pickRateBand} ${extraClass}`;

        card.innerHTML = `
            <p><strong>Algorithm:</strong> ${result.algorithmLabel}</p>
            <p><strong>Total Items:</strong> ${result.totalItems}</p>
            <p><strong>Unique Stops:</strong> ${result.uniqueStops}</p>
            <p><strong>Total Steps:</strong> ${result.totalSteps}</p>
            <p><strong>Total Travel Cost:</strong> ${result.totalTravelCost.toFixed(1)}</p>
            <p><strong>Total Time:</strong> ${result.totalTimeSeconds.toFixed(1)}s</p>
            <p><strong>Pick Rate:</strong> ${result.pickRateItemsPerHour.toFixed(1)} items/hour</p>
            <p><strong>Compute Time:</strong> ${result.computationTimeMs.toFixed(2)} ms</p>
        `;

        wrapper.appendChild(card);
    });

    container.appendChild(wrapper);
}

// clears the metrics panel
export function clearMetrics() {
    const container = document.getElementById("metricsContainer");
    container.innerHTML = "<p>No route computed yet.</p>";
}

// shape symbols for tray visuals and pick sequence
function getShapeSymbol(shape) {
    switch (shape) {
        case "triangle":
            return "▲";
        case "square":
            return "■";
        case "circle":
            return "●";
        case "diamond":
            return "◆";
        case "hexagon":
            return "⬢";
        case "star":
            return "★";
        default:
            return "?";
    }
}

// returns a tray colour value from the mapping
function getColourValue(colour) {
    return COLOUR_MAP[colour] || "#9ca3af";
}