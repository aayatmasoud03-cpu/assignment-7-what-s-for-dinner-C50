var recipes = [
  {
    title: "Grilled Salmon",
    desc: "Herb-crusted Atlantic salmon fillet with lemon garlic butter and roasted asparagus",
    img: "images/istockphoto-1281404116-612x612.jpg",
    rating: "4.9",
    reviews: "(410 reviews)",
    prep: "10 min",
    cook: "15 min",
    servings: "2 people",
    difficulty: "Easy",
    category: "Seafood",
    ingredients: [
      "2 salmon fillets",
      "1 bunch asparagus, trimmed",
      "2 tablespoons olive oil",
      "2 tablespoons butter, melted",
      "3 cloves garlic, minced",
      "1 lemon, sliced",
      "Salt and black pepper"
    ],
    instructions: [
      "Season salmon fillets and asparagus with olive oil, salt, and pepper.",
      "Preheat grill or pan over medium-high heat.",
      "Grill salmon skin-side down for 6 minutes, then flip and cook 4 minutes.",
      "Grill asparagus alongside salmon for 5 minutes until tender.",
      "Drizzle melted garlic butter and fresh lemon juice before serving."
    ],
    nutrition: {
      calories: "460 kcal",
      protein: "40g",
      carbs: "8g",
      fat: "30g",
      fiber: "4g",
      sodium: "390mg"
    },
    tips: [
      "Pat salmon dry before seasoning for a crispy skin",
      "Do not move the salmon for the first 5 minutes so it does not stick"
    ]
  },
  {
    title: "Margherita Pizza",
    desc: "Classic Italian thin-crust pizza with fresh mozzarella, tomato sauce, and basil",
    img: "images/fresh-neapolitan-margherita-pizza-melting-260nw-2761059009.webp",
    rating: "4.8",
    reviews: "(520 reviews)",
    prep: "20 min",
    cook: "12 min",
    servings: "3 people",
    difficulty: "Medium",
    category: "Italian",
    ingredients: [
      "1 pizza dough ball",
      "1/2 cup crushed San Marzano tomatoes",
      "200g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "2 tablespoons extra virgin olive oil",
      "1 clove garlic, grated",
      "Pinch of sea salt"
    ],
    instructions: [
      "Preheat oven to its highest temperature (250°C) with a baking tray inside.",
      "Stretch pizza dough into a 12-inch circle on parchment paper.",
      "Spread tomato sauce mixed with garlic and salt evenly over the dough.",
      "Top with fresh mozzarella slices and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden, then garnish with fresh basil."
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbs: "68g",
      fat: "22g",
      fiber: "3g",
      sodium: "720mg"
    },
    tips: [
      "Add fresh basil after baking so the leaves stay green and fragrant",
      "Drain fresh mozzarella well so the pizza does not get soggy"
    ]
  },
  {
    title: "Fettuccine Alfredo",
    desc: "Creamy parmesan pasta tossed with tender grilled chicken breast",
    img: "images/images.jpg",
    rating: "4.7",
    reviews: "(385 reviews)",
    prep: "15 min",
    cook: "15 min",
    servings: "2 people",
    difficulty: "Easy",
    category: "Pasta",
    ingredients: [
      "250g fettuccine pasta",
      "1 chicken breast, sliced",
      "1 cup heavy cream",
      "1/2 cup grated parmesan cheese",
      "3 tablespoons butter",
      "2 cloves garlic, minced",
      "Fresh parsley and black pepper"
    ],
    instructions: [
      "Boil fettuccine in salted water until al dente, then drain.",
      "Season chicken slices with salt and pepper and cook in a pan until golden.",
      "In the same pan, melt butter and sauté garlic for 30 seconds.",
      "Pour in heavy cream and simmer for 3 minutes, then stir in parmesan cheese.",
      "Toss pasta and chicken in the creamy sauce and garnish with parsley."
    ],
    nutrition: {
      calories: "690 kcal",
      protein: "38g",
      carbs: "56g",
      fat: "34g",
      fiber: "2g",
      sodium: "650mg"
    },
    tips: [
      "Use freshly grated parmesan so the sauce melts smoothly",
      "Save a splash of pasta water to loosen the sauce if it gets too thick"
    ]
  }
];

var currentIndex = 0;

function displayRecipe(index) {
  var r = recipes[index];
  document.getElementById("recipeImg").src = r.img;
  document.getElementById("recipeRating").innerText = r.rating;
  document.getElementById("recipeReviews").innerText = r.reviews;
  document.getElementById("prepTime").innerText = r.prep;
  document.getElementById("cookTime").innerText = r.cook;
  document.getElementById("servings").innerText = r.servings;
  document.getElementById("tagDifficulty").innerText = r.difficulty;
  document.getElementById("tagCategory").innerText = r.category;
  document.getElementById("recipeTitle").innerText = r.title;
  document.getElementById("recipeDesc").innerText = r.desc;

  var btns = document.getElementsByClassName("tab-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove("active");
  }
  btns[0].classList.add("active");
  showTab("ingredients");
}

function showTab(tabName, btnElement) {
  if (btnElement) {
    var btns = document.getElementsByClassName("tab-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.remove("active");
    }
    btnElement.classList.add("active");
  }

  var r = recipes[currentIndex];
  var container = document.getElementById("tabContent");
  var html = "";

  switch (tabName) {
    case "ingredients":
      html = '<div class="list-box">';
      for (var i = 0; i < r.ingredients.length; i++) {
        html += '<div class="list-item"><span class="num-circle">' + (i + 1) + '</span><span>' + r.ingredients[i] + '</span></div>';
      }
      html += '</div>';
      break;

    case "instructions":
      for (var i = 0; i < r.instructions.length; i++) {
        html += '<div class="step-item"><div class="step-box">' + (i + 1) + '</div><p>' + r.instructions[i] + '</p></div>';
      }
      break;

    case "nutrition":
      html = '<div class="nutrition-grid">' +
        '<div class="nut-card"><span><i class="fa-solid fa-fire" style="color:#ff5722;"></i> Calories</span><strong>' + r.nutrition.calories + '</strong></div>' +
        '<div class="nut-card"><span><i class="fa-solid fa-dumbbell" style="color:#2563eb;"></i> Protein</span><strong>' + r.nutrition.protein + '</strong></div>' +
        '<div class="nut-card"><span><i class="fa-solid fa-wheat-awn" style="color:#d97706;"></i> Carbohydrates</span><strong>' + r.nutrition.carbs + '</strong></div>' +
        '<div class="nut-card"><span><i class="fa-solid fa-droplet" style="color:#dc2626;"></i> Fat</span><strong>' + r.nutrition.fat + '</strong></div>' +
        '<div class="nut-card"><span><i class="fa-solid fa-seedling" style="color:#16a34a;"></i> Fiber</span><strong>' + r.nutrition.fiber + '</strong></div>' +
        '<div class="nut-card"><span><i class="fa-solid fa-cube" style="color:#db2777;"></i> Sodium</span><strong>' + r.nutrition.sodium + '</strong></div>' +
      '</div>';
      break;

    case "tips":
      for (var i = 0; i < r.tips.length; i++) {
        html += '<div class="tip-card"><i class="fa-solid fa-circle-check"></i><span>' + r.tips[i] + '</span></div>';
      }
      break;
  }

  container.innerHTML = html;
}

function getRandomRecipe() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  while (randomIndex === currentIndex) {
    randomIndex = Math.floor(Math.random() * recipes.length);
  }
  currentIndex = randomIndex;
  displayRecipe(currentIndex);
}

displayRecipe(0);