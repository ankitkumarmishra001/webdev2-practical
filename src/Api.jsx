import React from 'react'

function Api() {
    fetch("https://dummyjson.com/products")
    .then(res =>(res.json))
    .then(data => (console.log(data)))
    .catch(err =>(console.log(err)))
  return (
      <> 
      useEffect(()  = {
        setImage(data[2])
      },[image])
      </>
    ) 
}

export default Api
