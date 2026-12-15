
import { useState } from 'react';
import './App.css';

import Signup from './registration.jsx';
import Login from './Login.jsx';
import Todo from './Todo.jsx';

function App() {
  const [page, setPage] = useState('signup');

  return (
    <div>
      {page === 'signup' && (
        <>
          <Signup />
          <button onClick={() => setPage('login')}>
            Go to Login
          </button>
        </>
      )}

      {page === 'login' && (
        <Login onLogin={() => setPage('todo')} />
      )}

      {page === 'todo' && <Todo />}
    </div>
  );
}

export default App;
