// import React from 'react'

// import { useParams } from 'react-router-dom'
// import useGetData from '../hooks/useGetData'

// function About() {
//   const {id} = useParams()

//   const {data} = useGetData(id)
//   return (
//     <div>
     
//         <h1>About: {id}</h1>
//     </div>
//   )
// }

// export default About

import { useParams } from "react-router-dom";

const users = [
  { id: 1, name: "Ali", email: "ali@example.com", phone: "+998 90 123 45 67", website: "ali.uz" },
  { id: 2, name: "Vali", email: "vali@example.com", phone: "+998 91 765 43 21", website: "vali.uz" },
];

function About() {
  const { id } = useParams();
  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return <p>User not found</p>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
    </div>
  );
}

export default About;

