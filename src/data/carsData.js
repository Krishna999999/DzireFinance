// Indicative on-road price ranges in INR (₹), for display only — always
// confirm current pricing with the showroom. `image` is left undefined on
// purpose: CarImage.jsx renders an elegant placeholder until a real photo
// is dropped into /public/images/cars (see the README in that folder).

let _id = 0
const nextId = () => `car-${++_id}`

function car({ brand, model, type, fuel, year, price, tag, image }) {
  return {
    id: nextId(),
    brand,
    model,
    type,
    fuel,
    year,
    price, // numeric, in INR
    tag: tag || null,
    image: image || null
  }
}

const carsData = [
  // ---------------- Maruti Suzuki ----------------
  car({ brand: 'Maruti', model: 'Swift', type: 'Hatchback', fuel: 'Petrol', year: 2023, price: 650000, tag: 'Best Seller' }),
  car({ brand: 'Maruti', model: 'Dzire', type: 'Sedan', fuel: 'Petrol', year: 2023, price: 720000, tag: 'Best Seller' }),
  car({ brand: 'Maruti', model: 'Baleno', type: 'Premium Hatchback', fuel: 'Petrol', year: 2023, price: 750000 }),
  car({ brand: 'Maruti', model: 'Brezza', type: 'Compact SUV', fuel: 'Petrol', year: 2023, price: 950000, tag: 'Trending' }),
  car({ brand: 'Maruti', model: 'Ertiga', type: 'MUV', fuel: 'Petrol', year: 2023, price: 980000 }),
  car({ brand: 'Maruti', model: 'Fronx', type: 'Crossover SUV', fuel: 'Petrol', year: 2023, price: 850000, tag: 'New Arrival' }),
  car({ brand: 'Maruti', model: 'WagonR', type: 'Hatchback', fuel: 'Petrol/CNG', year: 2022, price: 580000 }),
  car({ brand: 'Maruti', model: 'Alto K10', type: 'Hatchback', fuel: 'Petrol', year: 2023, price: 450000, tag: 'Budget Pick' }),

  // ---------------- Hyundai ----------------
  car({ brand: 'Hyundai', model: 'i10 Nios', type: 'Hatchback', fuel: 'Petrol', year: 2022, price: 600000 }),
  car({ brand: 'Hyundai', model: 'i20', type: 'Premium Hatchback', fuel: 'Petrol', year: 2023, price: 780000 }),
  car({ brand: 'Hyundai', model: 'Aura', type: 'Sedan', fuel: 'Petrol/CNG', year: 2022, price: 750000 }),
  car({ brand: 'Hyundai', model: 'Verna', type: 'Sedan', fuel: 'Petrol', year: 2023, price: 1150000, tag: 'Trending' }),
  car({ brand: 'Hyundai', model: 'Creta', type: 'SUV', fuel: 'Petrol/Diesel', year: 2023, price: 1180000, tag: 'Best Seller' }),
  car({ brand: 'Hyundai', model: 'Venue', type: 'Compact SUV', fuel: 'Petrol', year: 2023, price: 820000 }),
  car({ brand: 'Hyundai', model: 'Alcazar', type: 'SUV', fuel: 'Diesel', year: 2023, price: 1650000 }),

  // ---------------- Tata ----------------
  car({ brand: 'Tata', model: 'Punch', type: 'Micro SUV', fuel: 'Petrol', year: 2023, price: 650000, tag: 'New Arrival' }),
  car({ brand: 'Tata', model: 'Nexon', type: 'Compact SUV', fuel: 'Petrol/Diesel', year: 2023, price: 850000, tag: 'Best Seller' }),
  car({ brand: 'Tata', model: 'Harrier', type: 'SUV', fuel: 'Diesel', year: 2023, price: 1550000 }),
  car({ brand: 'Tata', model: 'Safari', type: 'SUV', fuel: 'Diesel', year: 2023, price: 1650000 }),
  car({ brand: 'Tata', model: 'Tiago', type: 'Hatchback', fuel: 'Petrol/CNG', year: 2022, price: 560000, tag: 'Budget Pick' }),
  car({ brand: 'Tata', model: 'Tigor', type: 'Sedan', fuel: 'Petrol/CNG', year: 2022, price: 630000 }),
  car({ brand: 'Tata', model: 'Altroz', type: 'Premium Hatchback', fuel: 'Petrol', year: 2023, price: 700000 }),

  // ---------------- Kia ----------------
  car({ brand: 'Kia', model: 'Sonet', type: 'Compact SUV', fuel: 'Petrol/Diesel', year: 2023, price: 800000 }),
  car({ brand: 'Kia', model: 'Seltos', type: 'SUV', fuel: 'Petrol/Diesel', year: 2023, price: 1100000, tag: 'Trending' }),
  car({ brand: 'Kia', model: 'Carens', type: 'MUV', fuel: 'Petrol/Diesel', year: 2023, price: 1090000 }),

  // ---------------- Toyota ----------------
  car({ brand: 'Toyota', model: 'Innova Crysta', type: 'MUV', fuel: 'Diesel', year: 2022, price: 1900000 }),
  car({ brand: 'Toyota', model: 'Innova Hycross', type: 'MUV', fuel: 'Petrol Hybrid', year: 2023, price: 1950000, tag: 'New Arrival' }),
  car({ brand: 'Toyota', model: 'Fortuner', type: 'SUV', fuel: 'Diesel', year: 2023, price: 3300000, tag: 'Premium' }),
  car({ brand: 'Toyota', model: 'Glanza', type: 'Hatchback', fuel: 'Petrol', year: 2023, price: 700000 }),
  car({ brand: 'Toyota', model: 'Urban Cruiser', type: 'Compact SUV', fuel: 'Petrol', year: 2022, price: 950000 }),

  // ---------------- Mahindra ----------------
  car({ brand: 'Mahindra', model: 'XUV300', type: 'Compact SUV', fuel: 'Petrol/Diesel', year: 2022, price: 900000 }),
  car({ brand: 'Mahindra', model: 'XUV700', type: 'SUV', fuel: 'Petrol/Diesel', year: 2023, price: 1500000, tag: 'Trending' }),
  car({ brand: 'Mahindra', model: 'Scorpio-N', type: 'SUV', fuel: 'Diesel', year: 2023, price: 1400000, tag: 'Best Seller' }),
  car({ brand: 'Mahindra', model: 'Thar', type: 'Off-Roader SUV', fuel: 'Diesel', year: 2023, price: 1300000, tag: 'Premium' }),
  car({ brand: 'Mahindra', model: 'Bolero', type: 'SUV', fuel: 'Diesel', year: 2022, price: 980000 })
]

export const brandList = ['All', ...Array.from(new Set(carsData.map((c) => c.brand)))]

export default carsData
