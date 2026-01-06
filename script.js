let current = "";

const skins = {
  dry: {
    title: "Dry Skin 🌸",
    desc: "Feels tight, flaky & needs moisture.",
    tips: [
      "Use non-foaming cleanser",
      "Moisturizer with ceramides / HA",
      "Avoid hot water",
      "Cream-based sunscreen"
    ],
    affirmation: "My skin is healing and deeply nourished."
  },
  oily: {
    title: "Oily Skin 🌿",
    desc: "Shiny, acne-prone skin.",
    tips: [
      "Gel cleanser twice daily",
      "Oil-free moisturizer",
      "Niacinamide or salicylic acid",
      "Gel sunscreen"
    ],
    affirmation: "My skin is balanced and calm."
  },
  combo: {
    title: "Combination Skin 🌼",
    desc: "Oily T-zone & dry cheeks.",
    tips: [
      "Gentle cleanser",
      "Gel on oily areas",
      "Cream on dry areas",
      "Clay mask on T-zone"
    ],
    affirmation: "I give my skin exactly what it needs."
  }
};

function openSkin(type) {
  current = type;
  document.getElementById("home").classList.remove("active");
  document.getElementById("details").classList.add("active");

  document.getElementById("title").innerText = skins[type].title;
  document.getElementById("desc").innerText = skins[type].desc;

  const tips = document.getElementById("tips");
  tips.innerHTML = "";
  skins[type].tips.forEach(t => {
    const li = document.createElement("li");
    li.innerText = t;
    tips.appendChild(li);
  });

  document.getElementById("affirmation").innerText =
    "“" + skins[type].affirmation + "”";
}

function openProducts() {
  document.getElementById("details").classList.remove("active");
  document.getElementById("products").classList.add("active");
}

function goHome() {
  document.getElementById("details").classList.remove("active");
  document.getElementById("home").classList.add("active");
}

function goBack() {
  document.getElementById("products").classList.remove("active");
  document.getElementById("details").classList.add("active");
}
