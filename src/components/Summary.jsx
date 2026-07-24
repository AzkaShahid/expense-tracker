function Summary({ expenses }) {
    const today = new Date()

.toLocaleDateString();
const todayTotal =

expenses

.filter(expense=>

expense.date === today

)

.reduce(

(sum,expense)=>

sum+expense.amount

,

0

);

    const categoryCount = {};

expenses.forEach(expense => {

    categoryCount[expense.category] =

        (categoryCount[expense.category] || 0) + 1;

});
const topCategory =

Object.keys(categoryCount).reduce(

(previous,current)=>

categoryCount[current] >

categoryCount[previous]

?

current

:

previous

,

Object.keys(categoryCount)[0]

);

    const totalAmount = expenses.reduce(

        (sum, expense) =>

            sum + expense.amount,

        0

    );

    const averageExpense =

        expenses.length === 0

            ? 0

            : totalAmount / expenses.length;

    const highestExpense =

        expenses.length === 0

            ? 0

            : Math.max(

                ...expenses.map(

                    expense => expense.amount

                )

            );

    const lowestExpense =

        expenses.length === 0

            ? 0

            : Math.min(

                ...expenses.map(

                    expense => expense.amount

                )

            );

    return (

        <div className="summary">

            <div className="summary-card">

                <h3>Total Expenses</h3>

                <h2>

                    Rs. {totalAmount.toLocaleString()}

                </h2>

            </div>

            <div className="summary-card">

                <h3>Total Records</h3>

                <h2>

                    {expenses.length}

                </h2>

            </div>

            <div className="summary-card">

                <h3>Highest Expense</h3>

                <h2>

                    Rs. {highestExpense.toLocaleString()}

                </h2>

            </div>

            <div className="summary-card">

                <h3>Lowest Expense</h3>

                <h2>

                    Rs. {lowestExpense.toLocaleString()}

                </h2>

            </div>

            <div className="summary-card">

                <h3>Average Expense</h3>

                <h2>

                    Rs. {Math.round(averageExpense).toLocaleString()}

                </h2>

            </div>
            <div className="summary-card">

<h3>

🔥 Top Category

</h3>

<h2>

{

topCategory || "None"

}

</h2>

</div>
<div className="summary-card">

<h3>

💵 Today

</h3>

<h2>

Rs.

{

todayTotal

.toLocaleString()

}

</h2>

</div>
        </div>

    );

}

export default Summary;