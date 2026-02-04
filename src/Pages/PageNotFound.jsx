import React from 'react'
import { Link } from 'react-router-dom'


const PageNotFound = () => {
  return (
        <div className="d-flex align-items-center justify-content-center min-vh-100 bg-dark text-light">
      <div className="text-center p-4">

        {/* 404 Number */}
        <h1 className="display-1 fw-bold text-danger"404></h1>

        {/* Title */}
        <h2 className="mb-3">Oops! Page Not Found</h2>

        {/* Description */}
        <p className="text-secondary mb-4">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Button */}
        <Link to="/" className="btn btn-primary px-4 py-2">
          Go Back Home
        </Link>

      </div>
    </div>
  )
}

export default PageNotFound
