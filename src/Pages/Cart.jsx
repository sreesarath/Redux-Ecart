import React from 'react'
import { IoTrashBin } from "react-icons/io5";

const Cart = () => {
  return (
    <>
    <div className='container-fluid py-4'>
      <h2 className='mb-4 fw-bold text-center '>Cart Summary</h2>
      <div className='row g-4' >
        <div className='col-12 col-lg-9'>
       <div className='table-responsive border shadow-sm rounded'>
           <table className='table table-hover align-middle mb-0'>
            <thead className='table-light'>
              <tr>
                <th className="d-none d-md-table-cell">ID</th>
                <th>Product Title</th>
                <th className="d-none d-sm-table-cell">Image</th>
                <th>Unit Price</th>
                <th>Quantity</th>
                <th>Total Price</th>
                <th className='text-center'>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="d-none d-md-table-cell">1</td>
                <td className='fw-bold'>Smart Watch</td>
                <td className="d-none d-sm-table-cell">
                  <img style={{ width: '60px', height: '60px', objectFit: 'cover' }} className='img-thumbnail' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdrhVVaYqcA9fLV_FLuCqpbJYTuVR3dShaQw&s" alt="img" />
                  </td>
                <td>1000</td>
                <td>
                 <div style={{maxWidth:'120px'}} className='input-group input-group-sm'>
                   <button className='btn btn-outline-secondary' type='button'>-</button>
                  <input type="text" className='form-control text-center' value='2' readOnly />
                  <button className='btn btn-outline-secondary'>+</button>

                 </div>


                </td>
                <td className='fw-bold'>2000</td>
                <td className='text-center'><button className='btn btn-outline-danger border-0'>
                 <IoTrashBin size={20} />
                  </button></td>
              </tr>
            </tbody>

          </table>
       </div>
        </div>
        <div className='col-12 col-lg-3'>
          <div className='p-4 border border-2 shadow-sm rounded bg-white'>
            <h5 className='mb-3 border-bottom pb-2'>Order Details</h5>
            <div className='d-flex justify-content-between mb-2'>
              <span>Total Items :</span>
             <span className='fw-bold text-info'>2</span>
            </div>
            <div className='d-flex justify-content-between mb-4'>
              <span>Total Price :</span>
             <span className='fw-bold text-success'>2000</span>
            </div>
            <div className='d-grid'>
              <button className='btn btn-success btn-lg'>CHECK OUT</button>
            </div>

          </div>
        </div>
        
      </div>

    </div>
    
    </>
  )
}

export default Cart