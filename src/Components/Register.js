import React, { useState } from 'react';

function Register() {
  const [email, setEmail] = useState('');
  const [count, setCount] = useState('');
  

  const handleRegister = (e) => {
    e.preventDefault();
    alert(`Registered with Email: ${email}`);
  };

  return (
    <div className='two'>
      <h2 >Register Page</h2>
      
      <form onSubmit={handleRegister}>
        <input type="FirstName" placeholder="FirstName" onChange={(e) => setEmail(e.target.value)} required /><br />
        <input type="LastName" placeholder="LastName" onChange={(e) => setCount(e.target.value)} required /><br />
        <input type="date" placeholder="DOB" onChange={(e) => setCount(e.target.value)} required /><br />
        <input type="number" placeholder="PhoneNumber" onChange={(e) => setCount(e.target.value)} required /><br />
        <input type="Email" placeholder="Email" onChange={(e) => setCount(e.target.value)} required /><br />
        <input type="Password" placeholder="Create Password" onChange={(e) => setCount(e.target.value)} required /><br />
        <input type="password" placeholder="Confirm Password" onChange={(e) => setCount(e.target.value)} required /><br /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
