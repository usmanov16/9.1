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



