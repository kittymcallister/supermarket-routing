// defines the predefined product range for the supermarket

export const PRODUCTS = [

    // small layout
    // ambient
    {
        id: "001",
        name: "Pasta",
        temperatureClass: "ambient",
        locationCode: "01R 1",
        shelfCell: { x: 2, y: 1 },
        pickCell: { x: 1, y: 1 }
    },
    {
        id: "002",
        name: "Rice",
        temperatureClass: "ambient",
        locationCode: "01R 2",
        shelfCell: { x: 2, y: 2 },
        pickCell: { x: 1, y: 2 }
    },
    {
        id: "003",
        name: "Baked Beans",
        temperatureClass: "ambient",
        locationCode: "01R 3",
        shelfCell: { x: 2, y: 3 },
        pickCell: { x: 1, y: 3 }
    },
    {
        id: "004",
        name: "Soup",
        temperatureClass: "ambient",
        locationCode: "01R 4",
        shelfCell: { x: 2, y: 4 },
        pickCell: { x: 1, y: 4 }
    },
    {
        id: "005",
        name: "Chopped Tomatoes",
        temperatureClass: "ambient",
        locationCode: "01R 5",
        shelfCell: { x: 2, y: 5 },
        pickCell: { x: 1, y: 5 }
    },
    {
        id: "006",
        name: "Instant Noodles",
        temperatureClass: "ambient",
        locationCode: "01R 6",
        shelfCell: { x: 2, y: 6 },
        pickCell: { x: 1, y: 6 }
    },
    {
        id: "007",
        name: "Tuna Chunks",
        temperatureClass: "ambient",
        locationCode: "01R 7",
        shelfCell: { x: 2, y: 7 },
        pickCell: { x: 1, y: 7 }
    },

    {
        id: "008",
        name: "Biscuits",
        temperatureClass: "ambient",
        locationCode: "02L 1",
        shelfCell: { x: 3, y: 1 },
        pickCell: { x: 4, y: 1 }
    },
    {
        id: "009",
        name: "Tea",
        temperatureClass: "ambient",
        locationCode: "02L 2",
        shelfCell: { x: 3, y: 2 },
        pickCell: { x: 4, y: 2 }
    },
    {
        id: "010",
        name: "Coffee",
        temperatureClass: "ambient",
        locationCode: "02L 3",
        shelfCell: { x: 3, y: 3 },
        pickCell: { x: 4, y: 3 }
    },
    {
        id: "011",
        name: "Sugar",
        temperatureClass: "ambient",
        locationCode: "02L 4",
        shelfCell: { x: 3, y: 4 },
        pickCell: { x: 4, y: 4 }
    },
    {
        id: "012",
        name: "Flour",
        temperatureClass: "ambient",
        locationCode: "02L 5",
        shelfCell: { x: 3, y: 5 },
        pickCell: { x: 4, y: 5 }
    },
    {
        id: "013",
        name: "Custard",
        temperatureClass: "ambient",
        locationCode: "02L 6",
        shelfCell: { x: 3, y: 6 },
        pickCell: { x: 4, y: 6 }
    },
    {
        id: "014",
        name: "Medium Eggs",
        temperatureClass: "ambient",
        locationCode: "02L 7",
        shelfCell: { x: 3, y: 7 },
        pickCell: { x: 4, y: 7 }
    },

    // chilled
    {
        id: "015",
        name: "Milk",
        temperatureClass: "chilled",
        locationCode: "02R 1",
        shelfCell: { x: 6, y: 1 },
        pickCell: { x: 5, y: 1 }
    },
    {
        id: "016",
        name: "Cheese",
        temperatureClass: "chilled",
        locationCode: "02R 2",
        shelfCell: { x: 6, y: 2 },
        pickCell: { x: 5, y: 2 }
    },
    {
        id: "017",
        name: "Yoghurt",
        temperatureClass: "chilled",
        locationCode: "02R 3",
        shelfCell: { x: 6, y: 3 },
        pickCell: { x: 5, y: 3 }
    },
    {
        id: "018",
        name: "Butter",
        temperatureClass: "chilled",
        locationCode: "02R 4",
        shelfCell: { x: 6, y: 4 },
        pickCell: { x: 5, y: 4 }
    },
    {
        id: "019",
        name: "Double Cream",
        temperatureClass: "chilled",
        locationCode: "02R 5",
        shelfCell: { x: 6, y: 5 },
        pickCell: { x: 5, y: 5 }
    },

    {
        id: "020",
        name: "Chicken Slices",
        temperatureClass: "chilled",
        locationCode: "03L 1",
        shelfCell: { x: 7, y: 1 },
        pickCell: { x: 8, y: 1 }
    },
    {
        id: "021",
        name: "Ham",
        temperatureClass: "chilled",
        locationCode: "03L 2",
        shelfCell: { x: 7, y: 2 },
        pickCell: { x: 8, y: 2 }
    },
    {
        id: "022",
        name: "Bacon",
        temperatureClass: "chilled",
        locationCode: "03L 3",
        shelfCell: { x: 7, y: 3 },
        pickCell: { x: 8, y: 3 }
    },
    {
        id: "023",
        name: "Sausages",
        temperatureClass: "chilled",
        locationCode: "03L 4",
        shelfCell: { x: 7, y: 4 },
        pickCell: { x: 8, y: 4 }
    },
    {
        id: "024",
        name: "Salad Bowl",
        temperatureClass: "chilled",
        locationCode: "03L 5",
        shelfCell: { x: 7, y: 5 },
        pickCell: { x: 8, y: 5 }
    },

    // frozen
    {
        id: "025",
        name: "Frozen Peas",
        temperatureClass: "frozen",
        locationCode: "03R 1",
        shelfCell: { x: 10, y: 6 },
        pickCell: { x: 9, y: 6 }
    },
    {
        id: "026",
        name: "Pizza",
        temperatureClass: "frozen",
        locationCode: "03R 2",
        shelfCell: { x: 10, y: 7 },
        pickCell: { x: 9, y: 7 }
    },
    {
        id: "027",
        name: "Chips",
        temperatureClass: "frozen",
        locationCode: "03R 3",
        shelfCell: { x: 10, y: 8 },
        pickCell: { x: 9, y: 8 }
    },
    {
        id: "028",
        name: "Ice Cream",
        temperatureClass: "frozen",
        locationCode: "03R 4",
        shelfCell: { x: 10, y: 9 },
        pickCell: { x: 9, y: 9 }
    },
    {
        id: "029",
        name: "Fish Fingers",
        temperatureClass: "frozen",
        locationCode: "03R 5",
        shelfCell: { x: 10, y: 10 },
        pickCell: { x: 9, y: 10 }
    },

    {
        id: "030",
        name: "Frozen Berries",
        temperatureClass: "frozen",
        locationCode: "04L 1",
        shelfCell: { x: 11, y: 6 },
        pickCell: { x: 12, y: 6 }
    },
    {
        id: "031",
        name: "Garlic Bread",
        temperatureClass: "frozen",
        locationCode: "04L 2",
        shelfCell: { x: 11, y: 7 },
        pickCell: { x: 12, y: 7 }
    },
    {
        id: "032",
        name: "Frozen Chicken",
        temperatureClass: "frozen",
        locationCode: "04L 3",
        shelfCell: { x: 11, y: 8 },
        pickCell: { x: 12, y: 8 }
    },
    {
        id: "033",
        name: "Frozen Stir Fry Mix",
        temperatureClass: "frozen",
        locationCode: "04L 4",
        shelfCell: { x: 11, y: 9 },
        pickCell: { x: 12, y: 9 }
    },
    {
        id: "034",
        name: "Waffles",
        temperatureClass: "frozen",
        locationCode: "04L 5",
        shelfCell: { x: 11, y: 10 },
        pickCell: { x: 12, y: 10 }
    }
];

// large store
export const LARGE_STORE_PRODUCTS = [
    // frozen
    {
        id: "101",
        name: "Frozen Peas",
        temperatureClass: "frozen",
        locationCode: "01R 1",
        shelfCell: { x: 1, y: 2 },
        pickCell: { x: 0, y: 2 }
    },
    {
        id: "102",
        name: "Frozen Sweetcorn",
        temperatureClass: "frozen",
        locationCode: "01R 2",
        shelfCell: { x: 1, y: 3 },
        pickCell: { x: 0, y: 3 }
    },
    {
        id: "103",
        name: "Frozen Broccoli",
        temperatureClass: "frozen",
        locationCode: "01R 3",
        shelfCell: { x: 1, y: 4 },
        pickCell: { x: 0, y: 4 }
    },
    {
        id: "104",
        name: "Frozen Mixed Vegetables",
        temperatureClass: "frozen",
        locationCode: "01R 4",
        shelfCell: { x: 1, y: 5 },
        pickCell: { x: 0, y: 5 }
    },
    {
        id: "105",
        name: "Frozen Berries",
        temperatureClass: "frozen",
        locationCode: "01R 5",
        shelfCell: { x: 1, y: 6 },
        pickCell: { x: 0, y: 6 }
    },
    {
        id: "106",
        name: "Mango Chunks",
        temperatureClass: "frozen",
        locationCode: "01R 6",
        shelfCell: { x: 1, y: 7 },
        pickCell: { x: 0, y: 7 }
    },
    {
        id: "107",
        name: "Ice Lollies",
        temperatureClass: "frozen",
        locationCode: "01R 7",
        shelfCell: { x: 1, y: 8 },
        pickCell: { x: 0, y: 8 }
    },

    {
        id: "108",
        name: "Oven Chips",
        temperatureClass: "frozen",
        locationCode: "02L 1",
        shelfCell: { x: 2, y: 2 },
        pickCell: { x: 3, y: 2 }
    },
    {
        id: "109",
        name: "Hash Browns",
        temperatureClass: "frozen",
        locationCode: "02L 2",
        shelfCell: { x: 2, y: 3 },
        pickCell: { x: 3, y: 3 }
    },
    {
        id: "110",
        name: "Waffles",
        temperatureClass: "frozen",
        locationCode: "02L 3",
        shelfCell: { x: 2, y: 4 },
        pickCell: { x: 3, y: 4 }
    },
    {
        id: "111",
        name: "Garlic Bread",
        temperatureClass: "frozen",
        locationCode: "02L 4",
        shelfCell: { x: 2, y: 5 },
        pickCell: { x: 3, y: 5 }
    },
    {
        id: "112",
        name: "Frozen Pizza",
        temperatureClass: "frozen",
        locationCode: "02L 5",
        shelfCell: { x: 2, y: 6 },
        pickCell: { x: 3, y: 6 }
    },
    {
        id: "113",
        name: "Fish Fingers",
        temperatureClass: "frozen",
        locationCode: "02L 6",
        shelfCell: { x: 2, y: 7 },
        pickCell: { x: 3, y: 7 }
    },
    {
        id: "114",
        name: "Breaded Chicken",
        temperatureClass: "frozen",
        locationCode: "02L 7",
        shelfCell: { x: 2, y: 8 },
        pickCell: { x: 3, y: 8 }
    },

    {
        id: "115",
        name: "Vanilla Ice Cream",
        temperatureClass: "frozen",
        locationCode: "02R 1",
        shelfCell: { x: 5, y: 2 },
        pickCell: { x: 4, y: 2 }
    },
    {
        id: "116",
        name: "Chocolate Ice Cream",
        temperatureClass: "frozen",
        locationCode: "02R 2",
        shelfCell: { x: 5, y: 3 },
        pickCell: { x: 4, y: 3 }
    },
    {
        id: "117",
        name: "Cookie Dough Ice Cream",
        temperatureClass: "frozen",
        locationCode: "02R 3",
        shelfCell: { x: 5, y: 4 },
        pickCell: { x: 4, y: 4 }
    },
    {
        id: "118",
        name: "Frozen Yoghurt",
        temperatureClass: "frozen",
        locationCode: "02R 4",
        shelfCell: { x: 5, y: 5 },
        pickCell: { x: 4, y: 5 }
    },
    {
        id: "119",
        name: "Frozen Stir Fry Mix",
        temperatureClass: "frozen",
        locationCode: "02R 5",
        shelfCell: { x: 5, y: 6 },
        pickCell: { x: 4, y: 6 }
    },
    {
        id: "120",
        name: "Frozen Chicken Nuggets",
        temperatureClass: "frozen",
        locationCode: "02R 6",
        shelfCell: { x: 5, y: 7 },
        pickCell: { x: 4, y: 7 }
    },
    {
        id: "121",
        name: "Frozen Sausage Rolls",
        temperatureClass: "frozen",
        locationCode: "02R 7",
        shelfCell: { x: 5, y: 8 },
        pickCell: { x: 4, y: 8 }
    },

    // chilled
    {
        id: "122",
        name: "Milk",
        temperatureClass: "chilled",
        locationCode: "03L 1",
        shelfCell: { x: 6, y: 2 },
        pickCell: { x: 7, y: 2 }
    },
    {
        id: "123",
        name: "Semi Skimmed Milk",
        temperatureClass: "chilled",
        locationCode: "03L 3",
        shelfCell: { x: 6, y: 4 },
        pickCell: { x: 7, y: 4 }
    },
    {
        id: "124",
        name: "Whole Milk",
        temperatureClass: "chilled",
        locationCode: "03L 5",
        shelfCell: { x: 6, y: 6 },
        pickCell: { x: 7, y: 6 }
    },
    {
        id: "125",
        name: "Oat Drink",
        temperatureClass: "chilled",
        locationCode: "03L 7",
        shelfCell: { x: 6, y: 8 },
        pickCell: { x: 7, y: 8 }
    },

    {
        id: "126",
        name: "Yoghurt",
        temperatureClass: "chilled",
        locationCode: "03R 2",
        shelfCell: { x: 9, y: 3 },
        pickCell: { x: 8, y: 3 }
    },
    {
        id: "127",
        name: "Greek Yoghurt",
        temperatureClass: "chilled",
        locationCode: "03R 4",
        shelfCell: { x: 9, y: 5 },
        pickCell: { x: 8, y: 5 }
    },
    {
        id: "128",
        name: "Fruit Yoghurt",
        temperatureClass: "chilled",
        locationCode: "03R 6",
        shelfCell: { x: 9, y: 7 },
        pickCell: { x: 8, y: 7 }
    },
    {
        id: "129",
        name: "Custard",
        temperatureClass: "chilled",
        locationCode: "03R 7",
        shelfCell: { x: 9, y: 8 },
        pickCell: { x: 8, y: 8 }
    },

    {
        id: "130",
        name: "Cheddar",
        temperatureClass: "chilled",
        locationCode: "04L 1",
        shelfCell: { x: 10, y: 2 },
        pickCell: { x: 11, y: 2 }
    },
    {
        id: "131",
        name: "Mozzarella",
        temperatureClass: "chilled",
        locationCode: "04L 3",
        shelfCell: { x: 10, y: 4 },
        pickCell: { x: 11, y: 4 }
    },
    {
        id: "132",
        name: "Cream Cheese",
        temperatureClass: "chilled",
        locationCode: "04L 5",
        shelfCell: { x: 10, y: 6 },
        pickCell: { x: 11, y: 6 }
    },
    {
        id: "133",
        name: "Cottage Cheese",
        temperatureClass: "chilled",
        locationCode: "04L 7",
        shelfCell: { x: 10, y: 8 },
        pickCell: { x: 11, y: 8 }
    },

    {
        id: "134",
        name: "Butter",
        temperatureClass: "chilled",
        locationCode: "04R 2",
        shelfCell: { x: 13, y: 3 },
        pickCell: { x: 12, y: 3 }
    },
    {
        id: "135",
        name: "Double Cream",
        temperatureClass: "chilled",
        locationCode: "04R 4",
        shelfCell: { x: 13, y: 5 },
        pickCell: { x: 12, y: 5 }
    },
    {
        id: "136",
        name: "Single Cream",
        temperatureClass: "chilled",
        locationCode: "04R 6",
        shelfCell: { x: 13, y: 7 },
        pickCell: { x: 12, y: 7 }
    },
    {
        id: "137",
        name: "Sour Cream",
        temperatureClass: "chilled",
        locationCode: "04R 7",
        shelfCell: { x: 13, y: 8 },
        pickCell: { x: 12, y: 8 }
    },

    {
        id: "138",
        name: "Chicken Slices",
        temperatureClass: "chilled",
        locationCode: "05L 1",
        shelfCell: { x: 14, y: 2 },
        pickCell: { x: 15, y: 2 }
    },
    {
        id: "139",
        name: "Ham",
        temperatureClass: "chilled",
        locationCode: "05L 3",
        shelfCell: { x: 14, y: 4 },
        pickCell: { x: 15, y: 4 }
    },
    {
        id: "140",
        name: "Maple Bacon",
        temperatureClass: "chilled",
        locationCode: "05L 5",
        shelfCell: { x: 14, y: 6 },
        pickCell: { x: 15, y: 6 }
    },
    {
        id: "141",
        name: "Sausages",
        temperatureClass: "chilled",
        locationCode: "05L 7",
        shelfCell: { x: 14, y: 8 },
        pickCell: { x: 15, y: 8 }
    },

    {
        id: "142",
        name: "Salad Bowl",
        temperatureClass: "chilled",
        locationCode: "05R 2",
        shelfCell: { x: 17, y: 3 },
        pickCell: { x: 16, y: 3 }
    },
    {
        id: "143",
        name: "Coleslaw",
        temperatureClass: "chilled",
        locationCode: "05R 4",
        shelfCell: { x: 17, y: 5 },
        pickCell: { x: 16, y: 5 }
    },
    {
        id: "144",
        name: "Hummus",
        temperatureClass: "chilled",
        locationCode: "05R 6",
        shelfCell: { x: 17, y: 7 },
        pickCell: { x: 16, y: 7 }
    },
    {
        id: "145",
        name: "Guacamole",
        temperatureClass: "chilled",
        locationCode: "05R 7",
        shelfCell: { x: 17, y: 8 },
        pickCell: { x: 16, y: 8 }
    },

    {
        id: "146",
        name: "Fresh Pasta",
        temperatureClass: "chilled",
        locationCode: "06L 1",
        shelfCell: { x: 18, y: 2 },
        pickCell: { x: 19, y: 2 }
    },
    {
        id: "147",
        name: "Tortellini",
        temperatureClass: "chilled",
        locationCode: "06L 3",
        shelfCell: { x: 18, y: 4 },
        pickCell: { x: 19, y: 4 }
    },
    {
        id: "148",
        name: "Fresh Soup",
        temperatureClass: "chilled",
        locationCode: "06L 5",
        shelfCell: { x: 18, y: 6 },
        pickCell: { x: 19, y: 6 }
    },
    {
        id: "149",
        name: "Ready Meal",
        temperatureClass: "chilled",
        locationCode: "06L 7",
        shelfCell: { x: 18, y: 8 },
        pickCell: { x: 19, y: 8 }
    },

    {
        id: "150",
        name: "Orange Juice",
        temperatureClass: "chilled",
        locationCode: "06R 2",
        shelfCell: { x: 21, y: 3 },
        pickCell: { x: 20, y: 3 }
    },
    {
        id: "151",
        name: "Apple Juice",
        temperatureClass: "chilled",
        locationCode: "06R 4",
        shelfCell: { x: 21, y: 5 },
        pickCell: { x: 20, y: 5 }
    },
    {
        id: "152",
        name: "Fruit Smoothie",
        temperatureClass: "chilled",
        locationCode: "06R 6",
        shelfCell: { x: 21, y: 7 },
        pickCell: { x: 20, y: 7 }
    },
    {
        id: "153",
        name: "Fresh Salsa",
        temperatureClass: "chilled",
        locationCode: "06R 7",
        shelfCell: { x: 21, y: 8 },
        pickCell: { x: 20, y: 8 }
    },

    // ambient
    {
        id: "154",
        name: "Pasta",
        temperatureClass: "ambient",
        locationCode: "07L 1",
        shelfCell: { x: 22, y: 2 },
        pickCell: { x: 23, y: 2 }
    },
    {
        id: "155",
        name: "Penne",
        temperatureClass: "ambient",
        locationCode: "07L 4",
        shelfCell: { x: 22, y: 5 },
        pickCell: { x: 23, y: 5 }
    },
    {
        id: "156",
        name: "Spaghetti",
        temperatureClass: "ambient",
        locationCode: "07L 7",
        shelfCell: { x: 22, y: 8 },
        pickCell: { x: 23, y: 8 }
    },

    {
        id: "157",
        name: "Rice",
        temperatureClass: "ambient",
        locationCode: "07R 2",
        shelfCell: { x: 25, y: 3 },
        pickCell: { x: 24, y: 3 }
    },
    {
        id: "158",
        name: "Long Grain Rice",
        temperatureClass: "ambient",
        locationCode: "07R 5",
        shelfCell: { x: 25, y: 6 },
        pickCell: { x: 24, y: 6 }
    },
    {
        id: "159",
        name: "Basmati Rice",
        temperatureClass: "ambient",
        locationCode: "07R 7",
        shelfCell: { x: 25, y: 8 },
        pickCell: { x: 24, y: 8 }
    },

    {
        id: "160",
        name: "Soup",
        temperatureClass: "ambient",
        locationCode: "08L 1",
        shelfCell: { x: 26, y: 2 },
        pickCell: { x: 27, y: 2 }
    },
    {
        id: "161",
        name: "Baked Beans",
        temperatureClass: "ambient",
        locationCode: "08L 4",
        shelfCell: { x: 26, y: 5 },
        pickCell: { x: 27, y: 5 }
    },
    {
        id: "162",
        name: "Chopped Tomatoes",
        temperatureClass: "ambient",
        locationCode: "08L 7",
        shelfCell: { x: 26, y: 8 },
        pickCell: { x: 27, y: 8 }
    },

    {
        id: "163",
        name: "Tea",
        temperatureClass: "ambient",
        locationCode: "08R 2",
        shelfCell: { x: 29, y: 3 },
        pickCell: { x: 28, y: 3 }
    },
    {
        id: "164",
        name: "Coffee",
        temperatureClass: "ambient",
        locationCode: "08R 5",
        shelfCell: { x: 29, y: 6 },
        pickCell: { x: 28, y: 6 }
    },
    {
        id: "165",
        name: "Sugar",
        temperatureClass: "ambient",
        locationCode: "08R 7",
        shelfCell: { x: 29, y: 8 },
        pickCell: { x: 28, y: 8 }
    },

    {
        id: "166",
        name: "Biscuits",
        temperatureClass: "ambient",
        locationCode: "09L 1",
        shelfCell: { x: 30, y: 2 },
        pickCell: { x: 31, y: 2 }
    },
    {
        id: "167",
        name: "Bourbon Biscuits",
        temperatureClass: "ambient",
        locationCode: "09L 4",
        shelfCell: { x: 30, y: 5 },
        pickCell: { x: 31, y: 5 }
    },

    {
        id: "168",
        name: "Cereal",
        temperatureClass: "ambient",
        locationCode: "10R 1",
        shelfCell: { x: 1, y: 12 },
        pickCell: { x: 0, y: 12 }
    },
    {
        id: "169",
        name: "Porridge Oats",
        temperatureClass: "ambient",
        locationCode: "10R 6",
        shelfCell: { x: 1, y: 17 },
        pickCell: { x: 0, y: 17 }
    },

    {
        id: "170",
        name: "Flour",
        temperatureClass: "ambient",
        locationCode: "11L 2",
        shelfCell: { x: 2, y: 13 },
        pickCell: { x: 3, y: 13 }
    },
    {
        id: "171",
        name: "Custard Powder",
        temperatureClass: "ambient",
        locationCode: "11L 8",
        shelfCell: { x: 2, y: 19 },
        pickCell: { x: 3, y: 19 }
    },

    {
        id: "172",
        name: "Peanut Butter",
        temperatureClass: "ambient",
        locationCode: "11R 3",
        shelfCell: { x: 5, y: 14 },
        pickCell: { x: 4, y: 14 }
    },
    {
        id: "173",
        name: "Jam",
        temperatureClass: "ambient",
        locationCode: "11R 9",
        shelfCell: { x: 5, y: 20 },
        pickCell: { x: 4, y: 20 }
    },

    {
        id: "174",
        name: "Salt",
        temperatureClass: "ambient",
        locationCode: "12L 1",
        shelfCell: { x: 6, y: 12 },
        pickCell: { x: 7, y: 12 }
    },
    {
        id: "175",
        name: "Black Pepper",
        temperatureClass: "ambient",
        locationCode: "12L 7",
        shelfCell: { x: 6, y: 18 },
        pickCell: { x: 7, y: 18 }
    },

    {
        id: "176",
        name: "Olive Oil",
        temperatureClass: "ambient",
        locationCode: "12R 4",
        shelfCell: { x: 9, y: 15 },
        pickCell: { x: 8, y: 15 }
    },
    {
        id: "177",
        name: "Sunflower Oil",
        temperatureClass: "ambient",
        locationCode: "12R 10",
        shelfCell: { x: 9, y: 21 },
        pickCell: { x: 8, y: 21 }
    },

    {
        id: "178",
        name: "Paprika",
        temperatureClass: "ambient",
        locationCode: "13L 2",
        shelfCell: { x: 10, y: 13 },
        pickCell: { x: 11, y: 13 }
    },
    {
        id: "179",
        name: "Curry Powder",
        temperatureClass: "ambient",
        locationCode: "13L 6",
        shelfCell: { x: 10, y: 17 },
        pickCell: { x: 11, y: 17 }
    },

    {
        id: "180",
        name: "Tomato Ketchup",
        temperatureClass: "ambient",
        locationCode: "13R 3",
        shelfCell: { x: 13, y: 14 },
        pickCell: { x: 12, y: 14 }
    },
    {
        id: "181",
        name: "Brown Sauce",
        temperatureClass: "ambient",
        locationCode: "13R 8",
        shelfCell: { x: 13, y: 19 },
        pickCell: { x: 12, y: 19 }
    },

    {
        id: "182",
        name: "Mayonnaise",
        temperatureClass: "ambient",
        locationCode: "14L 1",
        shelfCell: { x: 14, y: 12 },
        pickCell: { x: 15, y: 12 }
    },
    {
        id: "183",
        name: "Mustard",
        temperatureClass: "ambient",
        locationCode: "14L 9",
        shelfCell: { x: 14, y: 20 },
        pickCell: { x: 15, y: 20 }
    },

    {
        id: "184",
        name: "Vinegar",
        temperatureClass: "ambient",
        locationCode: "14R 5",
        shelfCell: { x: 17, y: 16 },
        pickCell: { x: 16, y: 16 }
    },
    {
        id: "185",
        name: "Tomato Puree",
        temperatureClass: "ambient",
        locationCode: "14R 8",
        shelfCell: { x: 17, y: 19 },
        pickCell: { x: 16, y: 19 }
    },

    {
        id: "186",
        name: "Pesto",
        temperatureClass: "ambient",
        locationCode: "15L 2",
        shelfCell: { x: 18, y: 13 },
        pickCell: { x: 19, y: 13 }
    },
    {
        id: "187",
        name: "Gherkins",
        temperatureClass: "ambient",
        locationCode: "15L 10",
        shelfCell: { x: 18, y: 21 },
        pickCell: { x: 19, y: 21 }
    },

    {
        id: "188",
        name: "Chocolate",
        temperatureClass: "ambient",
        locationCode: "15R 5",
        shelfCell: { x: 21, y: 16 },
        pickCell: { x: 20, y: 16 }
    },
    {
        id: "189",
        name: "Sweets",
        temperatureClass: "ambient",
        locationCode: "15R 8",
        shelfCell: { x: 21, y: 19 },
        pickCell: { x: 20, y: 19 }
    },

    {
        id: "190",
        name: "Apples",
        temperatureClass: "ambient",
        locationCode: "16L 1",
        shelfCell: { x: 22, y: 12 },
        pickCell: { x: 23, y: 12 }
    },

    {
        id: "191",
        name: "Bananas",
        temperatureClass: "ambient",
        locationCode: "17L 4",
        shelfCell: { x: 26, y: 15 },
        pickCell: { x: 27, y: 15 }
    },

    {
        id: "192",
        name: "Fresh Juice",
        temperatureClass: "chilled",
        locationCode: "16R 1",
        shelfCell: { x: 25, y: 12 },
        pickCell: { x: 24, y: 12 }
    },
    {
        id: "193",
        name: "Prepared Fruit",
        temperatureClass: "chilled",
        locationCode: "16R 4",
        shelfCell: { x: 25, y: 15 },
        pickCell: { x: 24, y: 15 }
    },
    {
        id: "194",
        name: "Berry Pot",
        temperatureClass: "chilled",
        locationCode: "16R 7",
        shelfCell: { x: 25, y: 18 },
        pickCell: { x: 24, y: 18 }
    },
    {
        id: "195",
        name: "Cut Melon",
        temperatureClass: "chilled",
        locationCode: "16R 10",
        shelfCell: { x: 25, y: 21 },
        pickCell: { x: 24, y: 21 }
    },

    {
        id: "196",
        name: "Crackers",
        temperatureClass: "ambient",
        locationCode: "19L 3",
        shelfCell: { x: 30, y: 14 },
        pickCell: { x: 31, y: 14 }
    },

    {
        id: "197",
        name: "Fresh Pesto",
        temperatureClass: "chilled",
        locationCode: "17R 2",
        shelfCell: { x: 29, y: 13 },
        pickCell: { x: 28, y: 13 }
    },
    {
        id: "198",
        name: "Fresh Salsa",
        temperatureClass: "chilled",
        locationCode: "17R 5",
        shelfCell: { x: 29, y: 16 },
        pickCell: { x: 28, y: 16 }
    },
    {
        id: "199",
        name: "Fresh Noodles",
        temperatureClass: "chilled",
        locationCode: "17R 8",
        shelfCell: { x: 29, y: 19 },
        pickCell: { x: 28, y: 19 }
    },
    {
        id: "200",
        name: "Prepared Salad",
        temperatureClass: "chilled",
        locationCode: "17R 10",
        shelfCell: { x: 29, y: 21 },
        pickCell: { x: 28, y: 21 }
    }
];

// helper to return the correct products
export function getProductsByLayoutId(layoutId) {
    return layoutId === "large" ? LARGE_STORE_PRODUCTS : PRODUCTS;
}