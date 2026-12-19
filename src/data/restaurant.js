const restaurant = {
  // General Information
  name: "Sol's on the Square",
  shortName: "SOL'S",
  cuisine: "Korean Cuisine",

  // Contact Information
  phone: "6082510116",
  displayPhone: "(608) 251-0116",
  email: "",
  instagram: "https://www.instagram.com/solsonthesquarewi/",

  // Location
  address: "117 E Mifflin St, Madison, WI 53703",
  mapsUrl: "https://www.google.com/maps/place/Sol's+on+the+Square/@43.0766624,-89.3835015,21z/data=!4m6!3m5!1s0x88065340a318543f:0xf9729a16caad16cb!8m2!3d43.0766456!4d-89.3834015!16s%2Fg%2F1yg6ngmwn",

  // Business Hours
  timezone: "America/Chicago",

  hours: {
    Monday: [
      { open: "11:00", close: "14:30" },
      { open: "17:00", close: "22:00" },
    ],
    Tuesday: [
      { open: "17:00", close: "22:00" },
    ],
    Wednesday: [
      { open: "11:00", close: "14:30" },
      { open: "17:00", close: "22:00" },
    ],
    Thursday: [
      { open: "11:00", close: "14:30" },
      { open: "17:00", close: "22:00" },
    ],
    Friday: [
      { open: "11:00", close: "14:30" },
      { open: "17:00", close: "22:00" },
    ],
    Saturday: [
      { open: "11:00", close: "22:00" },
    ],
    Sunday: [
      { open: "11:00", close: "21:00" },
    ],
  },

  // Holiday Hours
  specialHours: {},

    // Online Ordering
    ordering: {
    doordash:
        "https://www.doordash.com/store/sols-on-the-square-289042/",

    uberEats:
        "https://www.ubereats.com/store/sols-on-the-square/R9qz0XkeSMSDWf31TRL0yw",

    pickupDiscount: 10,
    },

  // Parking
  parking: {
    street:
      "Street parking is available in front of the restaurant and around the surrounding blocks. Please check posted signs for restrictions.",

    garage: {
      name: "Capitol Square North Garage",
      address: "200 E Mifflin St, Madison, WI 53703",
      website:
        "https://www.cityofmadison.com/parking/garages-lots/capitol-square-north-garage",
      mapsUrl: "https://www.google.com/maps/place/Capitol+Square+North+Garage/@43.0767334,-89.3838837,17z/data=!4m6!3m5!1s0x88065300119c8fd5:0x19822e363e042367!8m2!3d43.077771!4d-89.3832708!16s%2Fg%2F11p7d7f4dd",
    },
  },

  // Employment
  hiring: {
    isHiring: true,
    positions: [
      {
        title: "Server",
        description: "Good knowledge of Korean cuisine.",
      },
      {
        title: "Kitchen Cook",
        description: "Experience and knowledge in Korean cuisine",
      },
    ],
  },
}

export default restaurant