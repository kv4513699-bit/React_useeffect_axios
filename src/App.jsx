import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data));
  }, []);

  return (
    <>
      <h1>User List - Axios se Aayi</h1>
      {users.map((user) => (
        <h2 key={user.id}>{user.id}. {user.name} - {user.email}</h2>
      ))}
    </>
  );
};

export default App;