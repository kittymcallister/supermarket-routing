// simple product catalogue lookups and filtering

import { getProductsByLayoutId } from "../data/products.js";

// returns the full product catalogue for the selected layout
export function getAllProducts(layoutId) {
    return getProductsByLayoutId(layoutId);
}

// returns only products matching a selected temperature class
export function getProductsByTemperatureClass(layoutId, temperatureClass) {
    return getProductsByLayoutId(layoutId).filter(
        (product) => product.temperatureClass === temperatureClass
    );
}

// returns one product by its id
export function getProductById(layoutId, productId) {
    return getProductsByLayoutId(layoutId).find(
        (product) => product.id === productId
    );
}