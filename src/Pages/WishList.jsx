import React from 'react'

import { FaCartPlus } from "react-icons/fa";
import { FaHeartCircleXmark } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const WishList = () => {
  return (
    <>
     <section className="py-5">
                <div className="container px-4 px-lg-5 mt-5">
                    <div className="row gx-4 gx-lg-5 row-cols-2 row-cols-md-3 row-cols-xl-4 justify-content-center">
                        <div className="col mb-5">
                            <div className="card h-100">
                               <Link to={'/detail/1'}>
                               <img className="card-img-top" src="https://dummyimage.com/450x300/dee2e6/6c757d.jpg" alt="..." />
                               </Link>
                                

                                <div className="card-body p-4">
                                    <div className="text-center">

                                        <h5 className="fw-bolder">Fancy Product</h5>

                                        $40.00 - $80.00
                                    </div>
                                </div>

                                <div className="card-footer p-4 pt-0 border-top-0 bg-transparent d-flex justify-content-between">
                                    <button className='btn'>
                                        <FaHeartCircleXmark style={{ color: 'red', fontSize: '25px' }} />
                                    </button>
                                    <button className='btn'>
                                        <FaCartPlus style={{ color: 'green', fontSize: '25px' }} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
    
    </>
  )
}

export default WishList