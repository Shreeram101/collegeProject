import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLoggedInUserOrdersAsync, selectUserInfo, selectUserOrders } from '../userSlice';

const UserOrders = () => { 

    const dispatch = useDispatch();
    const orders = useSelector(selectUserOrders);
    const user = useSelector(selectUserInfo);
    console.log(user);

    useEffect(() => {
        dispatch(fetchLoggedInUserOrdersAsync(user.id))
    }, [dispatch])
    
    return (
        <>
            {
                orders && orders.map((order) => (
                    <div key={order.id}>
                        <div>
                            <hr className='m-auto mt-5 wid' />
                            <div className="container">
                                <div className="">
                                    <ul>
                                        {order.items.map((item) => (
                                            <li
                                                key={item.id}
                                                style={{ listStyleType: 'none' }}
                                            >
                                                <h1 className='mt-4 fw-bold'>
                                                    Order # {order.id}
                                                </h1>
                                                <div className="mx-3">
                                                    <div className="row">
                                                        <div className="col-md-4">
                                                            <div className="d-flex">
                                                                <div className="">
                                                                    <img
                                                                        src={require(`./../../../uploads/${item.product.avatar}`)}
                                                                        alt=""
                                                                        width={120}
                                                                        className='img-fluid border p-2 mt-3'
                                                                    />
                                                                </div>

                                                                <div className="">
                                                                    <p className='fw-semibold ms-2 mt-3 fs-5'>{item.product.title}</p>
                                                                    <p className='ms-2 text-secondary fw-semibold'>
                                                                        {item.product.category}
                                                                    </p>
                                                                    <p className='ms-2 fw-semibold'>Qty : {item.qty}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-md-8">
                                                            <div className="mt-4 fw-semibold d-flex justify-content-end">
                                                                Price : {item.product.price}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                        <hr className='border-secondary mt-4 mb-3' />
                                    </ul>
                                </div>
                            </div>
                            <div className="container">
                                <div className="d-flex justify-content-between">
                                    <p className='ms-5 fw-semibold'>Subtotal</p>
                                    <p className='me-3 fw-semibold'>{order.subtotal}</p>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <p className='ms-5 fw-semibold'>Total items in Cart</p>
                                    <p className='me-3 fw-semibold'>{order.totalItem}</p>
                                </div>

                                <div className="">
                                    <div className="text-secondary ms-5">Shipping Address : </div>
                                    <div className="px-5 mt-3 ms-3">
                                        <ul className='w-100 ps-0'>
                                            {user && user.addresses.map((address, index) => (
                                                <li
                                                    key={index}
                                                    className='px-3 rounded border border-2'
                                                    style={{ listStyleType: 'none' }}
                                                >
                                                    <div className="d-flex w-100">
                                                        <div className="d-flex justify-content-between w-100">
                                                            <p
                                                                className='fw-semibold lh-lg text-secondary-emphasis mt-3'
                                                                style={{ fontSize: '14px' }}
                                                            >
                                                                {address.fullname}
                                                                <br />
                                                                <span
                                                                    className=' text-secondary'
                                                                    style={{ fontSize: '13px' }}
                                                                >
                                                                    {address.streetaddress}
                                                                </span>
                                                            </p>
                                                            <p
                                                                className='mt-3'
                                                                style={{ fontSize: '14px' }}
                                                            >
                                                                Phone: {address.phone}
                                                                <br />
                                                                <span>
                                                                    <p className='mt-2 text-end text-secondary'>{address.city}</p>
                                                                </span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                ))
            }

        </>
    )
}

export default UserOrders