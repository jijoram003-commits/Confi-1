import React, { useState } from 'react';




function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in with Email: ${email} and Password: ${password}`);
  };

  return (
    <div className='two'>
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}><br /><br /><br />
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required /><br /> <br />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required /><br /> <br />
        <button type="submit">Login</button>
        
        
      </form>
    </div>
  );
}

export default Login;
