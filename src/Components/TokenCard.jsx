import React from 'react';

const TokenCard = ({ data }) => {
    // console.log(data);
    if (!data) return <div className="loading">No data found.</div>;

    return (
        <div className="token-card">
        <h2 className="token-title">{data.baseToken.symbol} / {data.quoteToken.symbol}</h2>
        <p><span className="label">Price:</span> ${parseFloat(data.priceUsd).toFixed(4)}</p>
        <p><span className="label">24h Change:</span> 
            <span className={data.priceChange24h >= 0 ? 'positive' : 'negative'}>
            {data.priceChange24h.toFixed(2)}%
            </span>
        </p>
        <p><span className="label">24h Volume:</span> ${Number(data.volume24h).toLocaleString()}</p>
        <p><span className="label">Liquidity:</span> ${Number(data.liquidityUsd).toLocaleString()}</p>
        <p><span className="label">Market Cap:</span> {data.marketCap ? `$${Number(data.marketCap).toLocaleString()}` : 'N/A'}</p>
        <a href={data.pairLink} target="_blank" rel="noreferrer" className="link-button">View on Dexscreener</a>
        </div>
    );
};

export default TokenCard;
