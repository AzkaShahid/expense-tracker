import {

    BarChart,

    Bar,

    XAxis,

    YAxis,

    Tooltip,

    ResponsiveContainer,

    CartesianGrid

} from "recharts";

function ExpenseChart({ expenses }) {

    const categoryTotals = {};

    expenses.forEach(expense => {

        categoryTotals[expense.category] =

            (categoryTotals[expense.category] || 0)

            + expense.amount;

    });

    const chartData =

        Object.keys(categoryTotals).map(category => ({

            category,

            amount: categoryTotals[category]

        }));

    return (

        <div className="chart-container">

            <h2>

                📊 Expenses by Category

            </h2>

            <ResponsiveContainer

                width="100%"

                height={350}

            >

                <BarChart

                    data={chartData}

                >

                    <CartesianGrid

                        strokeDasharray="3 3"

                    />

                    <XAxis

                        dataKey="category"

                    />

                    <YAxis />

                    <Tooltip />

                    <Bar

                        dataKey="amount"

                        radius={[8,8,0,0]}

                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default ExpenseChart;