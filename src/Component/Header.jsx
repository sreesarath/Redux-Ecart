import React from 'react'
import { FaHeart } from "react-icons/fa";
import { HiShoppingCart } from "react-icons/hi2";
import { Link } from 'react-router-dom';


const Header = () => {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-secondary">
            <div className="container px-4 px-lg-5 ">
                <Link style={{fontSize:'28px'}} className="navbar-brand  fw-bold" to={'/'}>ReduxCart</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                 <div style={{ maxWidth: '500px' }} className='mx-lg-auto my-3 my-lg-0 w-100'>
                   <div className='input-group'>
                    <input  type="search" placeholder='Enter keyword' className='form-control  ' />
                   </div>
                 </div>   
                    <div className="d-flex flex-column flex-lg-row gap-2">
            <Link to={'/wishlist'} className="btn btn-outline-dark d-flex align-items-center justify-content-center">
              <FaHeart style={{ color: '#ff4d4d', marginRight: '5px', fontSize: '20px' }} />
              <span>Wishlist</span>
              <span className="badge bg-dark text-white ms-2 rounded-pill">0</span>
            </Link>
            
            <Link to={'/cart'} className="btn btn-outline-dark d-flex align-items-center justify-content-center">
              <HiShoppingCart style={{ color: 'lightgreen', marginRight: '5px', fontSize: '20px' }} />
              <span>Cart</span>
              <span className="badge bg-dark text-white ms-2 rounded-pill">0</span>
            </Link>
          </div>
                </div>
            </div>
        </nav>
    
    </>
  )
}

export default Header