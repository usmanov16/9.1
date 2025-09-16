// import React from 'react'
// import Header from '../components/Header'
// import useGetData from '../hooks/useGetData'
// import { Link } from 'react-router-dom'

// function Home() {
//   const {data, error, loading} = useGetData()
//   if(loading) {
//     return <span className="loading loading-infinity loading-lg"></span>
//   }

//   return (
//     <div>
//       <h1>Maxsulotlar:</h1>
//       {data && (
//         <ul className='flex flex-col gap-5'>
//           {data.map((obj) => {
//             return <li key={obj.id}>
//              <Link to={"/about/" + obj.id}>{obj.name}</Link>
//             </li>
//           })}
//         </ul>
//       )}
//     </div>
//   )
 
// }

// export default Home

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Ошибка при загрузке:", err));
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Users</h1>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id}>
            <Link 
              to={`/about/${user.id}`} 
              className="text-blue-600 hover:underline"
            >
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;


