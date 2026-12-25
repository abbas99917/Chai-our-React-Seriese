
import { useState } from "react";
import { InputBox } from "./components/index";
import useCurrencyIfno from "./hooks/useCurrencyInfo";

const App = () => {
const [amount,setAmount] = useState(0)
const [from,setFrom] = useState("USD")
const [to,setTo] = useState("PKR")
const [convertedAmound,setConvertedAmount] = useState(0)

const currencyInfo = useCurrencyIfno(from)
const options = Object.keys(currencyInfo)

const swap = () =>{
  setFrom(to)
  setTo(from)
  setConvertedAmount(amount)
  setAmount(convertedAmound)
}
const convert = () =>{
  setConvertedAmount(amount * currencyInfo[to])
}


return (
    <div
        className="min-h-screen w-full flex justify-center items-center p-4 sm:p-6 bg-cover bg-center"
        style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1920&q=80')"
        }}
    >

        {/* Center Card */}
        <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

            {/* Left Side - Form */}
            <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-center bg-white">

                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-800">
                        Currency <span className="text-blue-600">Converter</span>
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Convert your currency instantly.
                    </p>
                </div>

                <form onSubmit={(e) => e.preventDefault()}>

                    <div className="w-full mb-3">
                        <InputBox
                            label={"From"}
                            amount={amount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setFrom(currency)}
                            selectCurrency={from}
                            onAmountChange={(amount) => setAmount(amount)}
                        />
                    </div>

                    <div className="relative w-full h-10 flex justify-center items-center">
                        <button
                            type="button"
                            className="absolute z-10 border-4 border-white rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 font-semibold shadow-lg cursor-pointer transition-all duration-300 hover:scale-105"
                            onClick={swap}
                        >
                            ⇅ Swap
                        </button>
                    </div>

                    <div className="w-full mt-3 mb-6">
                        <InputBox
                            label={"To"}
                            amount={convertedAmound}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setTo(currency)}
                            selectCurrency={to}
                            amountDisable
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-4 rounded-xl font-bold shadow-lg transition-all duration-300"
                        onClick={convert}
                    >
                        Convert {from.toUpperCase()} to {to.toUpperCase()}
                    </button>

                </form>

                <p className="text-center text-gray-400 text-xs mt-8">
                    Currency Converter · Simple & Fast
                </p>

            </div>


            {/* Right Side - Separate Image */}
            <div className="hidden md:block md:w-1/2 relative min-h-[550px]">

                <img
                    src="https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=1000"
                    alt="Global finance and city"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

                <div className="absolute bottom-10 left-8 right-8 text-white">

                    <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                        Your Money.
                        <br />
                        Your World.
                    </h2>

                    <p className="mt-4 text-gray-200 text-sm leading-relaxed">
                        Make currency conversion simple and explore the world of global finance.
                    </p>

                </div>

            </div>

        </div>

    </div>
);

}

export default App;
