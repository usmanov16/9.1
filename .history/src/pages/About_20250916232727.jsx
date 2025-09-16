import React from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import useGetData from '../hooks/useGetData'

function About() {
  const {id} = useParams()

  const {data} = useGetData(id)
  return (
    <div>
        <Header/>
        <h1>About: {id}</h1>
    </div>
  )
}

export default About