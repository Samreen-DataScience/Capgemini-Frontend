import React, { useState } from 'react'
import './forms.css'

const Forms = () => {
    let [formdata,setFormData] = useState({
        name:"",
        message:"",
      state:"",
        city:"",
      skill:"",
        gender:"",
        hobbies:[]
    })
   function handleForm(e){
    let value = e.target.value 
    let checked = e.target.checked 
    let name = e.target.name 
    let type = e.target.type 
    let updatedData = {...formdata}
    if(type==="checkbox"){
             if(checked){
                 updatedData.hobbies= formdata.hobbies.concat(value)
             }
             else{
                  updatedData.hobbies=formdata.hobbies.filter((item)=>{
                             return item!==value
                          })
             }
    }
    else{
      updatedData[name]=value
    }
     setFormData(updatedData)
   }
   function submit(e){
       e.preventDefault()
       console.log(formdata);
       
   }
  return (
    <div className='page-shell'>
      <form onSubmit={submit} className='styled-form'>
        <h2 className='form-title'>Registration Form</h2>

        <div className='form-grid'>
          <div className='form-field'>
            <label htmlFor='name'>Name</label>
            <input id='name' type='text' value={formdata.name} name='name' placeholder='Enter your name' onChange={handleForm} />
          </div>

          <div className='form-field'>
            <label htmlFor='state'>State</label>
            <input
              id='state'
              type='text'
              name='state'
              list='state-list'
              value={formdata.state}
              onChange={handleForm}
              placeholder='Choose or type state'
            />
            <datalist id='state-list'>
              <option value='Telangana' />
              <option value='Tamil Nadu' />
              <option value='Karnataka' />
              <option value='Andhra Pradesh' />
              <option value='Kerala' />
            </datalist>
          </div>

          <div className='form-field'>
            <label htmlFor='city'>City</label>
            <select id='city' onChange={handleForm} name='city' value={formdata.city}>
              <option value=''>Select City</option>
              <option value='Chennai'>Chennai</option>
              <option value='Bangalore'>Bangalore</option>
              <option value='Hyderabad'>Hyderabad</option>
            </select>
          </div>

          <div className='form-field'>
            <label htmlFor='skill'>Skills</label>
            <select id='skill' onChange={handleForm} name='skill' value={formdata.skill}>
              <option value=''>Select Skill</option>
              <optgroup label='Frontend'>
                <option value='HTML'>HTML</option>
                <option value='CSS'>CSS</option>
                <option value='React'>React</option>
              </optgroup>
              <optgroup label='Backend'>
                <option value='Node.js'>Node.js</option>
                <option value='Java'>Java</option>
                <option value='Python'>Python</option>
              </optgroup>
            </select>
          </div>

          <div className='form-field field-span-full'>
            <label htmlFor='message'>Message</label>
            <textarea id='message' value={formdata.message} onChange={handleForm} name='message' placeholder='Type your message' />
          </div>

          <div className='form-field field-span-full'>
            <p className='field-label'>Gender</p>
            <div className='choice-row'>
              <label className='choice-item' htmlFor='gender-female'>
                <input id='gender-female' name='gender' onChange={handleForm} type='radio' value='Female' checked={formdata.gender === 'Female'} />
                <span>Female</span>
              </label>

              <label className='choice-item' htmlFor='gender-male'>
                <input id='gender-male' name='gender' onChange={handleForm} type='radio' value='Male' checked={formdata.gender === 'Male'} />
                <span>Male</span>
              </label>
            </div>
          </div>

          <div className='form-field hobbies-field field-span-full'>
            <p className='field-label'>Hobbies</p>
            <div className='choice-row hobbies-grid'>
              <label className='choice-item' htmlFor='hobby-dancing'>
                <input id='hobby-dancing' name='hobbies' onChange={handleForm} type='checkbox' value='Dancing' checked={formdata.hobbies.includes('Dancing')} />
                <span>Dancing</span>
              </label>

              <label className='choice-item' htmlFor='hobby-sleeping'>
                <input id='hobby-sleeping' name='hobbies' onChange={handleForm} type='checkbox' value='Sleeping' checked={formdata.hobbies.includes('Sleeping')} />
                <span>Sleeping</span>
              </label>

              <label className='choice-item' htmlFor='hobby-eating'>
                <input id='hobby-eating' name='hobbies' onChange={handleForm} type='checkbox' value='Eating' checked={formdata.hobbies.includes('Eating')} />
                <span>Eating</span>
              </label>
            </div>
          </div>
        </div>

        <button className='submit-btn' type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default Forms
