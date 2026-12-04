import { useState } from 'react'

import './App.css'

function App() {

  const [applianceName,setApplianceName] = useState('')
  const [appliance,setAppliance] = useState([])
const [selectedCategory ,setSelectedCategory] = useState('Cooling')
const [searchText , setSearchText] = useState('')

const [purchDate,setPurchDate] = useState('')
const [price,setPrice] = useState('')
const [selectedAppliance , setSelectedAppliance] = useState(null)

const filteredAppliance = appliance.filter((item)=>
item.name.toLowerCase().includes(searchText.toLowerCase()))
 const totalExpenses = appliance.reduce((total,item)=>{
            return total+item.price
          },0)
function addAppliance(){
  if(applianceName.trim()===''){
    return 
  }
  if(price===''|| Number(price)<0){
    return
  }
  setAppliance([...appliance,
    {
      id: Date.now(),
      name : applianceName.trim(),
    category : selectedCategory,
    purchDate : purchDate,
    price: Number(price)
    }
  ])
  setApplianceName('')
  setPurchDate('')
  setPrice('')

}

function deleteAppliance(id) {
  const updatedAppliance = appliance.filter((item,i)=>{
    return item.id !== id
  })
  setAppliance(updatedAppliance)
}

function saveChanges (){
  const updatedAppliance = appliance.map((item) =>{
    if(item.id === selectedAppliance.id){
      return {
        ...selectedAppliance,
        price : Number(selectedAppliance.price  )
      }
    }
    return item
  })
  setAppliance(updatedAppliance)
  setSelectedAppliance(null )
}
  return (
    <>
    <div className='app'><aside>
      <h2>HomeOS</h2>
      <p>Manage your home appliances</p>
     <p className="nav-active">Dashboard</p>
      <p>My Appliances</p>
      <p>Maintenance</p>
      <p>Warranties</p>
      <p>Expenses</p>
      </aside>
      <main><h1>
        Good Morning!</h1>
        <p>Here's what's happening around your home today.</p>
        <input placeholder="Enter appliance name"
        value = {applianceName} 
         onChange={(e)=>setApplianceName(e.target.value)}/>
         <select value = {selectedCategory}
         onChange = {(e) =>setSelectedCategory(e.target.value)}>
          <option value="Cooling">Cooling</option>
          <option value="Kitchen">Kitchen</option>
          <option value="Cleaning">Cleaning</option>
          <option value="Electronics">Electronics</option>
         </select>
         <input type="number"
         placeholder='Enter purchase price'
         value={price}
         onChange={(e)=>setPrice(e.target.value)} />
        <button onClick={addAppliance }>Add Appliance</button>
        <div className='summary-grid'>
        <div className='summary-card'>
          <h3>Total Appliances</h3>
          <p className='card-value'>{appliance.length}</p>
          <p className='card-description'>Connected to your home</p>
          </div>
          <div className='summary-card'>
            <h3>Active Warranties</h3>
            <p className='card-value'>0</p>
            <p className='card-description' >Warranties currently valid</p>
          </div>
          <div className='summary-card'>
            <h3>Upcoming Maintenance</h3>
            <p className='card-value'>0</p>
            <p className='card-description'>Due this month</p>
          </div>
          <div className='summary-card'>
            <h3>Total Expenses</h3>
            <p className='card-value'>₹{totalExpenses}</p>
            <p className='card-description'>Total money spent</p>

          </div>
        </div>


        <h2>My Appliances</h2>
        {
          selectedAppliance && (
            <div className="edit-form">
              <h2>Edit Appliance</h2>
              <input 
              value = {selectedAppliance.name}
              onChange={(e)=> 
                setSelectedAppliance({...selectedAppliance,
                  name : e.target.value})
              }
              />
              <select 
              value={selectedAppliance.category}
              onChange={(e)=>
                setSelectedAppliance({
                  ...selectedAppliance,
                    
                    category:e.target.value 
                  })
                
              }>
                <option value="Cooling">Cooling</option>
      <option value="Kitchen">Kitchen</option>
      <option value="Cleaning">Cleaning</option>
      <option value="Electronics">Electronics</option>
              </select>
              <input
      type="date"
      value={selectedAppliance.purchDate}
      onChange={(e) =>
        setSelectedAppliance({
          ...selectedAppliance,
          purchDate: e.target.value
        })
      }
    />

    <input
      type="number"
      value={selectedAppliance.price}
      onChange={(e) =>
        setSelectedAppliance({
          ...selectedAppliance,
          price: e.target.value
        })
      }
    />
    
    <button onClick={saveChanges}>Save Changes</button>
    <button onClick={()=>setSelectedAppliance(null)}>Cancel</button>
  </div>
)}
         
        <input 
        placeholder='Search appliances...'
        value={searchText}
        onChange={(e)=>setSearchText(e.target.value)}/>
        <input type="date"
        value={purchDate} 
        onChange={(e)=>setPurchDate(e.target.value)}/>
        <div className='appliance-list'>
          {appliance.length===0 ? (
            <p>No appliances added yet.</p>
          ):(
          filteredAppliance.map((item)=>(
            <div key={item.id} className='appliance-item'>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <p>Purchased: {item.purchDate}</p>
              <p>Price: ₹{item.price}</p>
              <button onClick={()=>setSelectedAppliance(item)}>Edit</button>
            <button onClick={()=>deleteAppliance(item.id)}>Delete</button></div>
          )
         
          ))}
          
        </div>


        <h2>Recent Activity</h2>
        <div className='activity-list'>
          <div className='activity-item'>
            <h3>AC maintenance completed</h3>
          <p className="activity-date">Today</p>
          </div>
          <div className='activity-item'>
            <h3>Washing Machine Maintenance scheduled</h3>
            <p className="activity-date">Tomorrow</p>
          </div>
          
        </div>
        </main>
      </div>
      
    </>
  )
}

export default App
