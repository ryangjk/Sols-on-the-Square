// ==================================================
// FOOD MENU
// ==================================================

const foodMenu = [

  // ==================== APPETIZERS ====================

  {
    id: "appetizers",
    title: "Appetizers",
    items: [
      {
        id: "A-1",
        name: "Pajeon",
        koreanName: "파전",
        description:
          "Crispy scallion Korean pancake (choice of seafood or kimchi)",
        price: "15.99",
      },
      {
        id: "A-2",
        name: "Chicken Wings",
        koreanName: "치킨윙",
        description:
          "Extra crispy Korean-style fried chicken (8pcs) (plain or marinated w/ sweet soy garlic sauce)",
        price: "17.99 / 19.99",
      },
      {
        id: "A-3",
        name: "Tteokbokki",
        koreanName: "떡볶이",
        description:
          "Chewy rice cakes & fish cakes simmered in a sweet and spicy sauce (add mozzarella cheese $2.00)",
        price: "14.99",
      },
      {
        id: "A-4",
        name: "Goon Mandu (6pcs/10pcs)",
        koreanName: "군만두",
        description:
          "Fried dumplings (choice of pork or veggie)",
        price: "8.99 / 11.99",
      },
      {
        id: "A-5",
        name: "Jjin Mandu (6pcs/10pcs)",
        koreanName: "찐만두",
        description:
          "Steamed veggie dumplings",
        price: "8.99 / 11.99",
      },
      {
        id: "A-6",
        name: "Ojingeoh Twigim",
        koreanName: "오징어튀김",
        description:
          "Deep fried tender squid",
        price: "11.99",
      },
      {
        id: "A-7",
        name: "Saewoo Twigim",
        koreanName: "새우튀김",
        description:
          "Deep fried shrimp (6pcs)",
        price: "11.99",
      },
      {
        id: "A-8",
        name: "Gyeran Jjim",
        koreanName: "계란찜",
        description:
          "Fluffy Korean steamed egg with tender squid",
        price: "9.99",
        advisory: true,
      },
      {
        id: "A-9",
        name: "Gim Mari",
        koreanName: "김말이",
        description:
          "Crispy Korean seaweed rolls filled with glass noodles (6pcs)",
        price: "9.99",
      },
      {
        id: "A-10",
        name: "Takoyaki",
        koreanName: "타코야끼",
        description:
          "Japanese octopus-filled balls with takoyaki sauce (8pcs)",
        price: "9.99",
      },
      {
        id: "A-11",
        name: "Edamame",
        koreanName: "에다마메",
        description:
          "Steamed young soybeans lightly seasoned with sea salt",
        price: "7.99",
      },
      {
        id: "A-12",
        name: "Egg Roll",
        koreanName: "에그롤",
        description:
          "Deep fried chicken egg rolls (2pcs)",
        price: "5.99",
      },
    ],
  },

  // ==================== RICE BOWL ====================

  {
    id: "rice-bowl",
    title: "Rice Bowl",
    items: [
      {
        id: "R-1",
        name: "Bibimbap",
        koreanName: "비빔밥",
        description:
          "Korean mixed rice w/ 6 vegetables, egg & choice of beef, pork, chicken, squid, tofu or fish roe",
        price: "16.99",
        advisory: true,
      },
      {
        id: "R-2",
        name: "Dolsot Bibimbap",
        koreanName: "돌솥비빔밥",
        description:
          "Korean mixed rice served in a hot stone bowl w/ 6 vegetables, egg & choice of beef, pork, chicken, squid, tofu or fish roe",
        price: "17.99",
        advisory: true,
      },
      {
        id: "R-3",
        name: "Ojingeoh Deopbap",
        koreanName: "오징어덮밥",
        description:
          "Spicy stir-fried squid over rice",
        price: "16.99",
      },
      {
        id: "R-4",
        name: "Curry Deopbap",
        koreanName: "카레덮밥",
        description:
          "Korean-style curry over rice w/ choice of beef, pork or chicken",
        price: "15.99",
      },
      {
        id: "R-5",
        name: "Kimchi Tofu Deopbap",
        koreanName: "김치두부덮밥",
        description:
          "Rice bowl topped with stir-fried kimchi and tofu",
        price: "15.99",
      },
      {
        id: "R-6",
        name: "Bokkeumbap",
        koreanName: "볶음밥",
        description:
          "Stir-fried rice with vegetables, egg, and your choice of kimchi, beef, pork, chicken or shrimp",
        price: "15.99",
        advisory: true,
      },
    ],
    extras: [
      { name: "Extra protein", price: "2.50" },
      { name: "Extra rice", price: "1.50" },
      { name: "Extra egg", price: "1.00" },
    ],
  },

  // ==================== MEAT ====================

  {
    id: "meat",
    title: "Meat",
    items: [
      {
        id: "M-1",
        name: "Galbi Gui",
        koreanName: "갈비구이",
        description:
          "Korean-style grilled short ribs marinated in a sweet sauce",
        price: "31.99",
      },
      {
        id: "M-2",
        name: "Sooyook",
        koreanName: "수육",
        description:
          "Tender Korean-style boiled pork belly with dipping sauce",
        price: "30.99",
      },
      {
        id: "M-3",
        name: "Bulgogi",
        koreanName: "불고기",
        description:
          "Thinly sliced beef marinated in a sweet sauce",
        price: "25.99",
      },
      {
        id: "M-4",
        name: "Jeyuk Bokkeum",
        koreanName: "제육볶음",
        description:
          "Thinly sliced pork stir-fried in a spicy sauce",
        price: "24.99",
      },
      {
        id: "M-5",
        name: "Osam Bulgogi",
        koreanName: "오삼불고기",
        description:
          "Stir-fried squid and pork in a spicy sauce",
        price: "24.99",
      },
      {
        id: "M-6",
        name: "Ojingeoh Bokkeum",
        koreanName: "오징어볶음",
        description:
          "Stir-fried squid in a spicy sauce",
        price: "19.99",
      },
      {
        id: "M-7",
        name: "Chicken Teriyaki",
        koreanName: "치킨데리야끼",
        description:
          "Grilled chicken glazed with sweet teriyaki sauce",
        price: "18.99",
      },
      {
        id: "M-8",
        name: "Donkatsu",
        koreanName: "돈까스",
        description:
          "Deep fried pork or chicken cutlets served w/ egg",
        price: "20.99",
      },
      {
        id: "M-9",
        name: "Dwaeji Galbi",
        koreanName: "돼지갈비",
        description:
          "Korean BBQ marinated pork back ribs",
        price: "25.99",
      },
    ],
  },

  // ==================== NOODLE ====================

  {
    id: "noodle",
    title: "Noodle",
    items: [
      {
        id: "N-1",
        name: "Japchae",
        koreanName: "잡채",
        description:
          "Stir-fried glass noodles w/ vegetables and choice of beef or tofu",
        price: "18.99",
      },
      {
        id: "N-2",
        name: "Kalguksu",
        koreanName: "칼국수",
        description:
          "Traditional Korean wheat noodles in a rich, savory broth w/ choice of beef, seafood or vegetables",
        price: "16.99",
      },
      {
        id: "N-3",
        name: "Udon",
        koreanName: "우동",
        description:
          "Japanese-style thick, chewy wheat noodles in a light, savory broth w/ choice of beef, seafood or vegetables",
        price: "16.99",
      },
      {
        id: "N-4",
        name: "Bokkeum Udon",
        koreanName: "볶음우동",
        description:
          "Stir-fried spicy udon noodles (vegetables / seafood)",
        price: "16.99 / 18.99",
      },
      {
        id: "N-5",
        name: "Jajang-myeon",
        koreanName: "짜장면",
        description:
          "Chewy wheat noodles w/ savory Korean black bean sauce, topped w/ cucumber and egg. Choice of beef, pork, seafood or vegetables",
        price: "16.99",
      },
    ],
  },

  // ==================== SOUP ====================

  {
    id: "soup",
    title: "Soup",
    items: [
      {
        id: "S-1",
        name: "Galbitang",
        koreanName: "갈비탕",
        description:
          "Traditional Korean soup with tender beef short ribs and a savory clear broth (regular / ginseng)",
        price: "24.99 / 26.99",
      },
      {
        id: "S-2",
        name: "Budae Jjigae",
        koreanName: "부대찌개",
        description:
          "Spicy Korean army stew with Spam, sausage, pork bacon, tofu, vegetables, and ramen",
        price: "20.99",
      },
      {
        id: "S-3",
        name: "Kimchi Jjigae",
        koreanName: "김치찌개",
        description:
          "Spicy kimchi stew with pork bacon and tofu",
        price: "16.99",
      },
      {
        id: "S-4",
        name: "Soondubu Jjigae",
        koreanName: "순두부찌개",
        description:
          "Spicy soft tofu soup with egg, seafood and vegetables",
        price: "17.99",
        advisory: true,
      },
      {
        id: "S-5",
        name: "Gamjatang",
        koreanName: "감자탕",
        description:
          "Spicy pork bone stew with potatoes and cabbage",
        price: "17.99",
      },
      {
        id: "S-6",
        name: "Altang",
        koreanName: "알탕",
        description:
          "Spicy seafood stew with fish roe, soft roe, and vegetables",
        price: "23.99",
      },
      {
        id: "S-7",
        name: "Yukgaejang",
        koreanName: "육개장",
        description:
          "Spicy shredded beef soup with egg, vegetables and fernbrake",
        price: "18.99",
        advisory: true,
      },
      {
        id: "S-8",
        name: "Mandu Guk",
        koreanName: "만두국",
        description:
          "Dumpling soup with beef broth and egg",
        price: "17.99",
        advisory: true,
      },
      {
        id: "S-9",
        name: "Ugeoji Sagoltang",
        koreanName: "우거지사골탕",
        description:
          "Beef short rib soup with napa cabbage and savory soybean paste",
        price: "19.99",
      },
      {
        id: "S-10",
        name: "Bulgogi Ddukbaegi",
        koreanName: "불고기뚝배기",
        description:
          "Sweet soy broth with marinated beef, glass noodles, rice cakes, and vegetables",
        price: "22.99",
      },
      {
        id: "S-11",
        name: "Samgyetang",
        koreanName: "삼계탕",
        description:
          "Whole young chicken with rice, ginseng, garlic, and jujubes in a rich broth, served with green onions, salt, and black pepper on the side",
        price: "26.99",
      },
    ],
  },

  // ==================== JEONGOL ====================

  {
    id: "jeongol",
    title: "Jeongol",
    notes: [
      "All Jeongol (hot pot) dishes serve 2–3 people and include 2 bowls of steamed rice.",
      "A table burner is provided so the dish can be cooked and enjoyed at your table.",
    ],
    items: [
      {
        id: "J-1",
        name: "Budae Jjigae Jeongol",
        koreanName: "부대찌개전골",
        description:
          "Korean army stew with Spam, sausage, bacon, tofu, onions, green onions, and ramen",
        price: "38.99",
      },
      {
        id: "J-2",
        name: "Bulgogi Jeongol",
        koreanName: "불고기전골",
        description:
          "Marinated beef hot pot with glass noodles, rice cakes, carrots, zucchini, onions, green onions, and mushrooms",
        price: "39.99",
      },
      {
        id: "J-3",
        name: "Gamjatang Jeongol",
        koreanName: "감자탕전골",
        description:
          "Spicy pork bone hot pot with potatoes and cabbage",
        price: "38.99",
      },
      {
        id: "J-4",
        name: "Dwaeji Galbi Kimchi Jjim",
        koreanName: "돼지갈비김치찜",
        description:
          "Tender pork ribs braised with whole, well-fermented kimchi in a rich, spicy sauce",
        price: "40.99",
      },
      {
        id: "J-5",
        name: "Dakbokkeumtang",
        koreanName: "닭볶음탕",
        description:
          "Tender chicken braised in a spicy sauce with potatoes, sweet potatoes, carrots, onions, and green onions",
        price: "38.99",
      },
      {
        id: "J-6",
        name: "Tteokbokki Jeongol",
        koreanName: "떡볶이전골",
        description:
          "Spicy rice cake hot pot with fish cakes, pork sausage, eggs, vegetable dumplings, carrots, onions, green onions, glass noodles, and ramen",
        price: "35.99",
      },
    ],
    extras: [
      { name: "Extra protein", price: "5.00" },
      { name: "Extra rice", price: "1.50" },
    ],
  },
]


// ==================================================
// DRINK MENU
// ==================================================

const drinkMenu = [

  // ==================== WATER & SODA ====================

  {
    id: "water-soda",
    title: "Water & Soda",
    items: [
      {
        id: "D-1",
        name: "Bottled Sparkling Water",
        price: "1.99",
      },
      {
        id: "D-2",
        name: "Canned Soda",
        description:
          "Coke, Diet Coke, Sprite, Ginger Ale",
        price: "1.99",
      },
    ],
  },

  // ==================== KOREAN DRINKS ====================

  {
    id: "korean-drinks",
    title: "Canned Korean Drinks",
    items: [
      {
        id: "D-3",
        name: "Sikhye",
        description:
          "Traditional Korean sweet rice beverage with a refreshing, mildly sweet taste",
        price: "2.50",
      },
      {
        id: "D-4",
        name: "Saengbae",
        description:
          "Refreshing pear drink with finely blended Korean pear pieces and a naturally sweet flavor",
        price: "2.50",
      },
      {
        id: "D-5",
        name: "Bongbong",
        description:
          "Sweet grape juice with real grape pieces for a refreshing texture",
        price: "3.00",
      },
      {
        id: "D-6",
        name: "Milkis",
        description:
          "Popular Korean soft drink with a creamy, sweet flavor and a refreshing fizzy finish",
        options: "Original (yogurt) or Strawberry",
        price: "2.50",
      },
    ],
  },

  // ==================== COFFEE & TEA ====================

  {
    id: "coffee-tea",
    title: "Coffee & Tea (Hot or Iced)",
    items: [
      {
        id: "D-7",
        name: "Black Tea",
        price: "1.99",
      },
      {
        id: "D-8",
        name: "Green Tea",
        price: "1.99",
      },
      {
        id: "D-9",
        name: "Korean Street Coffee",
        description:
          "Sweet and creamy Korean-style instant coffee made with coffee, milk powder, and sugar",
        price: "4.99",
      },
      {
        id: "D-10",
        name: "Honey Ginger Tea",
        description:
          "Sweet and comforting ginger tea with honey",
        price: "4.99",
      },
      {
        id: "D-11",
        name: "Honey Yuzu Tea",
        description:
          "Sweet and refreshing tea made with Korean citron, a citrus fruit similar to lemon",
        price: "4.99",
      },
      {
        id: "D-12",
        name: "Red Ginseng Tea",
        description:
          "Light herbal tea made with Korean red ginseng, known for its traditional wellness benefits",
        price: "4.99",
      },
    ],
  },

  // ==================== BOTTLED BEER ====================

  {
    id: "beer",
    title: "Bottled Beer",
    items: [
      {
        id: "D-13",
        name: "Cass",
        type: "Korean Lager",
        abv: "4.5%",
        description:
          "Light and refreshing Korean lager, widely enjoyed in Somaek, a popular mix of beer and soju",
        size: "350ml / 500ml",
        price: "5.99 / 7.99",
      },
      {
        id: "D-14",
        name: "Kloud",
        type: "Korean Lager",
        abv: "5.0%",
        description:
          "Premium Korean lager with a richer flavor and fuller body",
        size: "500ml",
        price: "7.99",
      },
      {
        id: "D-15",
        name: "Terra",
        type: "Korean Lager",
        abv: "4.6%",
        description:
          "Refreshing Korean lager with a clean taste and a crisp, extra-fizzy finish",
        size: "500ml",
        price: "7.99",
      },
      {
        id: "D-16",
        name: "Spotted Cow",
        type: "Pale Ale",
        abv: "4.8%",
        price: "5.99",
      },
      {
        id: "D-17",
        name: "Sapporo",
        type: "Pilsner",
        abv: "4.9%",
        price: "5.99",
      },
      {
        id: "D-18",
        name: "Tsingtao",
        type: "Lager",
        abv: "4.7%",
        price: "5.99",
      },
    ],
  },

  // ==================== SOJU ====================

  {
    id: "soju",
    title: "Soju – Korean Distilled Spirit",
    items: [
      {
        id: "D-19",
        name: "Chamisul Fresh",
        abv: "16%",
        description:
          "Classic Korean soju with a clean and smooth finish",
        price: "14.99",
      },
      {
        id: "D-20",
        name: "Jinro Is Back",
        abv: "16%",
        description:
          "A modern take on classic Korean soju with a smooth, clean, and refreshing taste",
        price: "14.99",
      },
      {
        id: "D-21",
        name: "Flavored Soju",
        abv: "16%",
        options:
          "Choice of grape, grapefruit, plum, peach, yogurt, lemon, or strawberry",
        price: "14.99",
      },
      {
        id: "D-22",
        name: "Soju Tasting Shots",
        options: "1 shot / 3 shots",
        price: "2.50 / 7.00",
      },
    ],
  },

  // ==================== KOREAN RICE WINE ====================

  {
    id: "korean-wine",
    title: "Korean Rice Wine",
    items: [
      {
        id: "D-23",
        name: "Makgeolli",
        abv: "6%",
        description:
          "Traditional Korean unfiltered rice wine with a creamy texture and a lightly sweet, refreshing taste",
        price: "14.99",
      },
      {
        id: "D-24",
        name: "Chungha",
        abv: "13%",
        description:
          "Clear Korean rice wine with a smooth, clean taste. Lighter and easier to enjoy than soju, with a flavor similar to Japanese sake",
        price: "14.99",
      },
      {
        id: "D-25",
        name: "Bokbunja",
        abv: "14%",
        description:
          "A sweet, fruity Korean wine made from black raspberries with a smooth finish and rich berry flavor",
        price: "24.99",
      },
    ],
  },

  // ==================== WINE ====================

  {
    id: "wine",
    title: "Glass of Wine",
    items: [
      {
        id: "D-26",
        name: "Red Wine",
        price: "11.99",
      },
      {
        id: "D-27",
        name: "White Wine",
        price: "10.99",
      },
    ],
    notes: [
      "Wine selections may vary based on availability.",
    ],
  },
]


// ==================================================
// MENU NOTES & DISCLAIMERS
// ==================================================

const menuNotes = {
  food: [
    {
      id: "dietary",
      text: "Dishes can be modified to meet dietary restrictions. Please ask your server and they will be happy to assist you.",
    },
    {
      id: "banchan",
      text: "Complimentary banchan (side dishes) will come with every main dish and can be refilled upon request.",
    },
    {
      id: "gratuity",
      text: "For parties of 5 or more, an 18% gratuity will automatically be added to the final receipt.",
    },
    {
      id: "takeout",
      text: "10% discount for every takeout order.",
    },
  ],

  foodAdvisory:
    "Whether dining out or preparing at home, consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.",

  alcohol: {
    title: "Please Drink Responsibly.",
    text: "Excessive drinking is harmful to your health. ID verification may be required. We reserve the right to refuse alcohol service.",
  },
}


// ==================================================
// EXPORTS
// ==================================================

export { foodMenu, drinkMenu, menuNotes }