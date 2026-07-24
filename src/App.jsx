import { useEffect, useState } from "react";

import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import SearchBar from "./components/SearchBar";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import EmptyState from "./components/EmptyState";
import CategoryFilter from "./components/CategoryFilter";
import ExportButton from "./components/ExportButton";
import ConfirmationModal from "./components/ConfirmationModal";
import ImportButton from "./components/ImportButton";
import ExpenseChart from "./components/charts/ExpenseChart";
import PieExpenseChart from "./components/charts/PieExpenseChart";
import toast from "react-hot-toast";
import LoadingScreen from "./components/LoadingScreen";

function App() {
    const [loading, setLoading] = useState(true);
    useEffect(() => {

    const timer = setTimeout(() => {

        setLoading(false);

    }, 1000);

    return () => clearTimeout(timer);

}, []);

    const [showModal, setShowModal] = useState(false);

const [selectedExpenseId, setSelectedExpenseId] = useState(null);


    const [lastDeleted, setLastDeleted] = useState(null);

    const [darkMode, setDarkMode] = useState(false);

     const [

selectedCategory,

setSelectedCategory

] = useState("All");
    // Expenses
    const [expenses, setExpenses] = useState(() => {

        const savedExpenses =
            localStorage.getItem("expenses");

        return savedExpenses
            ? JSON.parse(savedExpenses)
            : [];

    });

    // Search
    const [search, setSearch] = useState("");

    // Save Local Storage
    useEffect(() => {

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

    }, [expenses]);

    // Add Expense
    function addExpense(expense) {

        setExpenses(previousExpenses => [

            ...previousExpenses,

            expense

        ]);
        toast.success("Expense Added!");

    }
    function openDeleteModal(id) {

    setSelectedExpenseId(id);

    setShowModal(true);

}

    // Delete Expense
function deleteExpense(id) {

    const expenseToDelete = expenses.find(
        expense => expense.id === id
    );

    if (!expenseToDelete) return;

    setLastDeleted(expenseToDelete);

    const updatedExpenses = expenses.filter(
        expense => expense.id !== id
    );

    setExpenses(updatedExpenses);

    toast((t) => (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "10px"
            }}
        >
            <span>🗑 Expense Deleted</span>

            <button
                style={{
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "8px",
                    cursor: "pointer"
                }}
                onClick={() => {
                    undoDelete();
                    toast.dismiss(t.id);
                }}
            >
                Undo
            </button>
        </div>
    ));

}
function confirmDelete() {

    deleteExpense(selectedExpenseId);

    setShowModal(false);

    setSelectedExpenseId(null);

}

   
function undoDelete() {

    if (!lastDeleted) {

        toast.error("Nothing to restore.");

        return;

    }

   setExpenses(previous => [

    ...previous,

    lastDeleted

]);

    setLastDeleted(null);

    toast.success("Expense Restored!");

}

    // Search
   const filteredExpenses =

expenses.filter(expense => {

const matchesSearch =

expense.title

.toLowerCase()

.includes(

search.toLowerCase()

);

const matchesCategory =

selectedCategory === "All"

||

expense.category ===

selectedCategory;

return (

matchesSearch

&&

matchesCategory

);

});
function updateExpense(updatedExpense) {

    setExpenses(previousExpenses =>

        previousExpenses.map(expense =>

            expense.id === updatedExpense.id

                ? updatedExpense

                : expense

        )

    );
    toast.success("Expense Updated");
   

}
if (loading) {

    return <LoadingScreen />;

}
    return (


      <div

className={

darkMode

?

"app dark"

:

"app"

}

>

<div className="container">
<div className="theme-toggle">

<button

onClick={()=>

setDarkMode(

!darkMode

)

}

>

{

darkMode

?

"☀ Light"

:

"🌙 Dark"

}

</button>

</div>

            <Header />

            <ExpenseForm
                addExpense={addExpense}
            />

            <SearchBar

                search={search}

                setSearch={setSearch}

            />
            <CategoryFilter

selectedCategory={selectedCategory}

setSelectedCategory={setSelectedCategory}

/>
<div className="actions">

<ExportButton

expenses={expenses}

/>

<ImportButton

setExpenses={setExpenses}

/>

</div>

            <Summary

                expenses={filteredExpenses}

            />
           <div className="charts">

<ExpenseChart

expenses={filteredExpenses}

/>

<PieExpenseChart

expenses={filteredExpenses}

/>

</div>


            {

                filteredExpenses.length === 0

                    ?

                    <EmptyState />

                    :

                    <ExpenseList
    expenses={filteredExpenses}
    deleteExpense={openDeleteModal}
    updateExpense={updateExpense}
/>

            }

        </div>
        <ConfirmationModal
    isOpen={showModal}
    title="Delete Expense"
    message="Are you sure you want to delete this expense?"
    onConfirm={confirmDelete}
    onCancel={() => {
        setShowModal(false);
        setSelectedExpenseId(null);
    }}
/>
        </div>

    );

}

export default App;