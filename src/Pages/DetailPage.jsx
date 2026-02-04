import React, { useEffect } from 'react'
import { FaHeartCirclePlus } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductThunk } from '../Redux/Slices/ProductSlice';


const DetailPage = () => {

  const dispatch=useDispatch();

  const {id} =useParams();

  const {product,pending}=useSelector((state)=>state.productReducer)
  console.log(product);

  useEffect(()=>{
    if (product.length===0) {
      dispatch(fetchProductThunk())
      
    }

  },[dispatch,product.length])
  
  const data=product.find((val)=>val.id===parseInt(id));
  console.log(data);
  
  if (pending || !data) {
    return(
      <div className='text-center fw-bold mt-5'>
       Loading  Product Details.....
      </div>
    )
    
  };

  const InStock= data.stock > 0;


  return (
    <>
      <section className="py-5">
        <div className="container px-4 px-lg-5 my-5">
          <div className="row gx-4 gx-lg-5 align-items-center">
            <div className="col-md-6">
              <img className="card-img-top mb-5 mb-md-0" src={data.thumbnail} alt={data.title} /></div>
            <div className="col-md-6">
              <div className="small mb-2">
                <span className='fw-bold text-success'>Brand</span>: {data.brand}
              </div>
              <h1 className="display-5 fw-bolder">{data.title}</h1>
              <span  className={`badge ${InStock ?"bg-success":"bg-danger"} mb-1`}>
                {InStock?"In Stock":"Out Of Stock"}
              </span>
              <div className="fs-5 mb-3">
                <span className="text-decoration-line-through me-2 text-muted">$
                  {(data.price + data.price * data.discountPercentage / 100).toFixed(2)}
                </span>
                <span>{data.price}</span>
              </div>
              <p className="lead">
                {data.description}
              </p>
              <ul className="list-unstyled mb-4">

                <li>
                  <strong>Category:</strong> {data.category}
                </li>

                <li>
                  <strong>Rating:</strong> ⭐ {data.rating}
                </li>

                <li>
                  <strong>Stock:</strong> {data.stock} units
                </li>

                <li>
                  <strong>Warranty:</strong> {data.warrantyInformation}
                </li>

                <li>
                  <strong>Return Policy:</strong> {data.returnPolicy}
                </li>

                <li>
                  <strong>Shipping:</strong> {data.shippingInformation}
                </li>

                <li>
                  <strong>Minimum Order:</strong> {data.minimumOrderQuantity}
                </li>

                <li>
                  <strong>Weight:</strong> {data.weight} g
                </li>

              </ul>
              <div className="d-flex justify-content-between align-items-center">
                <button className='btn'>
                  <FaHeartCirclePlus style={{ color: 'red', fontSize: '35px' }} />
                </button>
                <button className='btn'>
                  <FaCartPlus style={{ color: 'green', fontSize: '35px' }} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default DetailPage