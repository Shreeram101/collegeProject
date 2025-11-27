import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Link, Navigate, useParams } from 'react-router-dom';
import { resetCartAsync } from '../features/Cart/cartSlice';
import { resetOrder } from '../features/Order/OrderSlice';

const SuccessOrder = () => {

  const dispatch = useDispatch();
  const params = useParams();

  useEffect(() => {

    dispatch(resetCartAsync())

    dispatch(resetOrder())
  }, [dispatch])

  return (
    <>
      {!params.id && <Navigate to={'/'} replace={true}></Navigate>}
      <div className="container">
        <div
          className="mt-5"
          style={{
            height: '400px',
            backgroundColor: 'whitesmoke'
          }}
        >
          <div className="text-center">

            <h1
              className='fw-semibold pt-5 mb-5'
              style={{ color: 'Highlight' }}
            >
              Order Successfully Placed
            </h1>

            <h2>Order Number #{params?.id}</h2>

            <p className='mt-5 fw-semibold text-secondary-subtle fs-5'>
              You can check your order in My Account > My Orders
            </p>

            <div className="mt-5">
              <Link
                to='/'
                className='rounded text-decoration-none py-2 px-3 bg-primary text-light'
              >
                Go back home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default SuccessOrder