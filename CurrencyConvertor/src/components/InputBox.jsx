
import { useId } from "react";
function InputBox({


    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",

}){

    let amountInputId = useId()


return (
    <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-gray-100 text-sm flex flex-col sm:flex-row gap-5">

        <div className="w-full sm:w-1/2">
            <label
                htmlFor={amountInputId}
                className="text-gray-500 font-medium mb-3 inline-block"
            >
                {label}
            </label>

            <input
                id={amountInputId}
                className="outline-none w-full bg-transparent py-2 text-2xl font-semibold text-gray-800 placeholder:text-gray-300 border-b-2 border-gray-200 focus:border-blue-500 transition-colors"
                type="number"
                placeholder="Enter amount"
                disabled={amountDisable}
                value={amount}
                onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
            />
        </div>

        <div className="w-full sm:w-1/2 flex flex-col sm:items-end text-left sm:text-right">
            <p className="text-gray-500 font-medium mb-3 w-full">
                Currency Type
            </p>

            <select
                className="rounded-xl px-4 py-3 bg-gray-100 hover:bg-gray-200 focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer text-gray-800 font-semibold w-full sm:w-auto transition-all"
                value={selectCurrency}
                onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                disabled={currencyDisable}
            >

                {currencyOptions.map((currency) => (
                    <option key={currency} value={currency}>
                        {currency}
                    </option>
                ))}

            </select>
        </div>

    </div>
);

}

 
export default InputBox;
