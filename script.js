// Car data array (same as before - Mercedes, BMW, etc.)
const cars = [
  { 
    name: "G-Wagon", 
    company: "Mercedes",
     images: ["mercedes-g-wagen.jpg"],
      info: { Engine: "3982cc V8", 
        Power: "577 bhp",
        Mileage: "8.1 kmpl",
         Seats: "5", Transmission: "Automatic", 
         Price: "₹ 2.5 Crore" 
        } },

  { name: "CLS", 
    company: "Mercedes",
     images: ["cls.jpg"],
      info: { Engine: "2999cc", 
        Power: "362 bhp",
        Mileage: "11 kmpl", 
        Seats: "5",
         Transmission: "Automatic",
          Price: "₹ 1.0 Crore" 
        } },

  { name: "Maybach", 
    company: "Mercedes",
     images: ["maybach.jpg"], 
     info: { Engine: "5980cc V12", 
      Power: "621 bhp", 
      Mileage: "7 kmpl",
       Seats: "5",
        Transmission: "Automatic",
         Price: "₹ 3.5 Crore"
         } },

  { name: "M3",
     company: "BMW", 
     images: ["M3.jpg"], 
     info: { Engine: "2993cc",
       Power: "473 bhp", 
       Mileage: "11 kmpl", 
       Seats: "5", 
       Transmission: "Manual/Automatic", 
       Price: "₹ 1.5 Crore"
       } },

  { name: "M4",
     company: "BMW",
      images: ["M4.jpg"],
       info: { Engine: "2993cc", 
        Power: "503 bhp", 
        Mileage: "10 kmpl",
         Seats: "4", 
         Transmission: "Automatic", 
         Price: "₹ 1.6 Crore" 
        } },

  { name: "M5",
     company: "BMW",
      images: ["M5.jpg"],
       info: { Engine: "4395cc V8",
         Power: "617 bhp", 
         Mileage: "9 kmpl",
          Seats: "5",
           Transmission: "Automatic",
            Price: "₹ 1.7 Crore"
           } },

  { name: "DB11",
     company: "Aston Martin", 
     images: ["AstonMartin.JPG"],
      info: { Engine: "5204cc V12", 
        Power: "600 bhp", 
        Mileage: "8 kmpl",
         Seats: "4", 
         Transmission: "Automatic",
          Price: "₹ 3.8 Crore"
         } },

  { name: "XC90", 
    company: "Volvo",
     images: ["Volvo.jpg"],
      info: { Engine: "1969cc",
         Power: "400 bhp", 
         Mileage: "17 kmpl", 
         Seats: "7", 
         Transmission: "Automatic",
          Price: "₹ 90 Lakh" 
        } },

  { name: "Chiron", 
    company: "Bugatti",
     images: ["Bugatti.jpg"],
      info: { Engine: "7993cc W16", 
        Power: "1500 bhp", 
        Mileage: "5 kmpl", 
        Seats: "2", 
        Transmission: "Automatic", 
        Price: "₹ 19 Crore" 
      } },

  { name: "911", 
    company: "Porsche", 
    images: ["Porsche.jpg"],
     info: { Engine: "2981cc", 
      Power: "450 bhp",
       Mileage: "11 kmpl",
        Seats: "4", 
        Transmission: "Automatic",
         Price: "₹ 1.8 Crore" 
        } },

  { name: "Supra",
     company: "Toyota",
      images: ["Toyota.jpg"], 
      info: { Engine: "2998cc",
         Power: "382 bhp",
          Mileage: "12 kmpl",
           Seats: "2", 
           Transmission: "Automatic",
            Price: "₹ 85 Lakh" 
          } },

  { name: "Civic",
     company: "Honda", 
     images: ["civic.jpg"],
      info: { Engine: "1996cc", 
        Power: "180 bhp", 
        Mileage: "16 kmpl",
         Seats: "5", 
         Transmission: "Manual/Automatic",
          Price: "₹ 20 Lakh"
         } },

  { name: "Camaro",
     company: "Chevrolet", 
     images: ["Chevrolet.jpg"],
      info: { Engine: "6200cc", 
        Power: "455 bhp",
         Mileage: "8 kmpl",
          Seats: "4", 
          Transmission: "Manual/Automatic",
           Price: "₹ 65 Lakh" 
          } },

  { name: "Swift", 
    company: "Suzuki",
     images: ["swift.jpg"], 
     info: { Engine: "1197cc", 
      Power: "88 bhp",
       Mileage: "23 kmpl", 
       Seats: "5", Transmission: "Manual/Automatic", 
       Price: "₹ 6 Lakh" 
      } }
      
];



// Show suggestions
function showSuggestions(query) {
  const suggestionsBox = document.getElementById("suggestions");
  suggestionsBox.innerHTML = "";
  if (!query) { suggestionsBox.style.display = "none"; return; }

  const suggestions = cars.filter(car => `${car.company} ${car.name}`.toLowerCase().includes(query.toLowerCase()));
  if (suggestions.length === 0) { suggestionsBox.style.display = "none"; return; }

  suggestions.forEach(car => {
    const div = document.createElement("div");
    div.innerText = `${car.company} ${car.name}`;
    div.onclick = () => {
      document.getElementById("searchInput").value = `${car.company} ${car.name}`;
      suggestionsBox.style.display = "none";
      searchCar();
    };
    suggestionsBox.appendChild(div);
  });

  suggestionsBox.style.display = "block";
}

// Search car
function searchCar() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  const filtered = cars.filter(car => {
    const fullName = `${car.company} ${car.name}`.toLowerCase();
    return car.name.toLowerCase().includes(input) || car.company.toLowerCase().includes(input) || fullName.includes(input);
  });

  if (filtered.length === 0) { resultsDiv.innerHTML = "<p>No car found!</p>"; return; }

  filtered.forEach(car => createCard(car, resultsDiv));
}

// Create card function
function createCard(car, container) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.currentIndex = 0;

  let imgsHTML = `
    <div class="carousel">
      <img src="${car.images[0]}" alt="${car.name}" id="img-${car.name.replace(/\s+/g,'')}">
     
    </div>
  `;

  let infoHTML = "";
  for (let key in car.info) infoHTML += `<p><strong>${key}:</strong> ${car.info[key]}</p>`;

  const rating = (Math.random() * (5 - 4) + 4).toFixed(1);
  let stars = "";
  for (let i = 0; i < Math.floor(rating); i++) stars += "★";
  if (rating % 1 >= 0.5) stars += "½";

  card.innerHTML = `<h2>${car.company} ${car.name}</h2>${imgsHTML}${infoHTML}<p class="rating">${stars} (${rating})</p><button class="book-btn" onclick="alert('Test Drive booked for ${car.company} ${car.name}!')">Book Test Drive</button>`;

  container.appendChild(card);
}



// Show Top Cars
function showTopCars() {
  const topDiv = document.getElementById("topCars");
  topDiv.innerHTML = "";

  const topCars = cars.slice(0, 4);
  topCars.forEach(car => createCard(car, topDiv));
}

// Load top cars on page load
window.onload = showTopCars;