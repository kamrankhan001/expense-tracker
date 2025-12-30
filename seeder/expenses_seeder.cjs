const fs = require('fs');
const path = require('path');

// 1. Define Categories with IDs
const categories = [
  { "id": 16, "name": "Business" },
  { "id": 24, "name": "Medical Expenses" },
  { "id": 25, "name": "Travel" },
  { "id": 5, "name": "Food" },
  { "id": 30, "name": "Dining Out" },
  { "id": 6, "name": "Health" },
  { "id": 36, "name": "Gym / Fitness" },
  { "id": 2, "name": "Clothing" },
  { "id": 7, "name": "Home" },
  { "id": 35, "name": "Household Items" },
  { "id": 17, "name": "Rental Income" },
  { "id": 15, "name": "Freelance" },
  { "id": 13, "name": "Salary" },
  { "id": 21, "name": "Bonus" },
  { "id": 22, "name": "Dividends" },
  { "id": 20, "name": "Interest Income" },
  { "id": 23, "name": "Taxes Refund" },
  { "id": 18, "name": "Gift Received" },
  { "id": 4, "name": "Entertainment" },
  { "id": 28, "name": "Electronics" },
  { "id": 1, "name": "Bills" },
  { "id": 3, "name": "Education" },
  { "id": 26, "name": "Pet Care" },
  { "id": 31, "name": "Transportation Fuel" },
  { "id": 32, "name": "Public Transport" },
  { "id": 11, "name": "Transport" },
  { "id": 12, "name": "Utilities" },
  { "id": 8, "name": "Insurance" },
  { "id": 10, "name": "Shopping" },
  { "id": 27, "name": "Subscriptions" },
  { "id": 9, "name": "Other" },
  { "id": 19, "name": "Cashback / Rewards" },
  { "id": 29, "name": "Grocery" },
  { "id": 34, "name": "Charity / Donations" }
];

const incomeCategories = [
    "Salary", "Rental Income", "Freelance", "Bonus", "Dividends", 
    "Interest Income", "Taxes Refund", "Gift Received", "Cashback / Rewards", "Business"
];

// Helper to check if a category is likely income
const isIncome = (catName) => incomeCategories.includes(catName);

// 2. Define Output Path (Going up one level from 'seeder' to root, then 'storage')
const expensesPath = path.join(__dirname, '..', 'storage', 'expenses.json');
let transactions = [];
let idCounter = 1;

// 3. Descriptions for randomizing titles
const descriptions = {
    "Food": ["Lunch", "Snacks", "Coffee", "Dinner", "Street Food"],
    "Dining Out": ["Restaurant Dinner", "Pizza Night", "Brunch", "Cafe Visit"],
    "Grocery": ["Weekly Groceries", "Supermarket Run", "Vegetables", "Daily Essentials"],
    "Transport": ["Taxi Ride", "Bus Fare", "Train Ticket", "Rickshaw"],
    "Transportation Fuel": ["Petrol", "Diesel", "CNG"],
    "Utilities": ["Electric Bill", "Water Bill", "Gas Bill"],
    "Bills": ["Phone Bill", "Internet Bill", "Cable TV"],
    "Shopping": ["Misc Shopping", "Home Decor", "Stationery"],
    "Clothing": ["New Shirt", "Winter Coat", "Shoes", "Sales Shopping"],
    "Electronics": ["Gadget", "Mobile Accessory", "Charger"],
    "Health": ["Medicine", "Doctor Visit", "Vitamins"],
    "Medical Expenses": ["Lab Test", "Checkup Fee", "Prescription"],
    "Gym / Fitness": ["Gym Fee", "Yoga Class", "Equipment"],
    "Entertainment": ["Movie Tickets", "Video Game", "Bowling"],
    "Subscriptions": ["Netflix", "Spotify", "Amazon Prime", "Software"],
    "Education": ["Course Fee", "Books", "Tutorial"],
    "Charity / Donations": ["Donation", "Skill Building Fund"],
    "Pet Care": ["Dog Food", "Cat Treat", "Vet Visit"],
    "Travel": ["Flight Booking", "Hotel Stay", "Tour Guide"],
    "Home": ["Rent Payment", "Minor Repair", "Gardening"],
    "Household Items": ["Cleaning Supplies", "Kitchenware", "Decor"],
    "Insurance": ["Health Insurance", "Car Insurance"],
    "Other": ["Miscellaneous", "Unknown Expense"]
};

// 4. Generate Data for 12 Months
for (let month = 0; month < 12; month++) {
    // A. Regular Monthly Salary (Income)
    transactions.push({
        id: idCounter++,
        title: "Monthly Salary",
        amount: 50000 + Math.floor(Math.random() * 5000),
        date: `2025-${String(month + 1).padStart(2, '0')}-02`,
        type: "income",
        category: "Salary",
        icon: "💰"
    });

    // B. Occasional Income (Freelance/Gift)
    if (Math.random() > 0.7) {
        transactions.push({
            id: idCounter++,
            title: "Freelance Project",
            amount: 5000 + Math.floor(Math.random() * 10000),
            date: `2025-${String(month + 1).padStart(2, '0')}-15`,
            type: "income",
            category: "Freelance",
            icon: "💰"
        });
    }

    // C. Random Expenses (15-25 per month)
    const numExpenses = 15 + Math.floor(Math.random() * 10); 
    
    for (let i = 0; i < numExpenses; i++) {
        // Pick a random category that is NOT predominantly income
        let catObj;
        do {
            catObj = categories[Math.floor(Math.random() * categories.length)];
        } while (isIncome(catObj.name));

        const catName = catObj.name;
        const potentialTitles = descriptions[catName] || [catName];
        const title = potentialTitles[Math.floor(Math.random() * potentialTitles.length)];
        
        // Random days between 3rd and 28th
        const day = 3 + Math.floor(Math.random() * 25); 
        const amount = -(200 + Math.floor(Math.random() * 4800)); // 200 to 5000 PKR

        transactions.push({
            id: idCounter++,
            title: title,
            amount: amount,
            date: `2025-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
            type: "expense",
            category: catName,
            icon: "💸"
        });
    }
}

// 5. Sort chronologically (Oldest first)
transactions.sort((a, b) => new Date(a.date) - new Date(b.date));

// 6. Write to File
fs.writeFileSync(expensesPath, JSON.stringify(transactions, null, 2));
console.log(`✅ Data Seeded! generated ${transactions.length} transactions.`);
console.log(`📂 Location: ${expensesPath}`);
