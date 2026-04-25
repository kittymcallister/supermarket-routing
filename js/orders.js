// tray order generation

import { getProductsByTemperatureClass } from "./catalogue.js";
import { TRAY_VISUALS } from "./config.js";

// generates all tray orders for a trolley
export function generateTrayOrders(layoutId, trayCount, temperatureClass) {
    // only selects products that match the current layout and trolley temperature type
    const availableProducts = getProductsByTemperatureClass(layoutId, temperatureClass);

    const trayOrders = [];

    // creates one simulated customer order per tray
    for (let trayNumber = 1; trayNumber <= trayCount; trayNumber++) {
        const itemCount = generateBiasedItemCount(temperatureClass);
        const visual = getTrayVisual(trayNumber);

        const items = generateOrderItems(availableProducts, itemCount);

        trayOrders.push({
            trayNumber,
            customerOrderId: `ORD-${trayNumber.toString().padStart(3, "0")}`,
            temperatureClass,
            visual,
            items,
            totalItemCount: items.reduce((total, item) => total + item.quantity, 0)
        });
    }

    return trayOrders;
}

// generates a realistic item count range depending on the trolley temperature class
function generateBiasedItemCount(temperatureClass) {
    if (temperatureClass === "ambient") {
        return randomInt(8, 18);
    }

    if (temperatureClass === "chilled") {
        return randomInt(6, 14);
    }

    if (temperatureClass === "frozen") {
        return randomInt(3, 10);
    }

    // fallback in case of invalid input
    return randomInt(5, 10);
}

// returns the fixed colour/shape identity for a tray number
function getTrayVisual(trayNumber) {
    return TRAY_VISUALS.find((visual) => visual.trayNumber === trayNumber);
}

// generates the product items for one tray order
function generateOrderItems(products, itemCount) {
    const items = [];

    for (let i = 0; i < itemCount; i++) {
        const selectedProduct = getRandomProduct(products);

        items.push({
            productId: selectedProduct.id,
            productName: selectedProduct.name,
            temperatureClass: selectedProduct.temperatureClass,
            locationCode: selectedProduct.locationCode,
            shelfCell: selectedProduct.shelfCell,
            pickCell: selectedProduct.pickCell,
            quantity: 1
        });
    }

    return items;
}

// returns one random product from the available product list
function getRandomProduct(products) {
    const randomIndex = Math.floor(Math.random() * products.length);
    return products[randomIndex];
}

// returns a random whole number between min and max inclusive
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}