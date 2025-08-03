document.addEventListener("DOMContentLoaded", () => {
  const expenseForm = document.getElementById("expense-form");
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmountInput = document.getElementById("expense-amount");
  const expenseList = document.getElementById("expense-list");
  const totalAmountDisplay = document.getElementById("total-amount");

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  renderFunction();
  //this line checks for any previously stored expenses in local storage and loads them into the expenses array. If no expenses are found, it initializes an empty array.
  let totalAmount = calculateTotal;
  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value.trim());

    if (name !== "" && !isNaN(amount) && amount > 0) {
      const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount,
      };

      expenses.push(newExpense);
      saveExpenses();
      renderFunction();
      updateTotal();
      expenseAmountInput.value = "";
      expenseNameInput.value = "";
    }
  });

  function renderFunction() {
    expenseList.innerHTML = "";
    expenses.forEach((expense) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${expense.name}-$${expense.amount}</span><button>Delete</button>`;
      expenseList.appendChild(li);
    });
  }
  expenseList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const itemElement = e.target.parentElement;
      const itemName = itemElement
        .querySelector("span")
        .textContent.split("-")[0]
        .trim();
      const itemIndex = expenses.findIndex((item) => item.name === itemName);
      if (itemIndex !== -1) {
        expenses.splice(itemIndex, 1);
        saveExpenses();
        renderFunction();
        updateTotal();
      }
    }
  });

  function calculateTotal() {
    let finalAmount = 0;
    expenses.forEach((cost) => {
      finalAmount += cost.amount;
    });
    return finalAmount;
  }

  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }
  function updateTotal() {
    totalAmount = calculateTotal();
    totalAmountDisplay.textContent = totalAmount.toFixed(2);
  }
});
