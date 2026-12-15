import { useState } from 'react';
import axios from 'axios';
export default function Signup() {
const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSignup = async () => {

  try {
    const response = await axios.post(
      'http://localhost:8080/api/auth/register',
      {
        name: name,
        email: email,
        password: password
      }
    );

    alert(response.data);

  } catch (error) {
    alert('Signup failed');
  }

};
  return (
    <div>
      <h1>Signup Page</h1>

      <input type="text" placeholder="Enter your name" onChange={(e)=> setName(e.target.value)} />
      <br /><br />

      <input type="email" placeholder="Enter your email" onChange={(e)=> setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Enter your password" onChange={(e)=> setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleSignup}>Sign Up</button>
      <p>Already have an account? <a href="/login">Login</a></p>
    </div>
  );
}
