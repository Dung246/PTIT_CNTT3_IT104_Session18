import React, { useState, useCallback } from 'react';

function LoginForm() {
  let [email, setEmail] = useState('');
  let [password, setPassword] = useState('');

  let handleSubmit = useCallback((event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log({
      email,
      password
    });
  }, [email, password]);

  return (
    <form onSubmit={handleSubmit} style={{ width: '300px', margin: '50px auto' }}>
      <div>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: '100%', marginBottom: '10px' }}
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: '100%', marginBottom: '10px' }}
        />
      </div>

      <button type="submit" style={{ width: '100%' }}>
        Submit
      </button>
    </form>
  );
}

export default LoginForm;
