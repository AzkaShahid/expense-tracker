import { useState } from "react";

import { categories } from "../data/categories";
import { categoryStyles } from "../data/categoryStyles";

function ExpenseCard({

    expense,

    deleteExpense,

    updateExpense

}) {

    const badge =

    categoryStyles[expense.category];

    const [isEditing, setIsEditing] = useState(false);

    const [title, setTitle] = useState(expense.title);

    const [amount, setAmount] = useState(expense.amount);

    const [category, setCategory] = useState(expense.category);

    function saveExpense() {

        updateExpense({

            ...expense,

            title,

            amount: Number(amount),

            category

        });

        setIsEditing(false);

    }

    function cancelEdit() {

        setTitle(expense.title);

        setAmount(expense.amount);

        setCategory(expense.category);

        setIsEditing(false);

    }

    if (isEditing) {

        return (

            <div className="expense-card">

                <input

                    value={title}

                    onChange={(e)=>

                        setTitle(e.target.value)

                    }

                />

                <input

                    type="number"

                    value={amount}

                    onChange={(e)=>

                        setAmount(e.target.value)

                    }

                />

                <select

                    value={category}

                    onChange={(e)=>

                        setCategory(e.target.value)

                    }

                >

                    {

                        categories.map(category=>

                            <option

                                key={category}

                                value={category}

                            >

                                {category}

                            </option>

                        )

                    }

                </select>

                <div className="expense-buttons">

                    <button

                        onClick={saveExpense}

                    >

                        💾 Save

                    </button>

                    <button

                        onClick={cancelEdit}

                    >

                        ❌ Cancel

                    </button>

                </div>

            </div>

        );

    }

    return (

        <div className="expense-card">

            <div className="expense-info">

                <h3>

                    {expense.title}

                </h3>

               <div

className="category-badge"

style={{

background: badge.color,

color: badge.text

}}

>

<span>

{badge.emoji}

</span>

<span>

{expense.category}

</span>

</div>
                <p>

                    <strong>Amount:</strong>

Rs. {expense.amount.toLocaleString()}
                </p>

                <p>

                    {expense.date}

                </p>

            </div>

            <div className="expense-buttons">

                <button

                    className="edit-btn"

                    onClick={()=>

                        setIsEditing(true)

                    }

                >

                    ✏ Edit

                </button>

                <button

                    className="delete-btn"

                    onClick={()=>

                        deleteExpense(expense.id)

                    }

                >

                    🗑 Delete

                </button>

            </div>

        </div>

    );

}

export default ExpenseCard;