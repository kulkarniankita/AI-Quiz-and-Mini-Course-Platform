import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";

config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// Base grocery items across categories
const categories: Record<string, string[]> = {
  Fruits: [
    "Apple", "Banana", "Orange", "Grape", "Strawberry", "Blueberry", "Raspberry",
    "Blackberry", "Mango", "Pineapple", "Watermelon", "Cantaloupe", "Honeydew",
    "Peach", "Plum", "Nectarine", "Apricot", "Cherry", "Kiwi", "Papaya",
    "Guava", "Passion Fruit", "Dragon Fruit", "Lychee", "Pomegranate",
    "Fig", "Date", "Coconut", "Lemon", "Lime", "Grapefruit", "Tangerine",
    "Clementine", "Mandarin", "Kumquat", "Persimmon", "Starfruit",
    "Jackfruit", "Durian", "Rambutan", "Mangosteen", "Plantain",
    "Cranberry", "Gooseberry", "Elderberry", "Boysenberry", "Mulberry",
    "Pear", "Avocado", "Tomato",
  ],
  Vegetables: [
    "Carrot", "Broccoli", "Spinach", "Kale", "Lettuce", "Cabbage",
    "Cauliflower", "Celery", "Cucumber", "Zucchini", "Squash", "Pumpkin",
    "Sweet Potato", "Potato", "Onion", "Garlic", "Ginger", "Beet",
    "Radish", "Turnip", "Parsnip", "Rutabaga", "Artichoke", "Asparagus",
    "Brussels Sprouts", "Green Beans", "Peas", "Corn", "Pepper",
    "Jalapeño", "Habanero", "Serrano", "Poblano", "Eggplant", "Okra",
    "Mushroom", "Leek", "Shallot", "Chive", "Scallion", "Bok Choy",
    "Watercress", "Arugula", "Endive", "Radicchio", "Swiss Chard",
    "Collard Greens", "Mustard Greens", "Fennel", "Kohlrabi",
  ],
  Dairy: [
    "Whole Milk", "2% Milk", "Skim Milk", "Oat Milk", "Almond Milk",
    "Soy Milk", "Coconut Milk", "Butter", "Margarine", "Cream Cheese",
    "Cheddar Cheese", "Mozzarella Cheese", "Parmesan Cheese", "Swiss Cheese",
    "Gouda Cheese", "Brie Cheese", "Feta Cheese", "Ricotta Cheese",
    "Cottage Cheese", "Greek Yogurt", "Regular Yogurt", "Sour Cream",
    "Heavy Cream", "Half and Half", "Whipped Cream", "Ice Cream",
    "Frozen Yogurt", "Gelato", "Sherbet", "Custard",
  ],
  Meat: [
    "Chicken Breast", "Chicken Thigh", "Chicken Wing", "Chicken Drumstick",
    "Ground Beef", "Beef Steak", "Beef Ribs", "Beef Brisket", "Beef Roast",
    "Pork Chop", "Pork Loin", "Pork Belly", "Bacon", "Ham", "Sausage",
    "Ground Turkey", "Turkey Breast", "Lamb Chop", "Lamb Leg", "Lamb Shank",
    "Veal Cutlet", "Duck Breast", "Goose", "Venison", "Bison",
    "Salami", "Pepperoni", "Prosciutto", "Chorizo", "Bratwurst",
  ],
  Seafood: [
    "Salmon", "Tuna", "Cod", "Halibut", "Tilapia", "Mahi Mahi",
    "Swordfish", "Trout", "Bass", "Catfish", "Sardine", "Anchovy",
    "Mackerel", "Herring", "Snapper", "Grouper", "Shrimp", "Lobster",
    "Crab", "Scallop", "Clam", "Mussel", "Oyster", "Squid", "Octopus",
  ],
  Bakery: [
    "White Bread", "Wheat Bread", "Sourdough Bread", "Rye Bread",
    "Multigrain Bread", "Ciabatta", "Baguette", "Pita Bread", "Naan",
    "Tortilla", "Croissant", "Bagel", "English Muffin", "Dinner Roll",
    "Hamburger Bun", "Hot Dog Bun", "Brioche", "Focaccia",
    "Cornbread", "Banana Bread", "Cinnamon Roll", "Danish Pastry",
    "Muffin", "Scone", "Donut", "Pretzel", "Cracker", "Breadstick",
  ],
  Grains: [
    "White Rice", "Brown Rice", "Jasmine Rice", "Basmati Rice", "Wild Rice",
    "Arborio Rice", "Quinoa", "Couscous", "Bulgur", "Barley", "Farro",
    "Millet", "Buckwheat", "Amaranth", "Polenta", "Grits",
    "Spaghetti", "Penne", "Fusilli", "Rigatoni", "Linguine", "Fettuccine",
    "Angel Hair", "Macaroni", "Orzo", "Ramen Noodles", "Udon Noodles",
    "Soba Noodles", "Rice Noodles", "Egg Noodles",
  ],
  Canned: [
    "Canned Tomatoes", "Tomato Paste", "Tomato Sauce", "Canned Corn",
    "Canned Peas", "Canned Green Beans", "Canned Mushrooms",
    "Canned Tuna", "Canned Salmon", "Canned Sardines", "Canned Chicken",
    "Canned Black Beans", "Canned Kidney Beans", "Canned Chickpeas",
    "Canned Pinto Beans", "Canned Lentils", "Canned Soup",
    "Canned Coconut Milk", "Canned Pumpkin", "Canned Pineapple",
    "Canned Peaches", "Canned Mandarin Oranges", "Canned Olives",
    "Canned Artichoke Hearts", "Canned Jalapeños",
  ],
  Condiments: [
    "Ketchup", "Mustard", "Mayonnaise", "Hot Sauce", "Soy Sauce",
    "Worcestershire Sauce", "BBQ Sauce", "Teriyaki Sauce", "Hoisin Sauce",
    "Sriracha", "Tabasco", "Ranch Dressing", "Italian Dressing",
    "Balsamic Vinegar", "Apple Cider Vinegar", "Red Wine Vinegar",
    "White Wine Vinegar", "Rice Vinegar", "Olive Oil", "Vegetable Oil",
    "Coconut Oil", "Sesame Oil", "Truffle Oil", "Honey", "Maple Syrup",
    "Agave Nectar", "Molasses", "Jam", "Jelly", "Marmalade",
    "Peanut Butter", "Almond Butter", "Nutella", "Tahini", "Hummus",
    "Salsa", "Guacamole", "Relish", "Chutney", "Pickles",
  ],
  Spices: [
    "Salt", "Black Pepper", "Cumin", "Paprika", "Chili Powder",
    "Cayenne Pepper", "Turmeric", "Cinnamon", "Nutmeg", "Ginger Powder",
    "Garlic Powder", "Onion Powder", "Oregano", "Basil", "Thyme",
    "Rosemary", "Sage", "Dill", "Parsley", "Cilantro", "Bay Leaf",
    "Cloves", "Allspice", "Cardamom", "Coriander", "Fennel Seeds",
    "Mustard Seeds", "Caraway Seeds", "Celery Salt", "Smoked Paprika",
    "Red Pepper Flakes", "White Pepper", "Star Anise", "Saffron",
    "Vanilla Extract", "Almond Extract", "Lemon Zest", "Orange Zest",
  ],
  Snacks: [
    "Potato Chips", "Tortilla Chips", "Pretzels", "Popcorn", "Trail Mix",
    "Mixed Nuts", "Almonds", "Cashews", "Walnuts", "Pecans", "Pistachios",
    "Peanuts", "Macadamia Nuts", "Sunflower Seeds", "Pumpkin Seeds",
    "Granola Bar", "Protein Bar", "Energy Bar", "Rice Cakes",
    "Cheese Crackers", "Graham Crackers", "Animal Crackers",
    "Dried Mango", "Dried Cranberries", "Raisins", "Dried Apricots",
    "Beef Jerky", "Turkey Jerky", "Fruit Snacks", "Gummy Bears",
  ],
  Beverages: [
    "Orange Juice", "Apple Juice", "Grape Juice", "Cranberry Juice",
    "Lemonade", "Iced Tea", "Green Tea", "Black Tea", "Herbal Tea",
    "Chamomile Tea", "Earl Grey Tea", "Coffee Beans", "Ground Coffee",
    "Instant Coffee", "Espresso", "Hot Chocolate", "Cola", "Ginger Ale",
    "Root Beer", "Sparkling Water", "Tonic Water", "Coconut Water",
    "Kombucha", "Smoothie", "Protein Shake", "Energy Drink",
    "Sports Drink", "Mineral Water", "Spring Water", "Club Soda",
  ],
  Frozen: [
    "Frozen Pizza", "Frozen Vegetables", "Frozen Fruit", "Frozen Waffles",
    "Frozen Pancakes", "Frozen Burritos", "Frozen Dumplings",
    "Frozen Fish Sticks", "Frozen Chicken Nuggets", "Frozen French Fries",
    "Frozen Tater Tots", "Frozen Onion Rings", "Frozen Corn Dogs",
    "Frozen Pot Pie", "Frozen Lasagna", "Frozen Mac and Cheese",
    "Frozen Edamame", "Frozen Spinach", "Frozen Broccoli",
    "Frozen Mixed Berries", "Frozen Mango Chunks", "Frozen Peas",
    "Frozen Ice Cream Bars", "Frozen Popsicles", "Frozen Sorbet",
  ],
  Baking: [
    "All-Purpose Flour", "Bread Flour", "Cake Flour", "Whole Wheat Flour",
    "Almond Flour", "Coconut Flour", "Cornstarch", "Baking Soda",
    "Baking Powder", "Active Dry Yeast", "Instant Yeast",
    "Granulated Sugar", "Brown Sugar", "Powdered Sugar", "Raw Sugar",
    "Coconut Sugar", "Chocolate Chips", "Cocoa Powder", "Dark Chocolate",
    "Milk Chocolate", "White Chocolate", "Sweetened Condensed Milk",
    "Evaporated Milk", "Cream of Tartar", "Gelatin",
    "Food Coloring", "Sprinkles", "Pie Crust", "Phyllo Dough", "Puff Pastry",
  ],
  Breakfast: [
    "Oatmeal", "Instant Oatmeal", "Granola", "Muesli", "Corn Flakes",
    "Bran Flakes", "Rice Cereal", "Wheat Cereal", "Honey Nut Cereal",
    "Chocolate Cereal", "Pancake Mix", "Waffle Mix", "French Toast",
    "Eggs", "Egg Whites", "Egg Substitute", "Turkey Sausage",
    "Breakfast Burrito", "Hash Browns", "Grits",
  ],
  Household: [
    "Paper Towels", "Toilet Paper", "Tissues", "Napkins",
    "Trash Bags", "Zip Lock Bags", "Aluminum Foil", "Plastic Wrap",
    "Parchment Paper", "Wax Paper", "Dish Soap", "Hand Soap",
    "Laundry Detergent", "Fabric Softener", "Bleach", "All-Purpose Cleaner",
    "Glass Cleaner", "Sponges", "Steel Wool", "Rubber Gloves",
  ],
};

function generateItems(): { name: string; category: string }[] {
  const items: { name: string; category: string }[] = [];

  const brands = [
    "Organic", "Premium", "Fresh", "Local", "Imported", "Artisan",
    "Natural", "Farm Fresh", "Heritage", "Gourmet", "Select",
    "Choice", "Prime", "Classic", "Golden", "Valley",
    "Harvest", "Countryside", "Mountain", "Sunrise",
  ];
  const sizes = ["Small", "Medium", "Large", "Family Size", "Bulk", "Mini", "Extra Large", "Snack Size", "Party Size", "Single Serve"];
  const qualities = ["Grade A", "Grade B", "No. 1", "Fancy", "Standard", "Supreme", "Ultra", "Deluxe"];

  for (const [category, names] of Object.entries(categories)) {
    for (const name of names) {
      // Base item
      items.push({ name, category });
      // Every brand variation
      for (const brand of brands) {
        items.push({ name: `${brand} ${name}`, category });
      }
      // Size + name
      for (const size of sizes) {
        items.push({ name: `${size} ${name}`, category });
      }
      // Quality + name
      for (const quality of qualities) {
        items.push({ name: `${quality} ${name}`, category });
      }
    }
  }

  return items;
}

async function seed() {
  const items = generateItems();
  console.log(`Seeding ${items.length} grocery items...`);

  // Insert in batches of 500
  for (let i = 0; i < items.length; i += 500) {
    const batch = items.slice(i, i + 500);
    const { error } = await supabase.from("grocery_items").insert(batch);
    if (error) {
      console.error(`Error inserting batch ${i / 500 + 1}:`, error.message);
      return;
    }
    console.log(`Inserted batch ${i / 500 + 1} (${batch.length} items)`);
  }

  console.log(`Done! Seeded ${items.length} grocery items.`);
}

seed();
