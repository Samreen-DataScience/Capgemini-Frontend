import React from 'react'
import { useState } from 'react'

const ApiCategory = () => {
    let [name,setname] = useState("")
    let [image,setImage] = useState("")
    function handleName(e){
        setname(e.target.value)
    }
    function handleImage(e){
        setImage(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault()
        console.log(name,image);
        // fetch("https://api.escuelajs.co/api/v1/categories/",{
        //     method:"POST",
        //     headers:{"Content-Type" : "application/json"},
        //     body:JSON.stringify({name:name,image:image})
        // })


        fetch("https://api.escuelajs.co/api/v1/categories/35",{
            method:"PUT",
            headers:{"Content-Type" : "application/json"},
            body:JSON.stringify({name:name,image:image})
        })
        
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
               <input type="text"  placeholder='Enter your name' onChange={handleName} value={name}/>
      <br /><br />
      <input type="text" placeholder='Give image' onChange={handleImage} value={image}/>
      <br /><br />
      <button>Submit</button>
        </form>
    </div>
  )
}

export default ApiCategory
