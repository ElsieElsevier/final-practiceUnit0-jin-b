/*
DREAM APPLICATION: "What do now?"

This application is meant to help the user determine what they should be doing with their time.
The application will ask questions for the users for their requirements like what time of the day it is,
how much energy they have, if they want to stay indoors, etc.
From their response, it will help filter out the inappropriate recommendations.

I have included some pseudocode and examples of knowledge/skills I have learned in module 0 that can be used.
*/

/* 
Let's use strings, numbres, booleans, comparison operators, and logical operators to depict information from the user

PSEUDOCODE

SET freeTime = 45
SET energyLevel = "low"
SET wantsToSpendMoney = false
CHECK if freeTime is greater than or equal to 30
SET hasEnoughTime to the result
PRINT the values to confirm they work
*/

let freeTime = 45;
let energyLevel = "low";
let wantsToSpendMoney = false;

let hasEnoughTime = freeTime >= 30;

console.log("Free time: ", freeTime);
console.log("Energy level: ", energyLevel);
console.log("Wants to spend money: ", wantsToSpendMoney);
console.log("Has enough time for a longer activity: ", hasEnoughTime);


/*
Using strings and template literals to create canned but personalized messages containing values stores in variables.

PSEUDOCODE
SET userName = "Alex"
CREATE welcomeMessage
INSERT userName and freeTime into the message
PRINT welcomeMessage

*/

let userName = "Naruto";

let welcomeMessage = `Hello ${userName}! You have ${freeTime} minutes of free time available.`;

console.log(welcomeMessage);

/*
I want to use if, else if, else, and logical operators to make decision based on the user's input of their requirements

PSEUDOCODE:

IF freeTime is at least 30 AND energyLevel = "low"
    PRINT a relaxing recommendation
ELSE IF freeTime is at least 30 AND energyLevel = "high"
    PRINT an active recommendation
 ELSE
    PRINT a short activity recommendation
 END IF
*/

if (freeTime >= 30 && energyLevel === "low") {
    console.log("Recommendation: Read a book or watch an episode of a show.");
} else if (freeTime >= 30 && energyLevel === "high") {
    console.log("Recommendation: Go for a walk or exercise.");
} else {
    console.log("Recommendation: Choose a short activity.");
}

/*
I want to create arrays to organize multiple related values so the application can use them to store different categories of recommendations.

PSEUDOCODE:
CREATE relaxingActivities array
ADD several relaxing activities
CREATE activeActivities array
ADD several active activities
PRINT both arrays
*/

let relaxingActivities = [
    "Read a book",
    "Watch a movie",
    "Listen to music",
    "Play a game"
];

let activeActivities = [
    "Go for a walk",
    "Go to the gym",
    "Clean the room",
    "Go to a park"
];

console.log("Relaxing activities:", relaxingActivities);
console.log("Active activities:", activeActivities);


/*
Arrays can also be used along with iterators to search and filter through information.
I can use the filter() method to create new arrays containing activities 


PSEUDOCODE:
TAKE relaxingActivities
CHECK the length of each activity
IF activity length is greater than 12     
    KEEP the activity
STORE the results in longActivityNames
PRINT longActivityNames
*/

let longActivityNames = relaxingActivities.filter(
    activity => activity.length > 12
);
console.log("Activities with longer names:", longActivityNames);


/*
I can also use array methods like find() to return the first recommendation that meets the conditions

PSEUDOCODE:
LOOK through activeActivities
FIND the first activity containing the word "walk"
STORE that activity in walkingActivity
PRINT walkingActivity
*/

let walkingActivity = activeActivities.find(
    activity => activity.includes("walk")
);
console.log("First walking activity:", walkingActivity);


/*
I will be using loops to go through every item within an array. This way it can be used to display all the recommendations without needing to write a 
print statement for each individual one.

PSEUDOCODE:
SET i = 0
WHILE i is less than relaxingActivities.length
    PRINT relaxingActivities[i]     
    INCREASE i by 1
END LOOP
*/

console.log("All relaxing activities:");
for (let i = 0; i < relaxingActivities.length; i++) {
    console.log(relaxingActivities[i]);
}

/*
Instead of storing just the activity name, I can create an object with key-value pairs to provide more information for each activity.

PSEUDOCODE:
CREATE activity object
SET activity.name
SET activity.energy
SET activity.cost
SET activity.timeNeeded
PRINT the entire activity object
PRINT individual properties from the activity object
*/

let activity = {
    name: "Go for a walk",
    energy: "medium",
    cost: 0,
    timeNeeded: 30
};

console.log(activity);
console.log("Activity name:", activity.name);
console.log("Energy required:", activity.energy);
console.log("Cost:", activity.cost);
console.log("Time needed:", activity.timeNeeded);

/*
I can also combined all the different skills I have learned in module 0 to work together.

PSEUDOCODE:
CREATE an array called activityChoices
STORE multiple activity objects inside the array

FILTER activityChoices
KEEP an activity IF:
    activity.timeNeeded is less than or equal to freeTime
    AND activity.cost = 0 because the user does not want to spend money

STORE the matching activities in availableActivities

IF availableActivities has at least one item
    PRINT a message explaining how many choices were found
    PRINT each matching activity
ELSE
    PRINT that no activities matched
END IF
*/

let activityChoices = [
    {
        name: "Read a book",
        energy: "low",
        cost: 0,
        timeNeeded: 30
    },
    {
        name: "Go for a walk",
        energy: "medium",
        cost: 0,
        timeNeeded: 45
    },
    {
        name: "Watch a movie",
        energy: "low",
        cost: 0,
        timeNeeded: 120
    },
    {
        name: "Go out for coffee",
        energy: "medium",
        cost: 8,
        timeNeeded: 60
    }
];

let availableActivities = activityChoices.filter(choice => {
    return choice.timeNeeded <= freeTime && choice.cost === 0;
});


if (availableActivities.length > 0) {
    console.log(
        `${userName}, I found ${availableActivities.length} activities that fit your current situation:`
    );

    availableActivities.forEach(choice => {
        console.log(choice.name);
    });
} else {
    console.log("No activities matched your current situation.");
}