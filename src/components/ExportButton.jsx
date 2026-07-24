function ExportButton({ expenses }) {

    function exportCSV() {

        if (expenses.length === 0) {

            alert("No expenses to export.");
            return;
        }

        const headers = [
            "Title",
            "Amount",
            "Category",
            "Date"
        ];

        const rows = expenses.map(expense => [

            expense.title,

            expense.amount,

            expense.category,

            expense.date

        ]);

        const csvContent = [

            headers,

            ...rows

        ]

            .map(row => row.join(","))

            .join("\n");

        const blob = new Blob(

            [csvContent],

            { type: "text/csv;charset=utf-8;" }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "expenses.csv";

        link.click();
        toast.success("CSV Exported");

        URL.revokeObjectURL(url);

    }

    return (

        <button

            className="export-btn"

            onClick={exportCSV}

        >

            📤 Export CSV

        </button>

    );

}

export default ExportButton;
