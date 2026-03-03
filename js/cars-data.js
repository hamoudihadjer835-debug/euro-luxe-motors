/* ============================================
   EURO LUXE MOTORS — Cars Database
   ============================================ */

const CARS = [
  {
    id: "bmw-m4-competition",
    brand: "BMW",
    brandKey: "bmw",
    subtitle: "M Division · Munich, Germany",
    name: "BMW M4 Competition xDrive Coupé",
    badge: "Featured",
    badgeClass: "",
    bodyType: "coupe",
    year: 2023,
    mileage: "12,400 mi",
    price: 98500,
    priceDisplay: "$98,500",
    acceleration: "3.5s",
    topSpeed: "180 mph",
    color: "Isle of Man Green",
    interior: "Merino Black Leather",
    vin: "WBS43AY04NCK12XXX",
    transmission: "8-Speed M-Steptronic",
    drive: "All-Wheel Drive (xDrive)",
    engine: "3.0L Inline-6 Bi-Turbo",
    power: "510 HP",
    torque: "479 lb-ft",
    emoji: "🚗",
    // ✅ صورة هذه السيارة — تتكرر 5 مرات حتى تضيف صور إضافية
    images: [
      { src: "../assets/images/bmw-m4.jpg", caption: "BMW M4 — Front View" },
      { src: "../assets/images/BMW M4 — Side Profile.jpg", caption: "BMW M4 — Side Profile" },
      { src: "../assets/images/BMW M4 — Rear View.jpg", caption: "BMW M4 — Rear View" },
      { src: "../assets/images/BMW M4 — Interior.jpg", caption: "BMW M4 — Interior" },
      { src: "../assets/images/BMW M4 — Engine.jpg", caption: "BMW M4 — Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "3.0L Inline-6 Bi-Turbo" },
        { label: "Power",        value: "510 HP @ 6,250 rpm" },
        { label: "Torque",       value: "479 lb-ft @ 2,750 rpm" },
        { label: "0–62 mph",     value: "3.5 seconds" },
        { label: "Top Speed",    value: "180 mph (limited)" },
        { label: "Transmission", value: "8-Speed M-Steptronic DCT" },
        { label: "Drive",        value: "All-Wheel Drive (xDrive)" }
      ],
      details: [
        { label: "Year",      value: "2023" },
        { label: "Mileage",   value: "12,400 miles" },
        { label: "Exterior",  value: "Isle of Man Green" },
        { label: "Interior",  value: "Merino Black Leather" },
        { label: "Body Type", value: "Coupé" },
        { label: "Seats",     value: "4 seats" },
        { label: "VIN",       value: "WBS43AY04NCK12XXX" }
      ],
      options: [
        { label: "M Carbon Exterior Package", value: "Included" },
        { label: "M Carbon Bucket Seats",     value: "Included" },
        { label: "Harman/Kardon Audio",       value: "Included" },
        { label: "20\" M Forged Wheels",      value: "Included" },
        { label: "M Track Package",           value: "Included" },
        { label: "Laser Headlights",          value: "Included" },
        { label: "Parking Assistant Plus",    value: "Included" }
      ]
    }
  },

  {
    id: "ferrari-f8-tributo",
    brand: "Ferrari",
    brandKey: "ferrari",
    subtitle: "Maranello · Ferrari S.p.A., Italy",
    name: "Ferrari F8 Tributo Spider Convertible",
    badge: "New Arrival",
    badgeClass: "new",
    bodyType: "convertible",
    year: 2022,
    mileage: "5,200 mi",
    price: 324000,
    priceDisplay: "$324,000",
    acceleration: "2.9s",
    topSpeed: "211 mph",
    color: "Rosso Corsa (Red)",
    interior: "Nero (Black) Leather",
    vin: "ZFF92LLA5N0264XXX",
    transmission: "7-Speed F1 DCT",
    drive: "Rear-Wheel Drive",
    engine: "3.9L Twin-Turbo V8",
    power: "710 HP",
    torque: "568 lb-ft",
    emoji: "🏎️",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/ferrari-f8.jpg", caption: "Ferrari F8 — Front View" },
      { src: "../assets/images/Ferrari F8 — Side Profile.jpg", caption: "Ferrari F8 — Side Profile" },
      { src: "../assets/images/Ferrari F8 — Rear View.jpg", caption: "Ferrari F8 — Rear View" },
      { src: "../assets/images/Ferrari F8 — Interior.jpg", caption: "Ferrari F8 — Interior" },
      { src: "../assets/images/Ferrari F8 — V8 Engine.jpg", caption: "Ferrari F8 — V8 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "3.9L Twin-Turbocharged V8" },
        { label: "Power",        value: "710 HP @ 8,000 rpm" },
        { label: "Torque",       value: "568 lb-ft @ 3,250 rpm" },
        { label: "0–62 mph",     value: "2.9 seconds" },
        { label: "Top Speed",    value: "211 mph" },
        { label: "Transmission", value: "7-Speed F1 DCT" },
        { label: "Drive",        value: "Rear-Wheel Drive" }
      ],
      details: [
        { label: "Year",      value: "2022" },
        { label: "Mileage",   value: "5,200 miles" },
        { label: "Exterior",  value: "Rosso Corsa (Red)" },
        { label: "Interior",  value: "Nero Black Leather" },
        { label: "Body Type", value: "Convertible Spider" },
        { label: "Roof",      value: "Retractable Hardtop" },
        { label: "VIN",       value: "ZFF92LLA5N0264XXX" }
      ],
      options: [
        { label: "Carbon Fiber Package", value: "Included" },
        { label: "Racing Seats",         value: "Included" },
        { label: "JBL Premium Audio",    value: "Included" },
        { label: "20\" Forged Wheels",   value: "Included" },
        { label: "Apple CarPlay",        value: "Included" },
        { label: "Launch Control",       value: "Included" },
        { label: "Side Cameras",         value: "Included" }
      ]
    }
  },

  {
    id: "porsche-911-turbo-s",
    brand: "Porsche",
    brandKey: "porsche",
    subtitle: "Stuttgart · Porsche AG, Germany",
    name: "Porsche 911 Turbo S Cabriolet",
    badge: "Featured",
    badgeClass: "",
    bodyType: "convertible",
    year: 2023,
    mileage: "8,100 mi",
    price: 248000,
    priceDisplay: "$248,000",
    acceleration: "2.7s",
    topSpeed: "205 mph",
    color: "GT Silver Metallic",
    interior: "Black/Bordeaux Red Leather",
    vin: "WP0CB2A99PS773XXX",
    transmission: "8-Speed PDK",
    drive: "All-Wheel Drive",
    engine: "3.8L Flat-6 Bi-Turbo",
    power: "640 HP",
    torque: "590 lb-ft",
    emoji: "🚘",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/porsche-911.jpg", caption: "Porsche 911 — Front View" },
      { src: "../assets/images/Porsche 911 — Side Profile.jpg", caption: "Porsche 911 — Side Profile" },
      { src: "../assets/images/Porsche 911 — Rear View.jpg", caption: "Porsche 911 — Rear View" },
      { src: "../assets/images/Porsche 911 — Interior.jpg", caption: "Porsche 911 — Interior" },
      { src: "../assets/images/Porsche 911 — Flat-6 Engine.jpg", caption: "Porsche 911 — Flat-6 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "3.8L Flat-6 Bi-Turbo" },
        { label: "Power",        value: "640 HP @ 6,750 rpm" },
        { label: "Torque",       value: "590 lb-ft @ 2,500 rpm" },
        { label: "0–62 mph",     value: "2.7 seconds" },
        { label: "Top Speed",    value: "205 mph" },
        { label: "Transmission", value: "8-Speed PDK" },
        { label: "Drive",        value: "All-Wheel Drive (4WD)" }
      ],
      details: [
        { label: "Year",      value: "2023" },
        { label: "Mileage",   value: "8,100 miles" },
        { label: "Exterior",  value: "GT Silver Metallic" },
        { label: "Interior",  value: "Black/Bordeaux Red" },
        { label: "Body Type", value: "Cabriolet" },
        { label: "Roof",      value: "Electric Soft-Top" },
        { label: "VIN",       value: "WP0CB2A99PS773XXX" }
      ],
      options: [
        { label: "Sport Chrono Package",  value: "Included" },
        { label: "Burmester Audio",       value: "Included" },
        { label: "21\" Turbo S Wheels",   value: "Included" },
        { label: "Front Axle Lift",       value: "Included" },
        { label: "Night Vision Assist",   value: "Included" },
        { label: "Ceramic Brakes (PCCB)", value: "Included" },
        { label: "Carbon Interior Pack",  value: "Included" }
      ]
    }
  },

  {
    id: "bmw-m8-gran-coupe",
    brand: "BMW",
    brandKey: "bmw",
    subtitle: "M Division · Munich, Germany",
    name: "BMW M8 Gran Coupé Competition",
    badge: "New",
    badgeClass: "new",
    bodyType: "sedan",
    year: 2024,
    mileage: "3,800 mi",
    price: 152000,
    priceDisplay: "$152,000",
    acceleration: "3.2s",
    topSpeed: "190 mph",
    color: "Frozen Marina Bay Blue",
    interior: "Full Merino Leather",
    vin: "WBS83CH09NCE22XXX",
    transmission: "8-Speed M-DCT",
    drive: "All-Wheel Drive (xDrive)",
    engine: "4.4L V8 Bi-Turbo",
    power: "617 HP",
    torque: "553 lb-ft",
    emoji: "🚗",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/BMW M8 Gran Coupé Competition.jpg", caption: "BMW M8 — Front View" },
      { src: "../assets/images/BMW M8 — Side Profile.jpg", caption: "BMW M8 — Side Profile" },
      { src: "../assets/images/BMW M8 — Rear View.jpg", caption: "BMW M8 — Rear View" },
      { src: "../assets/images/BMW M8 — Interior.jpg", caption: "BMW M8 — Interior" },
      { src: "../assets/images/BMW M8 — V8 Engine.jpg", caption: "BMW M8 — V8 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "4.4L V8 Bi-Turbo" },
        { label: "Power",        value: "617 HP @ 6,000 rpm" },
        { label: "Torque",       value: "553 lb-ft @ 1,800 rpm" },
        { label: "0–62 mph",     value: "3.2 seconds" },
        { label: "Top Speed",    value: "190 mph" },
        { label: "Transmission", value: "8-Speed M-Steptronic DCT" },
        { label: "Drive",        value: "xDrive AWD" }
      ],
      details: [
        { label: "Year",      value: "2024" },
        { label: "Mileage",   value: "3,800 miles" },
        { label: "Exterior",  value: "Frozen Marina Bay Blue" },
        { label: "Interior",  value: "Full Merino Leather" },
        { label: "Body Type", value: "Gran Coupé (4-door)" },
        { label: "Seats",     value: "5 seats" },
        { label: "VIN",       value: "WBS83CH09NCE22XXX" }
      ],
      options: [
        { label: "M Carbon Exterior Pack", value: "Included" },
        { label: "Bowers & Wilkins Audio", value: "Included" },
        { label: "20\" M Forged Wheels",   value: "Included" },
        { label: "Executive Package",      value: "Included" },
        { label: "Laser Headlights",       value: "Included" },
        { label: "M Driver's Package",     value: "Included" },
        { label: "Driving Assistant Pro",  value: "Included" }
      ]
    }
  },

  {
    id: "ferrari-812-gts",
    brand: "Ferrari",
    brandKey: "ferrari",
    subtitle: "Special Series · Maranello, Italy",
    name: "Ferrari 812 GTS Spider V12",
    badge: "Limited",
    badgeClass: "limited",
    bodyType: "coupe",
    year: 2023,
    mileage: "2,100 mi",
    price: 498000,
    priceDisplay: "$498,000",
    acceleration: "3.0s",
    topSpeed: "211 mph",
    color: "Giallo Modena (Yellow)",
    interior: "Cuoio Leather",
    vin: "ZFF86NFA3N0264YYY",
    transmission: "7-Speed F1-DCT",
    drive: "Rear-Wheel Drive",
    engine: "6.5L Naturally Aspirated V12",
    power: "789 HP",
    torque: "530 lb-ft",
    emoji: "🏎️",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/Ferrari 812 GTS Spider V12.jpg", caption: "Ferrari 812 GTS — Front View" },
      { src: "../assets/images/Ferrari 812 GTS — Side Profile.jpg", caption: "Ferrari 812 GTS — Side Profile" },
      { src: "../assets/images/Ferrari 812 GTS — Rear View.jpg", caption: "Ferrari 812 GTS — Rear View" },
      { src: "../assets/images/Ferrari 812 GTS — Interior.jpg", caption: "Ferrari 812 GTS — Interior" },
      { src: "../assets/images/Ferrari 812 GTS — V12 Engine.jpg", caption: "Ferrari 812 GTS — V12 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "6.5L Naturally Aspirated V12" },
        { label: "Power",        value: "789 HP @ 8,500 rpm" },
        { label: "Torque",       value: "530 lb-ft @ 7,000 rpm" },
        { label: "0–62 mph",     value: "3.0 seconds" },
        { label: "Top Speed",    value: "211 mph" },
        { label: "Transmission", value: "7-Speed F1-DCT" },
        { label: "Drive",        value: "Rear-Wheel Drive" }
      ],
      details: [
        { label: "Year",      value: "2023" },
        { label: "Mileage",   value: "2,100 miles" },
        { label: "Exterior",  value: "Giallo Modena" },
        { label: "Interior",  value: "Cuoio Leather" },
        { label: "Body Type", value: "Spider Convertible" },
        { label: "Roof",      value: "Electric Soft-Top" },
        { label: "VIN",       value: "ZFF86NFA3N0264YYY" }
      ],
      options: [
        { label: "Tailor Made Program",  value: "Full Custom" },
        { label: "Carbon Racing Seats",  value: "Included" },
        { label: "Scuderia Shields",     value: "Included" },
        { label: "20\" Diamond Wheels",  value: "Included" },
        { label: "Ferrari HIFI System",  value: "Included" },
        { label: "Racing Exhaust",       value: "Included" },
        { label: "Carbon Fiber Package", value: "Full" }
      ]
    }
  },

  {
    id: "porsche-cayenne-turbo-gt",
    brand: "Porsche",
    brandKey: "porsche",
    subtitle: "Cayenne · Porsche AG, Germany",
    name: "Porsche Cayenne Turbo GT Coupé",
    badge: "Featured",
    badgeClass: "",
    bodyType: "suv",
    year: 2022,
    mileage: "6,700 mi",
    price: 186000,
    priceDisplay: "$186,000",
    acceleration: "3.3s",
    topSpeed: "186 mph",
    color: "Chalk (Light Grey)",
    interior: "Alcantara/Leather Black",
    vin: "WP1AF2AY3NDA66XXX",
    transmission: "8-Speed Tiptronic S",
    drive: "All-Wheel Drive",
    engine: "4.0L V8 Bi-Turbo",
    power: "660 HP",
    torque: "627 lb-ft",
    emoji: "🚘",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/Porsche Cayenne Turbo GT Coupé.jpg", caption: "Porsche Cayenne — Front View" },
      { src: "../assets/images/Porsche Cayenne — Side Profile.jpg", caption: "Porsche Cayenne — Side Profile" },
      { src: "../assets/images/Porsche Cayenne — Rear View.jpg", caption: "Porsche Cayenne — Rear View" },
      { src: "../assets/images/Porsche Cayenne — Interior.jpg", caption: "Porsche Cayenne — Interior" },
      { src: "../assets/images/Porsche Cayenne — V8 Engine.jpg", caption: "Porsche Cayenne — V8 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "4.0L V8 Bi-Turbo" },
        { label: "Power",        value: "660 HP @ 5,750 rpm" },
        { label: "Torque",       value: "627 lb-ft @ 2,300 rpm" },
        { label: "0–62 mph",     value: "3.3 seconds" },
        { label: "Top Speed",    value: "186 mph" },
        { label: "Transmission", value: "8-Speed Tiptronic S" },
        { label: "Drive",        value: "All-Wheel Drive" }
      ],
      details: [
        { label: "Year",      value: "2022" },
        { label: "Mileage",   value: "6,700 miles" },
        { label: "Exterior",  value: "Chalk (Light Grey)" },
        { label: "Interior",  value: "Alcantara/Leather Black" },
        { label: "Body Type", value: "SUV Coupé" },
        { label: "Seats",     value: "5 seats" },
        { label: "VIN",       value: "WP1AF2AY3NDA66XXX" }
      ],
      options: [
        { label: "GT Package",             value: "Included" },
        { label: "Carbon Fiber Roof",      value: "Included" },
        { label: "22\" GT Special Wheels", value: "Included" },
        { label: "Burmester 3D Audio",     value: "Included" },
        { label: "Ceramic Brakes",         value: "Included" },
        { label: "Air Suspension",         value: "Included" },
        { label: "Surround View Camera",   value: "Included" }
      ]
    }
  },

  {
    id: "lamborghini-urus-performante",
    brand: "Lamborghini",
    brandKey: "lamborghini",
    subtitle: "Sant'Agata Bolognese · Italy",
    name: "Lamborghini Urus Performante",
    badge: "New",
    badgeClass: "new",
    bodyType: "suv",
    year: 2024,
    mileage: "4,400 mi",
    price: 310000,
    priceDisplay: "$310,000",
    acceleration: "3.3s",
    topSpeed: "190 mph",
    color: "Verde Citrea (Green)",
    interior: "Black/Green Leather",
    vin: "ZPBUA1ZL4RLA16XXX",
    transmission: "8-Speed Automatic",
    drive: "All-Wheel Drive",
    engine: "4.0L V8 Bi-Turbo",
    power: "666 HP",
    torque: "627 lb-ft",
    emoji: "🐂",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/lamborghini-urus.jpg", caption: "Lamborghini Urus — Front View" },
      { src: "../assets/images/Lamborghini Urus — Side Profile.jpg", caption: "Lamborghini Urus — Side Profile" },
      { src: "../assets/images/Lamborghini Urus — Rear View.jpg", caption: "Lamborghini Urus — Rear View" },
      { src: "../assets/images/Lamborghini Urus — Interior.jpg", caption: "Lamborghini Urus — Interior" },
      { src: "../assets/images/Lamborghini Urus — V8 Engine.jpg", caption: "Lamborghini Urus — V8 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "4.0L V8 Bi-Turbo" },
        { label: "Power",        value: "666 HP @ 6,000 rpm" },
        { label: "Torque",       value: "627 lb-ft @ 2,300 rpm" },
        { label: "0–62 mph",     value: "3.3 seconds" },
        { label: "Top Speed",    value: "190 mph" },
        { label: "Transmission", value: "8-Speed Automatic" },
        { label: "Drive",        value: "All-Wheel Drive" }
      ],
      details: [
        { label: "Year",      value: "2024" },
        { label: "Mileage",   value: "4,400 miles" },
        { label: "Exterior",  value: "Verde Citrea" },
        { label: "Interior",  value: "Black/Green Leather" },
        { label: "Body Type", value: "Super SUV" },
        { label: "Seats",     value: "5 seats" },
        { label: "VIN",       value: "ZPBUA1ZL4RLA16XXX" }
      ],
      options: [
        { label: "Performante Package",  value: "Full" },
        { label: "Carbon Aerokit",       value: "Included" },
        { label: "22\" Taigete Wheels",  value: "Included" },
        { label: "Bang & Olufsen Audio", value: "Included" },
        { label: "Titanium Exhaust",     value: "Included" },
        { label: "Carbon Interior Trim", value: "Included" },
        { label: "Night Vision",         value: "Included" }
      ]
    }
  },

  {
    id: "mercedes-amg-gt63s",
    brand: "Mercedes-AMG",
    brandKey: "mercedes",
    subtitle: "AMG Division · Affalterbach, Germany",
    name: "Mercedes-AMG GT 63 S E Performance",
    badge: "Featured",
    badgeClass: "",
    bodyType: "coupe",
    year: 2023,
    mileage: "7,900 mi",
    price: 218000,
    priceDisplay: "$218,000",
    acceleration: "2.9s",
    topSpeed: "196 mph",
    color: "Obsidian Black Metallic",
    interior: "Nappa Leather AMG Red",
    vin: "W1K2EB8Y4PA00XXXX",
    transmission: "9-Speed AMG Speedshift",
    drive: "All-Wheel Drive (4MATIC+)",
    engine: "4.0L V8 Bi-Turbo + Electric Motor",
    power: "843 HP",
    torque: "1,033 lb-ft",
    emoji: "⭐",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/Mercedes-AMG GT 63.jpg", caption: "Mercedes-AMG GT 63 — Front View" },
      { src: "../assets/images/Mercedes-AMG GT 63 — Side Profile.jpg", caption: "Mercedes-AMG GT 63 — Side Profile" },
      { src: "../assets/images/Mercedes-AMG GT 63 — Rear View.jpg", caption: "Mercedes-AMG GT 63 — Rear View" },
      { src: "../assets/images/Mercedes-AMG GT 63 — Interior.jpg", caption: "Mercedes-AMG GT 63 — Interior" },
      { src: "../assets/images/Mercedes-AMG GT 63 — V8 Engine.jpg", caption: "Mercedes-AMG GT 63 — V8 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "4.0L V8 Bi-Turbo + Motor" },
        { label: "Power",        value: "843 HP (combined)" },
        { label: "Torque",       value: "1,033 lb-ft (combined)" },
        { label: "0–62 mph",     value: "2.9 seconds" },
        { label: "Top Speed",    value: "196 mph" },
        { label: "Transmission", value: "9-Speed AMG Speedshift" },
        { label: "Drive",        value: "4MATIC+ AWD" }
      ],
      details: [
        { label: "Year",      value: "2023" },
        { label: "Mileage",   value: "7,900 miles" },
        { label: "Exterior",  value: "Obsidian Black Metallic" },
        { label: "Interior",  value: "Nappa Leather Red" },
        { label: "Body Type", value: "GT 4-Door Coupé" },
        { label: "Seats",     value: "4 seats" },
        { label: "VIN",       value: "W1K2EB8Y4PA00XXXX" }
      ],
      options: [
        { label: "AMG Aerodynamics Package", value: "Included" },
        { label: "Burmester 3D Surround",    value: "Included" },
        { label: "21\" AMG Forged Wheels",   value: "Included" },
        { label: "Carbon Fiber Package",     value: "Included" },
        { label: "AMG Track Pace App",       value: "Included" },
        { label: "Ceramic Composite Brakes", value: "Included" },
        { label: "Head-Up Display",          value: "Included" }
      ]
    }
  },

  {
    id: "aston-martin-dbs-770",
    brand: "Aston Martin",
    brandKey: "aston",
    subtitle: "Gaydon · Aston Martin Lagonda, UK",
    name: "Aston Martin DBS 770 Ultimate",
    badge: "Limited",
    badgeClass: "limited",
    bodyType: "coupe",
    year: 2024,
    mileage: "1,200 mi",
    price: 290000,
    priceDisplay: "$290,000",
    acceleration: "3.4s",
    topSpeed: "211 mph",
    color: "Magnetic Silver",
    interior: "Full Leather Obsidian Black",
    vin: "SCFRMLAW9PGJ16XXX",
    transmission: "8-Speed ZF Automatic",
    drive: "Rear-Wheel Drive",
    engine: "5.2L V12 Twin-Turbo",
    power: "770 HP",
    torque: "664 lb-ft",
    emoji: "🎯",
    // ✅ صورة هذه السيارة
    images: [
      { src: "../assets/images/Aston Martin DBS 770 Ultimate.jpg", caption: "Aston Martin DBS 770 — Front View" },
      { src: "../assets/images/Aston Martin DBS 770 — Side Profile.jpg", caption: "Aston Martin DBS 770 — Side Profile" },
      { src: "../assets/images/Aston Martin DBS 770 — Rear View.jpg", caption: "Aston Martin DBS 770 — Rear View" },
      { src: "../assets/images/Aston Martin DBS 770 — Interior.jpg", caption: "Aston Martin DBS 770 — Interior" },
      { src: "../assets/images/Aston Martin DBS 770 — V12 Engine.jpg", caption: "Aston Martin DBS 770 — V12 Engine" }
    ],
    specs: {
      performance: [
        { label: "Engine",       value: "5.2L V12 Twin-Turbo" },
        { label: "Power",        value: "770 HP @ 6,500 rpm" },
        { label: "Torque",       value: "664 lb-ft @ 1,800 rpm" },
        { label: "0–62 mph",     value: "3.4 seconds" },
        { label: "Top Speed",    value: "211 mph" },
        { label: "Transmission", value: "8-Speed ZF Touchtronic" },
        { label: "Drive",        value: "Rear-Wheel Drive" }
      ],
      details: [
        { label: "Year",      value: "2024" },
        { label: "Mileage",   value: "1,200 miles" },
        { label: "Exterior",  value: "Magnetic Silver" },
        { label: "Interior",  value: "Full Leather Obsidian" },
        { label: "Body Type", value: "Grand Tourer Coupé" },
        { label: "Seats",     value: "4 seats (2+2)" },
        { label: "VIN",       value: "SCFRMLAW9PGJ16XXX" }
      ],
      options: [
        { label: "Ultimate Specification", value: "Full" },
        { label: "Carbon Fiber Bodywork",  value: "Full Kit" },
        { label: "21\" 10-Spoke Wheels",   value: "Diamond Turned" },
        { label: "Naim for Aston Audio",   value: "Included" },
        { label: "Sports Plus Seats",      value: "Included" },
        { label: "Titanium Exhaust",       value: "Included" },
        { label: "Q by Aston Martin",      value: "Bespoke" }
      ]
    }
  }
];

function getCarById(id) {
  return CARS.find(c => c.id === id) || null;
}