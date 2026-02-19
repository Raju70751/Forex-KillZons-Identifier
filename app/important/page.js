import Header from "../components/header";

const macroEvents = [
    {
        id: 1,
        event: "FOMC",
        category: "Monetary Policy",
        releaseDay: "Wednesday",
        releaseTimeIST: "11:30 PM IST",
        preEventBehavior: "Price compression / liquidity build-up",
        spikeBehavior: "High volatility / liquidity sweep",
        postEventBehavior: "True directional expansion",

        bullishScenario: "Rate Cut / Dovish Tone",
        bearishScenario: "Rate Hike / Hawkish Tone",

        dollarSentimentBullish: "Weak",
        dollarSentimentBearish: "Strong",

        forexImpact: "Major USD pairs volatility",
        goldImpact: "Highly sensitive",
        cryptoImpact: "Strong volatility",
        stocksImpact: "High index movement",
        bondsImpact: "Treasury yield spike",
    },

    {
        id: 2,
        event: "CPI",
        category: "Inflation Data",
        releaseDay: "Usually Tuesday/Wednesday",
        releaseTimeIST: "06:00 PM IST",
        preEventBehavior: "Tight consolidation",
        spikeBehavior: "Fast impulse move",
        postEventBehavior: "Retracement then continuation",

        bullishScenario: "Lower Than Expected Inflation",
        bearishScenario: "Higher Than Expected Inflation",

        dollarSentimentBullish: "Weak",
        dollarSentimentBearish: "Strong",

        forexImpact: "USD volatility",
        goldImpact: "Inverse to USD",
        cryptoImpact: "Risk-on if soft inflation",
        stocksImpact: "Rally on cooling inflation",
        bondsImpact: "Yields fall if soft data",
    },

    {
        id: 3,
        event: "NFP",
        category: "Employment Data",
        releaseDay: "First Friday of Month",
        releaseTimeIST: "06:00 PM IST",
        preEventBehavior: "Range-bound / liquidity pools",
        spikeBehavior: "Sharp spike both sides",
        postEventBehavior: "Directional continuation",

        bullishScenario: "Weak Jobs Data",
        bearishScenario: "Strong Jobs Data",

        dollarSentimentBullish: "Weak",
        dollarSentimentBearish: "Strong",

        forexImpact: "Extreme USD movement",
        goldImpact: "Volatile",
        cryptoImpact: "Liquidity-driven spike",
        stocksImpact: "Mixed reaction",
        bondsImpact: "Yield adjustment",
    },

    {
        id: 4,
        event: "PPI",
        category: "Producer Inflation",
        releaseDay: "Thursday",
        releaseTimeIST: "06:00 PM IST",
        preEventBehavior: "Slow grind / compression",
        spikeBehavior: "Quick volatility burst",
        postEventBehavior: "Continuation based on CPI expectation",

        bullishScenario: "Lower Producer Inflation",
        bearishScenario: "Higher Producer Inflation",

        dollarSentimentBullish: "Weak",
        dollarSentimentBearish: "Strong",

        forexImpact: "USD reaction",
        goldImpact: "Inverse USD move",
        cryptoImpact: "Moderate volatility",
        stocksImpact: "Positive if soft inflation",
        bondsImpact: "Yield fluctuation",
    }
];

export default function Important() {
    return (
        <div>
            <Header />
            <div className="inline-flex justify-center w-full items-start flex-wrap">
                {macroEvents.map(event => (
                    <div key={event.id} className="m-2 py-4 gap-6 rounded bg-indigo-50 inset-shadow-sm inset-shadow-indigo-500 px-10 w-150 min-h-100 overflow-auto">
                        <div className="inline-flex justify-between w-full items-start">
                            <h2 className="font-bold">Event :{event.event}</h2>
                            <h2 className="font-bold text-red-400">{event.category}</h2>
                        </div>
                        <div className="inline-flex justify-between w-full items-start">
                            <h2 className="font-md">{event.releaseDay}</h2>
                            <h2 className="font-bold text-gray-400">{event.releaseTimeIST}</h2>
                        </div>
                        <p className="text-md font-bold text-green-500 ">Bullish Scnerio:{event.bullishScenario}</p>
                        <p className="text-md font-bold text-red-500 ">Bullish Scnerio:{event.bullishScenario}</p>
                        <div className="shadow-xl rounded gap-2 p-3 mb-3">
                            <p>Doller Sentiment : {event.dollarSentimentBullish}</p>
                            <p>Doller Sentiment : {event.dollarSentimentBearish}</p>
                        </div>
                        <div className="shadow-xl rounded gap-2 mb-3 p-3">
                            <p>Pre : {event.preEventBehavior}</p>
                            <p>Spike : {event.spikeBehavior}</p>
                            <p>Post : {event.postEventBehavior}</p>
                        </div>
                        <div className="shadow-xl/5 bg-indigo-100  rounded gap-2 p-3 mt-2">
                            <p className="underline font-bold text-green-500">Impact On Bullish Scnerio</p>
                            <p className="font-bold">Forex : <span className="font-normal">{event.forexImpact}</span></p>
                            <p className="font-bold">Crypto : <span className="font-normal">{event.cryptoImpact}</span></p>
                            <p className="font-bold">Gold : <span className="font-normal">{event.goldImpact}</span></p>
                            <p className="font-bold">Stocks : <span className="font-normal">{event.stocksImpact}</span></p>
                            <p className="font-bold">Bonds : <span className="font-normal">{event.bondsImpact}</span></p>

                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}