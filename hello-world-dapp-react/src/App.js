
import React, { useEffect, useState } from 'react';
import web3 from './web3';
import helloWorldArtifact from './contracts/HelloWorld.json';

const CONTRACT_ADDRESS = '0x7a66e5e742B017e9efa74b65d4B94598CA72F11D';

function App() {
  const [accounts, setAccounts] = useState([]);
  const [contract, setContract] = useState(null);
  const [currentName, setCurrentName] = useState('');
  const [newName, setNewName] = useState('');
  const [status, setStatus] = useState('Connecting to Ganache & contract...');

  useEffect(() => {
    const init = async () => {
      try {
        const accs = await web3.eth.getAccounts();
        setAccounts(accs);

        if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS.startsWith('PASTE_')) {
          setStatus('⚠️ Please paste your deployed HelloWorld contract address in App.js');
          return;
        }

        const contractInstance = new web3.eth.Contract(
          helloWorldArtifact.abi,
          CONTRACT_ADDRESS
        );
        setContract(contractInstance);

        setStatus('Connected. Loading current name from blockchain...');
        const name = await contractInstance.methods.yourName().call();
        setCurrentName(name);
        setStatus('✅ Ready');
      } catch (err) {
        console.error(err);
        setStatus('❌ Error connecting to Ganache or loading contract. Check console.');
      }
    };

    init();
  }, []);

  const handleSetName = async (e) => {
    e.preventDefault();
    if (!contract) {
      alert('Contract not loaded yet.');
      return;
    }
    if (!newName.trim()) {
      alert('Please enter a name.');
      return;
    }
    try {
      setStatus('⏳ Sending transaction...');
      await contract.methods.setName(newName).send({ from: accounts[0] });
      setStatus('⏳ Transaction mined. Reading updated name...');
      const updated = await contract.methods.yourName().call();
      setCurrentName(updated);
      setNewName('');
      setStatus('✅ Name updated successfully!');
    } catch (err) {
      console.error(err);
      setStatus('❌ Transaction failed. Check console.');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>HelloWorld DApp</h1>
        <p style={styles.subtitle}>
          React + Web3.js + Ganache + Truffle
        </p>

        <div style={styles.section}>
          <strong>Status:</strong> {status}
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Current value in smart contract</h2>
          <p style={styles.bigText}>
            Hello <span style={styles.highlight}>{currentName || '...'}</span>
          </p>
        </div>

        <form onSubmit={handleSetName} style={styles.form}>
          <h2 style={styles.sectionTitle}>Update your name</h2>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter a new name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button type="submit" style={styles.button}>
            Set Name on Blockchain
          </button>
        </form>

        <div style={styles.footer}>
          <p>
            Using account: <code>{accounts[0] || 'No account detected'}</code>
          </p>
          <p style={{ fontSize: 12, opacity: 0.8 }}>
            Make sure Ganache is running and the contract address is correct.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a, #1e293b)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    color: '#e5e7eb',
    padding: '2rem',
  },
  card: {
    maxWidth: 600,
    width: '100%',
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: '2rem',
    boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
    border: '1px solid rgba(148, 163, 184, 0.3)',
  },
  title: {
    fontSize: 32,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 8,
  },
  bigText: {
    fontSize: 24,
  },
  highlight: {
    color: '#38bdf8',
    fontWeight: 600,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    marginBottom: 24,
  },
  input: {
    padding: '0.75rem 1rem',
    borderRadius: 8,
    border: '1px solid #4b5563',
    backgroundColor: '#020617',
    color: '#e5e7eb',
    outline: 'none',
    fontSize: 14,
  },
  button: {
    padding: '0.75rem 1rem',
    borderRadius: 999,
    border: 'none',
    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
    color: 'white',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 14,
  },
  footer: {
    borderTop: '1px solid rgba(148, 163, 184, 0.3)',
    paddingTop: 16,
    fontSize: 13,
  },
};

export default App;
