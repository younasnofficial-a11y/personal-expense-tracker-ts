export {};
enum Categories {
  Food,
  Transport,
  Bills,
  Entertainment
}

type Expense = {
  id: number,
  title: string,
  amount: number,
  category: Categories,
  notes: string
}

const expenses: Expense[] = [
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

function addExpense(
  prevExpense: Expense[],
  newExpense: Expense
): Expense[] {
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
