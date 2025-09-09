import { useState } from 'react';
import TokenCard from './Components/TokenCard';  
import './App.css';

const allowedChains = ['ethereum'];
const isValidContractAddress = (address) => /^0x[a-fA-F0-9]{40}$/.test(address);

const App = () => {
const [chain, setChain] = useState('ethereum');
const [contractAddress, setContractAddress] = useState('0x8ad599c3a0ff1de082011efddc58f1908eb6e6d8');
const [error, setError] = useState(null);
const [tokenData, setTokenData] = useState(null);
const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setError(null);
  setTokenData(null);

  if (!allowedChains.includes(chain.toLowerCase())) {
    setError(`Invalid chain. Allowed: ${allowedChains.join(', ')}`);
    return;
  }

  if (!isValidContractAddress(contractAddress)) {
    setError('Invalid contract address format');
    return;
  }

  setLoading(true);

  try {
    const url = `https://dex-dash-board-backend.vercel.app/api/token/${chain.toLowerCase()}/${contractAddress}`
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    const data = await response.json();
    setTokenData(data);
  } catch (err) {
    setError('Error fetching token data');
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="app-container">
      <h1 className="app-title">DEX Stats Dashboard</h1>

      <form className="input-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="chain">Blockchain Chain</label>
          <input
            type="text"
            id="chain"
            placeholder="e.g. ethereum, bsc, polygon"
            value={chain}
            onChange={(e) => setChain(e.target.value)}
            autoComplete="off"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contractAddress">Contract Address</label>
          <input
            type="text"
            id="contractAddress"
            placeholder="0x1234...abcd"
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            autoComplete="off"
            required
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Loading...' : 'Get Token Data'}
        </button>
      </form>

      {tokenData ? (
        <TokenCard data={tokenData} />
      ) : (
        <p className="instructions">Enter chain and contract address to view data.</p>
      )}
    </main>
  );
};

export default App;
