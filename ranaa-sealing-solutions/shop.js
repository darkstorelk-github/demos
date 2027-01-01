// Everything the shop owner may want to change is in this file.

const SHOP = {
  name: "RANAA SEALING SOLUTIONS",       // the real business name
  whatsapp: "",                // digits only with country code, e.g. 94XXXXXXXXX
  phone: "",                   // as it should be shown
  instagram: "",               // full link to the page, e.g. https://www.instagram.com/...
  facebook: "",                // full link to the page
  address: "",
  hours: ""
};

const TYPES = {
  TC: "TC, rubber case, two lips",
  SC: "SC, rubber case, one lip",
  TB: "TB, metal case, two lips"
};
const MATERIALS = { NBR: "Nitrile (NBR)", FKM: "Viton type (FKM)", VMQ: "Silicone (VMQ)" };

// SAMPLE PRODUCTS: the codes and vehicles are made up. Replace them with the real list.
// size is [shaft, housing, width] in mm. fits says which vehicles use the seal, and where.
const PRODUCTS = [
  {
    code: "OS-20-35-7-TC-NBR", size: [20, 35, 7], type: "TC", material: "NBR",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 100", part: "Crankshaft" },
      { kind: "Motorcycles", vehicle: "Sample Bike 125", part: "Gearbox output" },
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Front wheel hub" }
    ]
  },
  {
    code: "OS-25-40-7-TC-NBR", size: [25, 40, 7], type: "TC", material: "NBR",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 100", part: "Gearbox output" },
      { kind: "Motorcycles", vehicle: "Sample Bike 125", part: "Front wheel hub" },
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Rear wheel hub" }
    ]
  },
  {
    code: "OS-25-47-7-SC-NBR", size: [25, 47, 7], type: "SC", material: "NBR",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 100", part: "Front wheel hub" },
      { kind: "Motorcycles", vehicle: "Sample Bike 125", part: "Rear wheel hub" },
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Crankshaft" }
    ]
  },
  {
    code: "OS-30-47-7-TC-NBR", size: [30, 47, 7], type: "TC", material: "NBR",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 125", part: "Rear wheel hub" },
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Crankshaft" },
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Gearbox output" }
    ]
  },
  {
    code: "OS-30-52-7-TC-FKM", size: [30, 52, 7], type: "TC", material: "FKM",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 125", part: "Crankshaft" },
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Gearbox output" },
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Front wheel hub" }
    ]
  },
  {
    code: "OS-35-52-7-TC-NBR", size: [35, 52, 7], type: "TC", material: "NBR",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 125", part: "Gearbox output" },
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Front wheel hub" },
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Rear wheel hub" }
    ]
  },
  {
    code: "OS-35-52-7-TC-FKM", size: [35, 52, 7], type: "TC", material: "FKM",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Front wheel hub" },
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Rear wheel hub" },
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Crankshaft" }
    ]
  },
  {
    code: "OS-40-55-7-SC-NBR", size: [40, 55, 7], type: "SC", material: "NBR",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Rear wheel hub" },
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Crankshaft" },
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Gearbox output" }
    ]
  },
  {
    code: "OS-40-62-7-TC-NBR", size: [40, 62, 7], type: "TC", material: "NBR",
    fits: [
      { kind: "Motorcycles", vehicle: "Sample Bike 150", part: "Crankshaft" },
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Gearbox output" },
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Front wheel hub" }
    ]
  },
  {
    code: "OS-45-62-8-TC-NBR", size: [45, 62, 8], type: "TC", material: "NBR",
    fits: [
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Gearbox output" },
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Front wheel hub" },
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Rear wheel hub" }
    ]
  },
  {
    code: "OS-50-72-8-TC-FKM", size: [50, 72, 8], type: "TC", material: "FKM",
    fits: [
      { kind: "Scooters", vehicle: "Sample Scooter 110", part: "Front wheel hub" },
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Rear wheel hub" },
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Crankshaft" }
    ]
  },
  {
    code: "OS-50-72-8-TB-NBR", size: [50, 72, 8], type: "TB", material: "NBR",
    fits: [
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Rear wheel hub" },
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Crankshaft" },
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Gearbox output" }
    ]
  },
  {
    code: "OS-55-72-8-TC-NBR", size: [55, 72, 8], type: "TC", material: "NBR",
    fits: [
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Crankshaft" },
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Gearbox output" },
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Front wheel hub" }
    ]
  },
  {
    code: "OS-60-80-8-TC-NBR", size: [60, 80, 8], type: "TC", material: "NBR",
    fits: [
      { kind: "Three-wheelers", vehicle: "Sample Three-wheeler 200", part: "Gearbox output" },
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Front wheel hub" },
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Rear wheel hub" }
    ]
  },
  {
    code: "OS-65-85-10-TC-VMQ", size: [65, 85, 10], type: "TC", material: "VMQ",
    fits: [
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Front wheel hub" },
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Rear wheel hub" },
      { kind: "Trucks and buses", vehicle: "Sample Truck 407", part: "Crankshaft" }
    ]
  },
  {
    code: "OS-70-90-10-TC-NBR", size: [70, 90, 10], type: "TC", material: "NBR",
    fits: [
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Rear wheel hub" },
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Crankshaft" },
      { kind: "Trucks and buses", vehicle: "Sample Truck 407", part: "Gearbox output" }
    ]
  },
  {
    code: "OS-80-100-10-TB-NBR", size: [80, 100, 10], type: "TB", material: "NBR",
    fits: [
      { kind: "Cars and vans", vehicle: "Sample Car 1000", part: "Crankshaft" },
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Gearbox output" },
      { kind: "Trucks and buses", vehicle: "Sample Truck 407", part: "Front wheel hub" }
    ]
  },
  {
    code: "OS-90-110-12-TC-NBR", size: [90, 110, 12], type: "TC", material: "NBR",
    fits: [
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Gearbox output" },
      { kind: "Trucks and buses", vehicle: "Sample Truck 407", part: "Front wheel hub" },
      { kind: "Tractors", vehicle: "Sample Tractor 35", part: "Rear wheel hub" }
    ]
  },
  {
    code: "OS-100-120-12-TC-FKM", size: [100, 120, 12], type: "TC", material: "FKM",
    fits: [
      { kind: "Cars and vans", vehicle: "Sample Van 1500", part: "Front wheel hub" },
      { kind: "Trucks and buses", vehicle: "Sample Truck 407", part: "Rear wheel hub" },
      { kind: "Tractors", vehicle: "Sample Tractor 35", part: "Crankshaft" }
    ]
  }
];
