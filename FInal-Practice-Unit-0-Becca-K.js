
//Set Up mode - User will input name, email, dietary restrictions, preferred meals, and preset grocery list

//THIS SECTION USES VALUES, DATA TYPES, AND OPERATIONS
    //Definining variables that will be used over and over again.
const readlineSync = require('readline-sync');
let applicationName = "Fresh in the Fridge"; //this is defining the application name. This section I am utilizing skills from Values, Data Types, and Operations
let funkyAppName = "Funky in the Fridge";
let freshInFridgeContentsArray = []; //defines arrays for funky and fresh in the fridge with null contents
let funkyInFridgeContentsArray = [];

//CONTROL STRUCTURE AND LOGIC
let shouldExit = false;
do {
    let userFirstName = readlineSync.question("Please enter your first name: "); //gathering user's name
    //THIS IS USING STRINGING CHARACTERS TOGETHER
    let userFirstNameClean = userFirstName.trim(); //trims up the user name

    console.log(`You entered ${userFirstNameClean}.`)
    // console.log("You entered ", userFirstNameClean, ".");


    let isUserNameCorrect = readlineSync.question(`Is ${userFirstNameClean} correct? (Y/N)`); //verifying the name is correct
    // let isUserNameCorrect = readlineSync.question("Is ", userFirstNameClean, " correct? (Y/N) "); //verifying the name is correct
    if (isUserNameCorrect && (isUserNameCorrect.toLowerCase() === 'y' || isUserNameCorrect.toLowerCase() === 'yes' )) {
        shouldExit = true;
        console.log("Hi ", userFirstNameClean, " thank you for downloading ", applicationName, "! We are so excited to get to cook with you and help you ENJOY nourishing yourself, your body, and your soul. All without the stress about knowing what is ", applicationName, " ."); //this displays a welcome message to the user before gathering information.
     } 
} while (shouldExit === false)

//I would repeat this process for email, phone number, birthdate, etc.


//This section of the set-up gathers data for dietary restrictions.
    //I recognize this could be expanded further...i.e into different types of meat (some people don't eat pork but do eat chicken)
    //this also could be expanded further into asking about other members of the family, or reducing vs complete restrictions.
    //this data I would use to filter out recipes from the database
let doesUserEatGluten = readlineSync.question("Do you eat gluten? (Y/N) ");
let doesUserEatDairy = readlineSync.question("Do you eat dairy? (Y/N) ");
let doesUserEatMeat = readlineSync.question("Do you eat meat? (Y/N) ");



//This is using the BUILDING ARRAYS MODULE and CREATING AND USING OBJECTS
    // I am not sure how to build a checklist for users, so I am starting as if they already have a grocery list 
    // //This is not a complete list, but a solid start. I wanted to include an example of some categories/tags the foodNames have. I also tried to be realistic, you usually buy multiple things at the grocery store on the same day so many have the same dates. 
    //If quantity is 0, this means they do not have it and will be taken into account when suggesting recipes.

let userFridgeContentsArray = [
    { foodName: "Milk", expiration: "2025-09-15", datePurchased: "2025-09-01", category: "Dairy", hasGluten: "N", hasMeat: "N", hasDairy: "Y", quantity: 1 }, //i am curious how i would use quantity more accurately - ounces, cups, etc. How do I vary that so it's relevant to the food type
    { foodName: "Sourdough Bread", expiration: "2025-09-22", datePurchased: "2025-09-04", category: "Bread", hasGluten: "Y", hasMeat: "N", hasDairy: "N", quantity: 0 },
    { foodName: "Eggs", expiration: "2025-09-02", datePurchased: "2025-08-18", category: "Dairy", hasGluten: "N", hasMeat: "N", hasDairy: "Y", quantity: 9 },
    { foodName: "Cheese", expiration: "2025-09-19", datePurchased: "2025-09-04", category: "Dairy", hasGluten: "N", hasMeat: "N", hasDairy: "Y", quantity: 3 },
    { foodName: "Broccoli", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 1 },
    { foodName: "Spinach", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 0 },
    { foodName: "Sweet Potato", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 3 },
    { foodName: "Apple", expiration: null, datePurchased: "2025-09-04", category: "Fruit", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 5 },
    { foodName: "Corn", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 0 },
    { foodName: "Mushroom", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 0 },
    { foodName: "Peach", expiration: null, datePurchased: "2025-09-04", category: "Fruit", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 6 },
    { foodName: "Cucumber", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 2 },
    { foodName: "Onion", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 1 },
    { foodName: "Garlic", expiration: null, datePurchased: "2025-09-04", category: "Vegetable", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 4 },
    { foodName: "Butter", expiration: "2025-10-23", datePurchased: "2025-09-04", category: "Dairy", hasGluten: "N", hasMeat: "N", hasDairy: "Y", quantity: 2 },
    { foodName: "Sour Cream", expiration: "2025-07-12", datePurchased: "2025-06-08", category: "Dairy", hasGluten: "N", hasMeat: "N", hasDairy: "Y", quantity: 1 },
    { foodName: "Onion Powder", expiration: null, datePurchased: "2024-07-07", category: "Pantry", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 1 },
    { foodName: "Garlic Powder", expiration: null, datePurchased: "2024-07-07", category: "Pantry", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 1 },
    { foodName: "Cayenne Pepper", expiration: null, datePurchased: "2025-08-11", category: "Pantry", hasGluten: "N", hasMeat: "N", hasDairy: "N", quantity: 1 },
    { foodName: "Pasta", expiration: "2025-11-11", datePurchased: "2024-08-11", category: "Bread", hasGluten: "Y", hasMeat: "N", hasDairy: "N", quantity: 1 },

];

const addToShoppingList = []; //defining a shopping list for the user

//THIS SECTION IS USING ARRAYS
//This section verifies that the user has it and then displays the quantity of the food items they have in their fridge.
userFridgeContentsArray.forEach(item => { //this line sifts through the built array
    if (quantity != 0) { //this line verifies the quantity. if it does not equal zero
        console.log("You currently have ", item.quantity, " ", item.foodName, " in your fridge!") //displays the contents of their fridge and their quantities
    }
    else{
        addToShoppingList.push(item) //pushing to the shopping list since they don't have it in their fridge
    }
});

//this section verifies if the expiration dates are valid. 

let today = new Date(); //establishing a variable to compare the expiration dates to
console.log(today); //verifying the correct date

userFridgeContentsArray.filter(item => item.quantity > 0).forEach(item => { //only checking for expiration dates for items that we have in the fridge
    if (expiration < today) { //determining whether or not the date is expired
        funkyInFridgeContentsArray.push(item) //adding the expired food to the funky in fridge array to let them know they should clean it out
        console.log("Crap! ", foodName, " is expired! It is now in ", funkyAppName, "! "); //displaying to user the food is expired
        addToShoppingList.push(item) //adding expired food to shopping list
    }
    else {
        freshInFridgeContentsArray.push(item) //adding the fresh contents to the fresth in fridge array.
        console.log(foodName, " is ", applicationName, "!")
    }
});
