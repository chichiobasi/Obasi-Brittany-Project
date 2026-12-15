const ageButton = document.getElementById("ageButton");
const foodButton = document.getElementById("foodButton");

const ageResults = document.getElementById("ageResults");
const foodResults = document.getElementById("foodResults");

function convertAge(age) {
    if (age === 1) {
        return 15;
    } else {
        return 24 + (age - 2) * 5;
    }
}

function calculatePortion(weight, portion) {
    return (weight / 10) * portion;
}

function calculateAge() {
    const dog = document.getElementById("dog").value;
    const ageInput = document.getElementById("age");
    const age = Number(ageInput.value);

    ageResults.textContent = "";
    ageResults.classList.remove("error");
    ageInput.classList.remove("invalid");

    if (ageInput.value === "" || Number.isNaN(age)
        || age < 1 || age > 30 || !Number.isInteger(age)) {

        ageResults.textContent = "Enter a whole number from 1 to 30.";
        ageResults.classList.add("error");
        ageInput.classList.add("invalid");

    } else {
        const message = document.createElement("p");

        if (dog === "Bailey") {
            message.textContent = "Bailey, you're growing up fast!";
        } else {
            message.textContent = "Rowan, you're aging gracefully!";
        }

        ageResults.append(message);

        const list = document.createElement("ul");

        for (let i = 1; i <= age; i++) {
            const item = document.createElement("li");

            item.textContent = "Year " + i + ": "
                + convertAge(i) + " estimated human years";

            list.append(item);
        }

        ageResults.append(list);
    }
}

function calculateFood() {
    const dog = document.getElementById("dog").value;
    const weightInput = document.getElementById("weight");
    const portionInput = document.getElementById("portion");

    const weight = Number(weightInput.value);
    const portion = Number(portionInput.value);

    foodResults.textContent = "";
    foodResults.classList.remove("error");
    weightInput.classList.remove("invalid");
    portionInput.classList.remove("invalid");

    if (!Number.isFinite(weight) || weight < 1
        || !Number.isFinite(portion) || portion < 0.01) {

        foodResults.textContent = "Enter a valid weight and feeding rate.";
        foodResults.classList.add("error");

        if (!Number.isFinite(weight) || weight < 1) {
            weightInput.classList.add("invalid");
        }

        if (!Number.isFinite(portion) || portion < 0.01) {
            portionInput.classList.add("invalid");
        }

    } else {
        const dailyFood = calculatePortion(weight, portion);
        const mealFood = dailyFood / 2;

        const dailyResult = document.createElement("p");
        const mealResult = document.createElement("p");

        dailyResult.textContent = dog + "'s estimated daily portion is "
            + dailyFood.toFixed(2) + " cups.";

        mealResult.textContent = "For two equal meals: "
            + mealFood.toFixed(2) + " cups per meal.";

        foodResults.append(dailyResult);
        foodResults.append(mealResult);
    }
}

ageButton.addEventListener("click", calculateAge);
foodButton.addEventListener("click", calculateFood);
