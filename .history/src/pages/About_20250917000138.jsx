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

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function About() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error("Ошибка при загрузке:", err));
  }, [id]);

  if (!user) return <p className="p-4">Loading...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
      <p>
        <strong>Company:</strong> {user.company?.name}
      </p>
      <p>
        <strong>City:</strong> {user.address?.city}
      </p>
    </div>
  );
}

export default About;
