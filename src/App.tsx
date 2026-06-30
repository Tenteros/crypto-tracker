import { useEffect, useState } from 'react';
import './App.css';

interface Coin {
    id: string;
    name: string;
    current_price: number;
}

function App() {
    const [coins, setCoins] = useState<Coin[]>([]);
    const [selectedCoinId, setSelectedCoinId] = useState('bitcoin');
    const [price, setPrice] = useState<number | null>(null);


    const [amount, setAmount] = useState<string>('100');

    const [isUsdToCrypto, setIsUsdToCrypto] = useState<boolean>(true);

    useEffect(() => {
        const apiKey = import.meta.env.VITE_COINGECKO_API_KEY;

        fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,binancecoin,ripple,cardano,dogecoin,tron&order=market_cap_desc&x_cg_demo_api_key=${apiKey}`)
            .then((res) => res.json())
            .then((data) => setCoins(data));
    }, []);

    useEffect(() => {
        const coin = coins.find((c) => c.id === selectedCoinId);
        if (coin) {
            setPrice(coin.current_price);
        }
    }, [selectedCoinId, coins]);

    const coinTicker = coins.find(c => c.id === selectedCoinId)?.id.toUpperCase().slice(0, 3) || 'CRYPTO';

    let result = '0';
    if (price && Number(amount)) {
        if (isUsdToCrypto) {
            result = (Number(amount) / price).toFixed(6);
        } else {
            result = (Number(amount) * price).toFixed(2);
        }
    }

    return (
        <div className="container">
            <div className="price-card">
                <h1>Crypto Exchange</h1>

                <select onChange={(e) => setSelectedCoinId(e.target.value)} value={selectedCoinId}>
                    {coins.map((coin) => (
                        <option key={coin.id} value={coin.id}>{coin.name}</option>
                    ))}
                </select>

                <div className="price-value">
                    {price ? `$${price.toLocaleString()}` : <span className="loading">Loading...</span>}
                </div>

                <div className="calculator-section">
                    <button
                        className="switch-btn"
                        onClick={() => {
                            setIsUsdToCrypto(!isUsdToCrypto);
                            setAmount('1');
                        }}>
                    </button>

                    <div className="input-group">
                        <label>{isUsdToCrypto ? 'You Send (USD):' : `You Send (${coinTicker}):`}</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Enter amount"
                        />
                    </div>

                    <div className="result-group">
                        <label>You Receive:</label>
                        <div className="crypto-result">
                            {isUsdToCrypto ? `${result} ${coinTicker}` : `$${Number(result).toLocaleString()}`}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;