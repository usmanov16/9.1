import React, { useEffect, useState } from 'react'

const Api = "https://jsonplaceholder.typicode.com/users"
function useGetData(id) {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false) 

    const getData = async () => {
        setLoading(true)
        try {
            const response = await fetch(id ? Api + "/" + id : Api);
            if(!response.ok) {
                throw new Error("Xatolik bor")
            }
            const data = await response.json()
            setData(data)
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
       
    }
    useEffect(()=> {
        getData()
    }, [])

    return {data, error, loading}
}

export default useGetData