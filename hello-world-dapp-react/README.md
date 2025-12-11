
# HelloWorld DApp (React + Truffle + Ganache)

This project is a simple React frontend for the `HelloWorld` smart contract from your TP8.
It connects to a contract already deployed on a local Ganache blockchain.

## 1. Requirements

- Node.js
- Ganache (GUI or CLI)
- Truffle project with `HelloWorld.sol` deployed

## 2. How to use

1. In your Truffle project, run:

   ```bash
   truffle migrate
   ```

2. Copy the deployed contract address from the migration output (network 5777).

3. Open `src/App.js` in this React project and replace:

   ```js
   const CONTRACT_ADDRESS = 'PASTE_YOUR_CONTRACT_ADDRESS_HERE';
   ```

   with your real address, for example:

   ```js
   const CONTRACT_ADDRESS = '0x1234...abcd';
   ```

4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the dev server:

   ```bash
   npm start
   ```

6. Make sure Ganache is running on `http://127.0.0.1:7545`.

7. Open the app in your browser (usually http://localhost:3000).

You should see:

- The current value from `yourName` on the blockchain.
- A form to update the name using `setName`.
