import React from 'react'
import Navbar from '../features/Navbar/Navbar'
import Productlist from '../features/Product/Components/Productlist'

const Home = () => {

  return (
    <div>
      <Navbar />
      <div className="">
        <div className="container-fluid">
          <p className='fs-3 fw-bold py-3 px-3 shadow text-success' style={{ backgroundColor: '#ffffffff' }}>MOBILES</p>
        </div>
      </div>
      {/* <Productlist></Productlist> */}
    </div>
  )
}

export default Home