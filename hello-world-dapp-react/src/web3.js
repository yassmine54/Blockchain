
import Web3 from 'web3';

// Connect directly to Ganache RPC
// Make sure Ganache is running on http://127.0.0.1:7545
const GANACHE_RPC_URL = 'http://127.0.0.1:7545';

let web3;

if (typeof window !== 'undefined' && window.ethereum) {
  // If MetaMask is installed, you can also use this provider
  web3 = new Web3(window.ethereum);
  // Optionally request accounts:
  // window.ethereum.request({ method: 'eth_requestAccounts' });
} else {
  // Fallback: direct HTTP connection to Ganache
  web3 = new Web3(new Web3.providers.HttpProvider(GANACHE_RPC_URL));
}

export default web3;
