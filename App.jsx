import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [passwordLength, setPasswordLength] = useState(12);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [site, setSite] = useState('');
  const [username, setUsername] = useState('');
  const [savedPasswords, setSavedPasswords] = useState([]);
  const [passwordToSave, setPasswordToSave] = useState('');

  const generatePassword = () => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let password = '';
    for (let i = 0; i < passwordLength; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setGeneratedPassword(password);
    setPasswordToSave(password); // Optional: fill generated password to save
  };

  const handleSavePassword = () => {
    if (site && username && passwordToSave) {
      const newEntry = { site, username, password: passwordToSave };
      setSavedPasswords([...savedPasswords, newEntry]);
      setSite('');
      setUsername('');
      setPasswordToSave('');
    } else {
      alert("Please fill all fields before saving.");
    }
  };

  const handleDelete = (index) => {
    const updated = savedPasswords.filter((_, i) => i !== index);
    setSavedPasswords(updated);
  };

  return (
    <div className="app">
      {/* Navbar */}
      <div className="navbar">
        <span role="img" aria-label="lock">🔒</span> MyVault – Password Manager
      </div>

      {/* Center Content */}
      <div className="content">
        <div className="inner-container">

          {/* Password Generator Card */}
          <div className="card">
            <h2>Password Generator</h2>
            <p>Password Length: <strong>{passwordLength}</strong></p>
            <input
              type="range"
              min="6"
              max="24"
              value={passwordLength}
              onChange={(e) => setPasswordLength(e.target.value)}
            />
            <input
              type="text"
              value={generatedPassword}
              placeholder="Generated Password"
              readOnly
            />
            <button onClick={generatePassword}>Generate Password</button>
          </div>

          {/* Password Saver Card */}
          <div className="card">
            <h2>Password Saver</h2>
            <input
              type="text"
              placeholder="Site"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="text"
              placeholder="Password"
              value={passwordToSave}
              onChange={(e) => setPasswordToSave(e.target.value)}
            />
            <button onClick={handleSavePassword}>Save Password</button>

            <ul>
              {savedPasswords.map((entry, index) => (
                <li key={index}>
                  <div>
                    <strong>{entry.site}</strong> ({entry.username}) – {entry.password}
                  </div>
                  <button onClick={() => handleDelete(index)}>×</button>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
