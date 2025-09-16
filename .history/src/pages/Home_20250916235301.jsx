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

import { Link } from "react-router-dom";

function Home({ users }) {
  return (
    <div className="container mx-auto p-4">
      <ul>
        {users.map((user) => (
          <li key={user.id} className="mb-2">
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
