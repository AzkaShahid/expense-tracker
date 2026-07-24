import ExpenseCard from "./ExpenseCard";

function ExpenseList({

    expenses,

    deleteExpense,

    updateExpense

}) {

    return (

        <div className="expense-list">

            {

                expenses.map(expense => (

                    <ExpenseCard

                        key={expense.id}

                        expense={expense}

                        deleteExpense={deleteExpense}

                        updateExpense={updateExpense}

                    />

                ))

            }

        </div>

    );

}

export default ExpenseList;