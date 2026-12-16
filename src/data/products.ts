import type { Category, Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    price: 99,
    description:
      "Lightweight running shoes with responsive cushioning for daily training. The breathable mesh upper keeps feet comfortable on longer runs.",
    category: "Clothing",
    brand: "Nike",
    rating: 4.6,
    image: "/products/running-shoes.svg",
    reviews: [
      {
        id: "running-shoes-review-1",
        user: "Jordan",
        rating: 5,
        comment: "Comfortable from the first run and very lightweight.",
      },
      {
        id: "running-shoes-review-2",
        user: "Casey",
        rating: 4,
        comment: "Great everyday trainers with plenty of cushioning.",
      },
    ],
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    price: 129,
    description:
      "Over-ear wireless headphones deliver clear sound and rich bass for music and calls. Soft ear cushions and long battery life make them easy to wear all day.",
    category: "Electronics",
    brand: "Sony",
    rating: 4.7,
    image: "/products/wireless-headphones.svg",
    reviews: [
      {
        id: "wireless-headphones-review-1",
        user: "Morgan",
        rating: 5,
        comment: "The sound is crisp and the battery lasts for days.",
      },
      {
        id: "wireless-headphones-review-2",
        user: "Taylor",
        rating: 4,
        comment: "Comfortable fit and reliable Bluetooth connection.",
      },
    ],
  },
  {
    id: "backpack",
    title: "Backpack",
    price: 129,
    description:
      "A durable everyday backpack with a padded laptop sleeve and roomy main compartment. Multiple pockets keep smaller essentials organized.",
    category: "Clothing",
    brand: "Herschel",
    rating: 4.4,
    image: "/products/backpack.svg",
    reviews: [
      {
        id: "backpack-review-1",
        user: "Riley",
        rating: 5,
        comment: "Fits my laptop and everything I need for work.",
      },
      {
        id: "backpack-review-2",
        user: "Avery",
        rating: 4,
        comment: "Well made and comfortable, even when full.",
      },
    ],
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    price: 249,
    description:
      "Track workouts, activity, and sleep with this versatile smartwatch. Its bright display and useful notifications keep important information close at hand.",
    category: "Electronics",
    brand: "Apple",
    rating: 4.8,
    image: "/products/smartwatch.svg",
    reviews: [
      {
        id: "smartwatch-review-1",
        user: "Jamie",
        rating: 5,
        comment: "A helpful fitness companion with a clear display.",
      },
      {
        id: "smartwatch-review-2",
        user: "Drew",
        rating: 4,
        comment: "Easy to use and integrates smoothly with my phone.",
      },
    ],
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    price: 149,
    description:
      "Classic sunglasses with lightweight frames and UV-protective lenses. The timeless shape pairs easily with everyday outfits.",
    category: "Clothing",
    brand: "Ray-Ban",
    rating: 4.2,
    image: "/products/sunglasses.svg",
    reviews: [
      {
        id: "sunglasses-review-1",
        user: "Sam",
        rating: 5,
        comment: "A classic fit and excellent sun protection.",
      },
      {
        id: "sunglasses-review-2",
        user: "Alex",
        rating: 4,
        comment: "Lightweight and comfortable for everyday wear.",
      },
    ],
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    price: 499,
    description:
      "Capture detailed photos and smooth video with this compact digital camera. Simple controls make it a great choice for travel and everyday moments.",
    category: "Electronics",
    brand: "Canon",
    rating: 4.5,
    image: "/products/digital-camera.svg",
    reviews: [
      {
        id: "digital-camera-review-1",
        user: "Quinn",
        rating: 5,
        comment: "Takes sharp photos and is easy to carry around.",
      },
      {
        id: "digital-camera-review-2",
        user: "Robin",
        rating: 4,
        comment: "Great image quality with straightforward controls.",
      },
    ],
  },
  {
    id: "t-shirt",
    title: "T-shirt",
    price: 29,
    description:
      "A soft cotton T-shirt with a comfortable everyday fit. Its clean design makes it an easy layer for any season.",
    category: "Clothing",
    brand: "Zara",
    rating: 4.3,
    image: "/products/t-shirt.svg",
    reviews: [
      {
        id: "t-shirt-review-1",
        user: "Lee",
        rating: 5,
        comment: "Soft fabric and a fit that works with anything.",
      },
      {
        id: "t-shirt-review-2",
        user: "Dana",
        rating: 4,
        comment: "Good quality for the price and washes well.",
      },
    ],
  },
  {
    id: "smartphone",
    title: "Smartphone",
    price: 699,
    description: "Lorem ipsum dolor amet, consectetur euisagend.",
    category: "Electronics",
    brand: "Apple",
    rating: 4.5,
    image: "/products/smartphone.svg",
    reviews: [
      {
        id: "smartphone-review-1",
        user: "Cameron",
        rating: 5,
        comment: "Fast performance and a bright, sharp screen.",
      },
      {
        id: "smartphone-review-2",
        user: "Emerson",
        rating: 4,
        comment: "A dependable phone with an excellent camera.",
      },
    ],
  },
  {
    id: "coffee-maker",
    title: "Coffee Maker",
    price: 79,
    description:
      "Brew a fresh pot of coffee with this compact, easy-to-use coffee maker. Its removable filter basket makes cleanup simple.",
    category: "Home",
    brand: "Philips",
    rating: 4.6,
    image: "/products/coffee-maker.svg",
    reviews: [
      {
        id: "coffee-maker-review-1",
        user: "Blake",
        rating: 5,
        comment: "Makes a great cup and is simple to clean.",
      },
      {
        id: "coffee-maker-review-2",
        user: "Reese",
        rating: 4,
        comment: "A compact machine that works well every morning.",
      },
    ],
  },
  {
    id: "desk-lamp",
    title: "Desk Lamp",
    price: 39,
    description:
      "A modern desk lamp provides focused light for reading and working. The adjustable arm helps direct light exactly where you need it.",
    category: "Home",
    brand: "IKEA",
    rating: 4.4,
    image: "/products/desk-lamp.svg",
    reviews: [
      {
        id: "desk-lamp-review-1",
        user: "Skyler",
        rating: 5,
        comment: "Bright, adjustable, and a great fit for my desk.",
      },
      {
        id: "desk-lamp-review-2",
        user: "Parker",
        rating: 4,
        comment: "Simple design and easy to position.",
      },
    ],
  },
  {
    id: "table-fan",
    title: "Table Fan",
    price: 59,
    description:
      "A compact table fan helps keep your workspace cool with adjustable airflow. Its quiet operation is suitable for home or office use.",
    category: "Home",
    brand: "Honeywell",
    rating: 4.3,
    image: "/products/table-fan.svg",
    reviews: [
      {
        id: "table-fan-review-1",
        user: "Finley",
        rating: 5,
        comment: "Moves plenty of air without taking up much space.",
      },
      {
        id: "table-fan-review-2",
        user: "Rowan",
        rating: 4,
        comment: "Quiet and easy to adjust for my desk.",
      },
    ],
  },
  {
    id: "hoodie",
    title: "Hoodie",
    price: 49,
    description:
      "A soft fleece hoodie with a relaxed fit for cool days. The roomy front pocket keeps small essentials close by.",
    category: "Clothing",
    brand: "Uniqlo",
    rating: 4.7,
    image: "/products/hoodie.svg",
    reviews: [
      {
        id: "hoodie-review-1",
        user: "Kendall",
        rating: 5,
        comment: "Warm, soft, and comfortable without feeling bulky.",
      },
      {
        id: "hoodie-review-2",
        user: "Harper",
        rating: 4,
        comment: "A great everyday layer with a relaxed fit.",
      },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export const categories: Category[] = ["Electronics", "Clothing", "Home"];

export const brands: string[] = [
  ...new Set(products.map((product) => product.brand)),
].sort();

export const MIN_PRICE = 0;
export const MAX_PRICE = 1000;
