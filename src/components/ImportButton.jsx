function ImportButton({ setExpenses }) {

    function importCSV(event) {

        const file = event.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (e) {

            const text = e.target.result;

            const lines = text.split("\n");

            lines.shift(); // Remove headers

            const importedExpenses = lines

                .filter(line => line.trim() !== "")

                .map(line => {

                    const [

                        title,

                        amount,

                        category,

                        date

                    ] = line.split(",");

                    return {

                        id: Date.now() + Math.random(),

                        title,

                        amount: Number(amount),

                        category,

                        date

                    };

                });

            setExpenses(previous => [

                ...previous,

                ...importedExpenses

            ]);

        };

        reader.readAsText(file);
        toast.success("CSV Imported");

    }

    return (

        <label className="import-btn">

            📥 Import CSV

            <input

                type="file"

                accept=".csv"

                hidden

                onChange={importCSV}

            />

        </label>

    );

}

export default ImportButton;