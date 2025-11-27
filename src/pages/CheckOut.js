import React, { useState } from 'react'
import { deleteItemFromCartAsync, selectItems } from '../features/Cart/cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import { selectUserInfo, updateUserAsync } from '../features/user/userSlice';
import { useForm } from 'react-hook-form';
import { Link, Navigate } from 'react-router-dom';
import { createOrderAsync, selectCurrentOrder } from '../features/Order/OrderSlice';

const CheckOut = () => {

    const items = useSelector(selectItems);
    const user = useSelector(selectUserInfo);
    const currentOrder = useSelector(selectCurrentOrder);
    console.log(currentOrder);
    var subtotal = 0;
    var totalItem = 0;
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        reset,
        // formState: { errors },
    } = useForm();

    const handleRemove = (id) => {
        console.log(id);
        dispatch(deleteItemFromCartAsync(id));
    }

    items && items.map((data) => {
        subtotal += data.qty * data.product.price
        totalItem += data.qty
    })

    const [selectedAddress, setSelectedAddress] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(null)

    const handleAddress = (e) => {
        console.log(e.target.value);
        setSelectedAddress(user.addresses[e.target.value])
    }

    const handlePayment = (e) => {
        setPaymentMethod(e.target.value);
    }

    const handleOrder = (e) => {
        if (selectedAddress && paymentMethod) {
            const order = {
                items,
                subtotal,
                totalItem,
                user: user.id,
                paymentMethod,
                selectedAddress,
            };
            dispatch(createOrderAsync(order));
        } else {
            alert('Enter Address and Payment method');
        }
    }

    return (
        <>
            {/* {!items.length && <Navigate to={'/'} replace={true}></Navigate>} */}

            {currentOrder && currentOrder.paymentMethod === 'cash' && (
                <Navigate
                    to={`/order-success/${currentOrder.id}`}
                    replace={true}
                ></Navigate>
            )}

            <div className="container-fluid py-5" style={{ backgroundColor: 'whitesmoke' }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7">
                            <div>
                                <h3>Personal Informartion</h3>
                                <p
                                    style={{ fontSize: '14px' }}
                                    className='text-secondary'
                                >
                                    Use a permanent address where you can receive mail.
                                </p>
                            </div>

                            <div className="">
                                <form
                                    // noValidate
                                    onSubmit={handleSubmit((data) => {
                                        dispatch(
                                            updateUserAsync({
                                                ...user,
                                                addresses: [...user.addresses, data]
                                            })
                                        );
                                        reset();
                                    })}
                                    name='address'
                                    className="row g-3"
                                >
                                    <div className="col-10">
                                        <label
                                            htmlFor="fullname"
                                            className="form-label"
                                        >
                                            Fullname
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="fullname"
                                            {...register('fullname', {
                                                required: 'fullname is required',
                                            })}
                                        />
                                    </div>
                                    <div className="col-8">
                                        <label
                                            htmlFor="emailaddress"
                                            className="form-label"
                                        >
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="emailaddress"
                                            {...register('emailaddress', {
                                                required: 'emailaddress is required',
                                            })}
                                        />
                                    </div>
                                    <div className="col-6">
                                        <label
                                            htmlFor="phone"
                                            className="form-label"
                                        >
                                            Phone
                                        </label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            id="phone"
                                            {...register('phone', {
                                                required: 'phone is required',
                                            })}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label
                                            htmlFor="streetaddress"
                                            className="form-label"
                                        >
                                            Street Address
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="streetaddress"
                                            {...register('streetaddress', {
                                                required: 'streetaddress is required',
                                            })}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label
                                            htmlFor="city"
                                            className="form-label"
                                        >
                                            City
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="city"
                                            {...register('city', {
                                                required: 'city is required',
                                            })}
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label
                                            htmlFor="state"
                                            className="form-label"
                                        >
                                            State
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="state"
                                            {...register('state', {
                                                required: 'state is required',
                                            })}
                                        />
                                    </div>
                                    <div className="col-md-2">
                                        <label
                                            htmlFor="Pincode"
                                            className="form-label"
                                        >
                                            Pincode
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="Pincode"
                                            {...register('Pincode', {
                                                required: 'Pincode is required',
                                            })}
                                        />
                                    </div>
                                    <div className="container-fluid">
                                        <hr className='mt-3' />
                                        {/* <hr /> */}
                                        <div className="d-flex justify-content-end mx-2">
                                            <div className="">
                                                <button
                                                    type='button'
                                                    className='me-4 btn btn-close-white'
                                                >
                                                    Reset
                                                </button>
                                                <button
                                                    type='submit'
                                                    className='btn btn-primary'
                                                >
                                                    Add Address
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>

                            <div className="mt-3">
                                <p className='fw-semibold'>
                                    addresses
                                    <br />
                                    <span className='fw-lighter text-secondary'>
                                        Choose from Existing addresses
                                    </span>
                                </p>
                            </div>

                            <ul className='w-100 ps-0'>
                                {user && user.addresses.map((address, index) => (
                                    <li
                                        key={index}
                                        className='px-3 py-1 rounded brdr'
                                        style={{ listStyleType: 'none' }}
                                    >
                                        <div className="d-flex w-100">
                                            <input
                                                onChange={handleAddress}
                                                name='address'
                                                type="radio"
                                                value={index}
                                                className='border-secondary bg-light text-info mb-4 me-3'
                                                style={{ width: '16px' }}
                                            />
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

                            <div className="mt-5">
                                <p
                                    className='fw-semibold'
                                    style={{ fontSize: '14px' }}
                                >
                                    Payment Methods
                                </p>
                                <p className='text-secondary'>Choose One</p>

                                <ul className='w-100 ps-1'>
                                    <li
                                        className='d-flex form-check mb-3'
                                        style={{ listStyleType: 'none' }}
                                    >
                                        <input
                                            onChange={handlePayment}
                                            checked={paymentMethod === 'cash'}
                                            value='cash'
                                            className='form-check-input'
                                            type="radio"
                                            name="radio"
                                            id="radio1"
                                        />
                                        <label
                                            className='form-check-label fw-semibold ms-2 mt-1'
                                            style={{ fontSize: '15px' }}
                                        >
                                            Cash
                                        </label>
                                    </li>

                                    <li
                                        className='d-flex form-check'
                                        style={{ listStyleType: 'none' }}
                                    >
                                        <input
                                            onChange={handlePayment}
                                            checked={paymentMethod === 'card'}
                                            value='card'
                                            className='form-check-input'
                                            width={25}
                                            type="radio"
                                            name="radio"
                                            id="radio2"
                                        />
                                        <label
                                            className='form-check-label fw-semibold ms-2 mt-1'
                                            style={{ fontSize: '15px' }}
                                        >
                                            Card Payment
                                        </label>
                                    </li>

                                </ul>

                            </div>

                        </div>
                        <div className="col-lg-5 px-4">
                            <h1>Cart</h1>

                            <div className="d-flex justify-content-between">
                                <p className='fw-bolder mt-3'>Product</p>
                                <p className='fw-bolder mt-3'>Price</p>
                            </div>
                            <hr />
                            {items.map((item) => (
                                <div className="row my-4">
                                    <div className="col-lg-10">
                                        <div className="d-flex">
                                            <img
                                                src={require(`../uploads/${item.product.avatar}`)}
                                                alt={item.product.title}
                                                width={110}
                                                height={110}
                                            />
                                            <p className='ms-2 fw-semibold'
                                            >
                                                {item.product.title}
                                                <br />
                                                <div className='d-flex mt-3'>
                                                    <label className='form-label me-2 mt-2'>Qty : </label>
                                                    <input type="number" className="form-control" id="inline1-qty"
                                                        value={item.qty} min="1" max="99" style={{ width: '60px' }} />
                                                </div>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="col-lg-2">
                                        <p className='text-end fw-semibold'>{item.product.price}</p>
                                        <div className="mt-4">
                                            <div
                                                onClick={e => { handleRemove(item.id) }}
                                            >
                                                <Link
                                                    to=""
                                                    className='text-decoration-none'
                                                >
                                                    <p
                                                        className='text-primary fw-medium ms-2'
                                                        style={{ marginTop: '45px' }}
                                                    >
                                                        Remove
                                                    </p>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <hr />
                            <div className="">
                                <div className="">
                                    <div className="border-2">
                                        <div className="">
                                            <div className="d-flex justify-content-between">
                                                <div>
                                                    <p className='fs-5 fw-semibold'>Subtotal</p>
                                                    <p className='fs-5 fw-semibold'>Total Items in Cart</p>
                                                </div>
                                                <div className="">
                                                    <p className='fs-5 fw-semibold'>
                                                        <i class="fa-solid fa-indian-rupee-sign fs-6 me-1"></i>
                                                        {subtotal}
                                                    </p>
                                                    <p className='fs-5 fw-semibold text-end'>{totalItem} items</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <p
                                        style={{ fontSize: '14px' }}
                                        className='text-secondary'
                                    >
                                        Shipping and taxes calculated at checkout.
                                    </p>
                                </div>
                                <div className="d-grid gap-2 mt-4 mb-5">
                                    <button
                                        onClick={handleOrder}
                                        className='btn btn-primary py-3'
                                    >
                                        Order Now
                                    </button>
                                    {/* <div className=""> */}
                                    <p className='text-center text-secondary'>or</p>
                                    <div className="d-flex justify-content-center">
                                        <Link
                                            to={'/products'}
                                            className='text-decoration-none'
                                        >
                                            Continue Shopping
                                        </Link>
                                        <i class="fa-solid fa-arrow-right mt-2 text-primary ms-1"></i>
                                    </div>
                                </div>
                                {/* </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CheckOut