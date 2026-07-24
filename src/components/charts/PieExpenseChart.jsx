import {

PieChart,

Pie,

Cell,

Tooltip,

Legend,

ResponsiveContainer

} from "recharts";

function PieExpenseChart({ expenses }) {

const totals = {};

expenses.forEach(expense => {

totals[expense.category] =

(totals[expense.category] || 0)

+ expense.amount;

});

const data =

Object.keys(totals).map(category => ({

name: category,

value: totals[category]

}));

const COLORS = [

"#3b82f6",

"#22c55e",

"#f59e0b",

"#ef4444",

"#8b5cf6",

"#06b6d4",

"#ec4899",

"#84cc16"

];

return (

<div className="chart-container">

<h2>

🥧 Expense Distribution

</h2>

<ResponsiveContainer

width="100%"

height={350}

>

<PieChart>

<Pie

data={data}

dataKey="value"

nameKey="name"

outerRadius={120}

label

>

{

data.map((entry,index)=>(

<Cell

key={index}

fill={

COLORS[

index %

COLORS.length

]

}

/>

))

}

</Pie>

<Tooltip/>

<Legend/>

</PieChart>

</ResponsiveContainer>

</div>

);

}

export default PieExpenseChart;