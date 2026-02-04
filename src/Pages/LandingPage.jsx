import React, { useEffect } from 'react'
import { FaHeartCirclePlus } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductThunk } from '../Redux/Slices/ProductSlice';




const LandingPage = () => {
    const dispatch=useDispatch()
    const {product,pending,error}=useSelector((state)=>state.productReducer)
   
    useEffect(()=>{
    dispatch(fetchProductThunk())
    },[])
    return (
        <>
            <header className="bg-dark py-5">
                <div className="container px-4 px-lg-5 my-5">
                    <div className="text-center text-white">
                        <h1 className="display-4 fw-bolder"><span className='fw-bold text-danger'>Shop</span> in <span className='text-success'>style</span></h1>
                        <p className="lead fw-normal text-white-50 mb-0">With this shop homepage template</p>
                    </div>
                </div>
            </header>

            {/* section */}
            <section className="py-5">
                <div className="container px-4 px-lg-5 mt-5">
                    
                <div className="row gx-4 gx-lg-5 row-cols-2 row-cols-md-3 row-cols-xl-4 justify-content-center">
                  {
  pending ? (

    // Loading
    <div className='text-center w-100'>
      <div role='status' className='spinner-border text-primary'></div>
      <p className='fw-bold '>Loading Products.....</p>
    </div>

  ) : error ? (

    // Error
    <p className='text-danger fw-bold text-center'>Error : {error}</p>

  ) : product && product.length > 0 ? (

    // Products
    product.map((val) => (
      <div key={val.id} className="col mb-5">
        <div className="card h-100">

          <Link to={`/detail/${val.id}`}>
            <img
              className="card-img-top"
              src={val.thumbnail}
              alt={val.title}
            />
          </Link>

          <div className="card-body p-4">
            <div className="text-center">

              <h5 className="fw-bolder">{val.title.slice(0,15)}..</h5>

              ${val.price}
            </div>
          </div>

          <div className="card-footer p-4 pt-0 border-top-0 bg-transparent d-flex justify-content-between">

            <button className='btn'>
              <FaHeartCirclePlus style={{ color: 'red', fontSize: '25px' }} />
            </button>

            <button className='btn'>
              <FaCartPlus style={{ color: 'green', fontSize: '25px' }} />
            </button>

          </div>
        </div>
      </div>
    ))

  ) : (

    // No Products
    <p className="text-center fw-bold w-100">No products found.</p>

  )
}

                       
                    </div>
                </div>
            </section>
            <div className='d-flex my-3 justify-content-center'>
                <div className=' gap-4 d-flex align-items-center'>
                    <button className='btn'><FaAngleDoubleLeft /></button>
                    <span>1/10</span>
                    <button className='btn'><FaAngleDoubleRight /></button>
                </div>

            </div>


        </>
    )
}

export default LandingPage