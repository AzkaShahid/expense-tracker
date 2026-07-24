import { useState } from "react";

import { categories } from "../data/categories";

function ExpenseForm({

    addExpense

}) {

    const [title, setTitle] = useState("");

    const [amount, setAmount] = useState("");

    const [category, setCategory] = useState("Food");

    function submit(event) {

        event.preventDefault();

        if (

            title.trim() === "" ||

            amount === ""

        ) {

            return;

        }

        const newExpense = {

            id: Date.now(),

            title: title,

            amount: Number(amount),

            category: category,

date: new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
})
        };

        addExpense(newExpense);

        // Reset Form

        setTitle("");

        setAmount("");

        setCategory("Food");

    }

    return (

        <form

            className="expense-form"

            onSubmit={submit}

        >

            <input

                type="text"

                placeholder="Expense Name"

                value={title}

                onChange={(e) =>

                    setTitle(

                        e.target.value

                    )

                }

            />

            <input

                type="number"

                placeholder="Amount"

                value={amount}

                onChange={(e) =>

                    setAmount(

                        e.target.value

                    )

                }

            />

            <select

                value={category}

                onChange={(e) =>

                    setCategory(

                        e.target.value

                    )

                }

            >

                {

                    categories.map(category => (

                        <option

                            key={category}

                            value={category}

                        >

                            {category}

                        </option>

                    ))

                }

            </select>

            <button>

                Add Expense

            </button>

        </form>

    );

}

export default ExpenseForm;