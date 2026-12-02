var Categories;
(function (Categories) {
    Categories[Categories["Food"] = 0] = "Food";
    Categories[Categories["Transport"] = 1] = "Transport";
    Categories[Categories["Bills"] = 2] = "Bills";
    Categories[Categories["Entertainment"] = 3] = "Entertainment";
})(Categories || (Categories = {}));
const expenses = [
    {
        id: 1,
        title: "Biryani",
        amount: 350,
        category: Categories.Food,
        notes: "Lunch"
    },
    {
        id: 2,
        title: "Bus Fare",
        amount: 100,
        category: Categories.Transport,
        notes: "College travel"
    },
    {
        id: 3,
        title: "Electric Bill",
        amount: 2500,
        category: Categories.Bills,
        notes: "Monthly bill"
    },
    {
        id: 4,
        title: "Movie",
        amount: 800,
        category: Categories.Entertainment,
        notes: "Weekend movie"
    },
    {
        id: 5,
        title: "Burger",
        amount: 500,
        category: Categories.Food,
        notes: "Dinner"
    }
];
function addExpense(prevExpense, newExpense) {
    return [...prevExpense, newExpense];
}
const updatedExpenses = addExpense(expenses, {
    id: 6,
    title: "Tea",
    amount: 80,
    category: Categories.Food,
    notes: "Evening tea"
});
console.log(updatedExpenses);
export {};
