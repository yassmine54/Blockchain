
# HelloWorld Truffle Project

This is a minimal Truffle project for the `HelloWorld` smart contract that matches
the React DApp you downloaded.

## Structure

- contracts/
  - HelloWorld.sol
  - Migrations.sol
- migrations/
  - 1_initial_migration.js
  - 2_deploy_contracts.js
- test/
  - helloWorld.js
- truffle-config.js

## Usage

1. Make sure Ganache is running on `http://127.0.0.1:7545`.

2. Install dependencies (optional, since you can use global truffle):

   ```bash
   npm install
   ```

3. Compile contracts:

   ```bash
   truffle compile
   ```

4. Migrate to the development network:

   ```bash
   truffle migrate --network development
   ```

5. Note the deployed `HelloWorld` contract address from the migration output.

6. Open your React DApp project and set that address in `src/App.js`:

   ```js
   const CONTRACT_ADDRESS = "0x....";
   ```

7. Run tests (optional):

   ```bash
   truffle test
   ```
