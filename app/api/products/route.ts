import { NextResponse } from 'next/server';

// Unified product database with all categories
const ALL_PRODUCTS = [
  // plywood products
  {
    product_name: "15mm Commercial plywood",
    provider: "Greenply Industries",
    price_per_unit: 55,
    category: "plywood"
  },
  {
    product_name: "18mm Marine Grade plywood",
    provider: "Century Ply",
    price_per_unit: 90,
    category: "plywood"
  },
  {
    product_name: "12mm BWR Grade plywood",
    provider: "Kitply Industries",
    price_per_unit: 48,
    category: "plywood"
  },
  {
    product_name: "18mm Commercial plywood",
    provider: "Action Tesa",
    price_per_unit: 62,
    category: "plywood"
  },
  {
    product_name: "6mm MR Grade plywood",
    provider: "Greenply Industries",
    price_per_unit: 35,
    category: "plywood"
  },

  // Cement products
  {
    product_name: "OPC 53 Grade Cement",
    provider: "UltraTech",
    price_per_unit: 420,
    category: "cement"
  },
  {
    product_name: "PPC Cement",
    provider: "ACC Limited",
    price_per_unit: 385,
    category: "cement"
  },
  {
    product_name: "Ready Mix Concrete M25",
    provider: "RMC Readymix",
    price_per_unit: 5500,
    category: "cement"
  },
  {
    product_name: "White Cement",
    provider: "Birla White",
    price_per_unit: 650,
    category: "cement"
  },
  {
    product_name: "OPC 43 Grade Cement",
    provider: "Ambuja Cement",
    price_per_unit: 395,
    category: "cement"
  },

  // Steel products
  {
    product_name: "TMT Bars 12mm Fe500",
    provider: "Tata Steel",
    price_per_unit: 58,
    category: "steel"
  },
  {
    product_name: "Structural Steel ISMC 100",
    provider: "JSW Steel",
    price_per_unit: 65,
    category: "steel"
  },
  {
    product_name: "MS Plates 10mm",
    provider: "SAIL",
    price_per_unit: 55,
    category: "steel"
  },
  {
    product_name: "TMT Bars 16mm Fe550",
    provider: "Jindal Steel",
    price_per_unit: 62,
    category: "steel"
  },
  {
    product_name: "Structural Steel Angle 50x50x6mm",
    provider: "Tata Steel",
    price_per_unit: 54,
    category: "steel"
  },

  // Tiles products
  {
    product_name: "Ceramic Floor Tiles 600x600mm",
    provider: "Kajaria Ceramics",
    price_per_unit: 45,
    category: "tiles"
  },
  {
    product_name: "Vitrified Tiles 800x800mm",
    provider: "Somany Ceramics",
    price_per_unit: 85,
    category: "tiles"
  },
  {
    product_name: "Marble Effect Tiles 600x1200mm",
    provider: "Nitco Tiles",
    price_per_unit: 125,
    category: "tiles"
  },
  {
    product_name: "Granite Tiles 600x600mm",
    provider: "Johnson Tiles",
    price_per_unit: 95,
    category: "tiles"
  },
  {
    product_name: "Ceramic Wall Tiles 300x450mm",
    provider: "Kajaria Ceramics",
    price_per_unit: 32,
    category: "tiles"
  },

  // Pipes products
  {
    product_name: "PVC Pipes 110mm (4 inch)",
    provider: "Astral Pipes",
    price_per_unit: 185,
    category: "pipes"
  },
  {
    product_name: "CPVC Pipes 20mm (3/4 inch)",
    provider: "Supreme Industries",
    price_per_unit: 45,
    category: "pipes"
  },
  {
    product_name: "GI Pipes 25mm (1 inch)",
    provider: "Tata Pipes",
    price_per_unit: 120,
    category: "pipes"
  },
  {
    product_name: "MS Pipes 50mm (2 inch)",
    provider: "Apollo Pipes",
    price_per_unit: 240,
    category: "pipes"
  },
  {
    product_name: "PVC Pipes 75mm (3 inch)",
    provider: "Finolex Pipes",
    price_per_unit: 135,
    category: "pipes"
  },

  // Electrical products
  {
    product_name: "Copper Wire 2.5 sq mm",
    provider: "Polycab",
    price_per_unit: 28,
    category: "electrical"
  },
  {
    product_name: "Electrical Cable 3 Core 4 sq mm",
    provider: "Havells",
    price_per_unit: 65,
    category: "electrical"
  },
  {
    product_name: "Modular Switch 2-Way",
    provider: "Legrand",
    price_per_unit: 85,
    category: "electrical"
  },
  {
    product_name: "MCB 32A Single Pole",
    provider: "Schneider Electric",
    price_per_unit: 175,
    category: "electrical"
  },
  {
    product_name: "Copper Wire 1.5 sq mm",
    provider: "Finolex Cables",
    price_per_unit: 18,
    category: "electrical"
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryParam = searchParams.get('category');

  // If no category param, return all products
  if (!categoryParam) {
    return NextResponse.json(ALL_PRODUCTS);
  }

  // Parse comma-separated categories
  const requestedCategories = categoryParam
    .split(',')
    .map(cat => cat.trim().toLowerCase());

  // Filter by category
  const matchedProducts = ALL_PRODUCTS.filter(product =>
    requestedCategories.includes(product.category.toLowerCase())
  );

  return NextResponse.json(matchedProducts);
}
