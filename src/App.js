import React from 'react';
import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { getUsers } from './redux/userSlice'; 
import { useEffect } from 'react';

function App() {

  const dispatch = useDispatch();

  // store'daki users slice'tan verileri alıyoruz
  const users = useSelector((state)=> state.users.users);
  const status = useSelector((state)=> state.users.status);
  const error = useSelector((state)=> state.users.error);

  // component yüklendiğinde user'ları çek
  useEffect(()=>{
    if(status==="idle"){// eğer status "idle" ise yani henüz veri çekilmemişse
      dispatch(getUsers());// getUsers action'ını dispatch ediyoruz.
    }
  },[status,dispatch]);// status veya dispatch değiştiğinde useEffect tekrar render edilir.


  return (
    <div>
      <h1>Users List</h1>
      {status==='loading' && <p>Loading...</p>}
      {status ==='failed' && <p>Error:{error}</p>}
      {status==='succeeded' && (
        <ul>
          {users.map((user)=>(
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
        )}
    </div>
  );
}

export default App;
