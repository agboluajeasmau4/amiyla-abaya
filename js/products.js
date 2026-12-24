
/* =========================================
   AMIYLA ABAYA
   CENTRAL PRODUCT DATABASE
========================================= */

const products = [
    {
        id: "AMI001",
        name: "The Polka Abaya",
        category: "polka",
        collection: "The Polka Edit",

        description: "A playful expression of effortless modest fashion.",
        details: "A distinctive piece for the woman who loves a little personality in her wardrobe.",

        image: "assets/images/products/polka-abaya.jpg",

        colors: [
            {
                name: "Brown",
                hex: "#79513e",
                image: "assets/images/products/polka-abaya.jpg"
            },
            {
                name: "Black",
                hex: "#292323",
                image: "assets/images/products/printed-abaya.jpg"
            }
        ],

        sizes: ["S", "M", "L", "XL"],
        featured: true,
        availability: "available"
    },

    {
        id: "AMI002",
        name: "The Printed Abaya",
        category: "printed",
        collection: "The Print Edit",

        description: "Colour, character and creativity in one expressive piece.",
        details: "An expressive printed design for a distinctive and confident style.",

        image: "assets/images/products/printed-abaya.jpg",

        colors: [
            {
                name: "Multicolour",
                hex: "#b58b88",
                image: "assets/images/products/printed-abaya.jpg"
            }
        ],

        sizes: ["S", "M", "L", "XL"],
        featured: true,
        availability: "available"
    },

    {
        id: "AMI003",
        name: "The Signature Abaya",
        category: "signature",
        collection: "The Signature Edit",

        description: "Beautifully coordinated and effortlessly distinctive.",
        details: "A thoughtfully styled piece from the AMIYLA Signature Edit.",

        image: "assets/images/products/signature-abaya.jpg",

        colors: [
            {
                name: "Mauve",
                hex: "#927078",
                image: "assets/images/products/signature-abaya.jpg"
            },
            {
                name: "Cream",
                hex: "#e9dfd2",
                image: "assets/images/products/signature-abaya.jpg"
            }
        ],

        sizes: ["S", "M", "L", "XL"],
        featured: true,
        availability: "available"
    }
];
