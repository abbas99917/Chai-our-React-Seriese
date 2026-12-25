
import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {

    const [data, setData] = useState({});

    useEffect(() => {
        let key = "6b60828176d8f396146114cc"
        fetch(`https://v6.exchangerate-api.com/v6/${key}/latest/${currency}`)
            .then((res) => res.json())
            .then((res) => setData(res.conversion_rates))
              .catch((error) => {
                console.log("API Error:", error);
            });


    }, [currency]);

  

    return data;
}

export default useCurrencyInfo;
