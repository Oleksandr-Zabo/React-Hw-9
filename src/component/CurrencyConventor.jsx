import React, {useEffect, useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRates } from "../features/currencySlice";
import { addConversion } from "../features/historySlice";

function CurrencyConventor() {
    const dispatch = useDispatch();
    const [amountUAH, setAmountUAH] = useState('');
    const [converted, setConverted] = useState({});
    const [selectedCurrencies, setSelectedCurrencies] = useState([]);
    const rates = useSelector((state)=> state.currency.rates);
    const status= useSelector((state)=> state.currency.status);
    const lastUpdated = useSelector((state)=> state.currency.lastUpdated);
    const fetchError = useSelector((state)=> state.currency.error);
    const history = useSelector((state) => state.history && state.history.items ? state.history.items : []);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchRates());
        }
    }, [status, dispatch]);
    useEffect(() => {
        const id = setInterval(() => {
            dispatch(fetchRates());
        }, 60000);
        return () => clearInterval(id);
    }, [dispatch]);
    const doConvert = (value = amountUAH, currencies = null) => {
        const v = parseFloat(value);
        if (Number.isNaN(v) || value === '' || value === null || value === undefined) {
            setConverted({});
            return;
        }
        const targets = Array.isArray(currencies) && currencies.length ? currencies : (selectedCurrencies.length ? selectedCurrencies : []);
        if (!targets || targets.length === 0) {
            setConverted({});
            return;
        }
        const out = {};
        targets.forEach((currency) => {
            const rate = rates && rates[currency];
            if (!rate) {
                out[currency] = null;
            } else {
                out[currency] = v * rate;
            }
        });
        setConverted(out);

        targets.forEach((currency) => {
            const result = out[currency];
            if (result != null && !Number.isNaN(result)) {
                dispatch(addConversion({ amount: v, currency, result, time: new Date().toISOString() }));
            }
        });
    };

    const rateKeys = rates && typeof rates === 'object' && !Array.isArray(rates) ? Object.keys(rates) : [];

    const guaranteed = ['USD', 'EUR', 'PLN'];
    const displayCurrencies = Array.from(new Set([...guaranteed, ...rateKeys]));

    if (status === 'loading') {
        return <p>Loading...</p>;
    }
    if (status === 'failed') {
        return <p>Error loading ...</p>;
    }

    return (
        <div>
            <h1>Currency Convertor to UAH</h1>
            {/* Selection checkboxes */}

            <div style={{marginTop: 12}}>
                <div style={{marginBottom: 6}}>Choose currencies:</div>
                <div style={{maxHeight: 160, overflow: 'auto', border: '1px solid #eee', padding: 8}}>
                    {rateKeys.length === 0 && <div>Rates not loaded yet...</div>}
                    {displayCurrencies.map((currency) => (
                        <label key={`chk-${currency}`} style={{display: 'inline-block', width: 90}}>
                            <input
                                type="checkbox"
                                checked={selectedCurrencies.includes(currency)}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        setSelectedCurrencies((prev) => Array.from(new Set([...prev, currency])));
                                    } else {
                                        setSelectedCurrencies((prev) => prev.filter((c) => c !== currency));
                                    }
                                }}
                            />{' '}{currency}
                        </label>
                    ))}
                </div>
            </div>
            <div style={{marginTop: 8}}>
                <label style={{display: 'block', marginBottom: 4}}>Amount (UAH):</label>
                <input
                    type="number"
                    placeholder="Сума в гривнях"
                    value={amountUAH}
                    onChange={(e) => setAmountUAH(e.target.value)}
                    style={{padding: 6, width: 200}}
                />
                <button
                    onClick={() => doConvert(amountUAH, selectedCurrencies)}
                    style={{marginLeft: 8, padding: '6px 10px'}}
                >
                    Convert
                </button>
            </div>

            <div style={{marginTop: 10}}>
                {fetchError && (
                    <div style={{color: 'red', marginBottom: 8}}>
                        Error loading rates: {fetchError}
                        <div>
                            <button onClick={() => dispatch(fetchRates())} style={{marginTop: 6}}>Спробувати ще раз</button>
                        </div>
                    </div>
                )}

                {lastUpdated && (
                    <div style={{fontSize: 12, color: '#555', marginBottom: 8}}>Last updated: {new Date(lastUpdated).toLocaleString()}</div>
                )}

                {selectedCurrencies.length === 0 ? (
                    <div>Please select at least one currency using the checkboxes above.</div>
                ) : (
                    selectedCurrencies.map((currency) => (
                        <div key={`res-${currency}`} style={{marginBottom: 6}}>
                            <strong>{currency}</strong> — rate: {rates && rates[currency] ? rates[currency] : 'N/A'}; converted: {converted && converted[currency] != null ? `${converted[currency].toFixed(4)} ${currency}` : '-'}
                        </div>
                    ))
                )}

                {/* history */}
                <div style={{marginTop: 12}}>
                    <h3>Recent Conversions</h3>
                    {history.length === 0 ? <div>No conversions yet</div> : (
                        <ul>
                            {history.map((h, idx) => (
                                <li key={`hist-${idx}`}>{new Date(h.time).toLocaleString()} — {h.amount} UAH → {h.result.toFixed(4)} {h.currency}</li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CurrencyConventor;