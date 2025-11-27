import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { selectUserInfo, updateUserAsync } from '../userSlice';
import { useForm } from 'react-hook-form';
import Navbar from '../../Navbar/Navbar';

const ProfileUser = () => {

    const dispatch = useDispatch();
    const userInfo = useSelector(selectUserInfo);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [selectedEditIndex, setSelectedEditIndex] = useState(-1);
    const [showAddAddressForm, setShowAddAddressForm] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm();

    const handleEdit = (addressUpdate, index) => {
        const newUser = { ...userInfo, addresses: [...userInfo.addresses] };
        console.log(newUser);
        newUser.addresses.splice(index, 1, addressUpdate);
        dispatch(updateUserAsync(newUser));
        setSelectedEditIndex(-1);
    }

    const handleEditForm = (index) => {
        setSelectedEditIndex(index);
        const address = userInfo.addresses[index];
        setValue('fullname', address.fullname);
        setValue('emailaddress', address.emailaddress);
        setValue('phone', address.phone);
        setValue('streetaddress', address.streetaddress);
        setValue('city', address.city);
        setValue('state', address.state);
        setValue('Pincode', address.Pincode);
    }

    const handleRemove = (e, index) => {
        const newUser = { ...userInfo, addresses: [...userInfo.addresses] };
        newUser.addresses.splice(index, 1);
        dispatch(updateUserAsync(newUser));
    }

    return (
        <>
            <Navbar />
            <div className="container-fluid color py-2">
                <p className='fs-3 fw-bold py-3 px-3 shadow text-success'>USER PROFILE</p>
                <h3 className="text-center mt-4">My Profile</h3>
                <div className="container mx-auto mt-4 px-4">
                    <hr className='mx-4 border border-1 border-dark-subtle' />
                    <div className="px-4">
                        <h2 className=' fw-bold text-dark'>
                            Name: {userInfo.name ? userInfo.name : 'New User'}
                        </h2>
                        <h5 className='my-5 fw-bold text-success'>
                            Email address : {userInfo.email}
                        </h5>
                    </div>
                </div>

                <button
                    className='btn btn-success mb-4'
                    style={{ marginLeft: '138px' }}
                    onClick={(e) => {
                        setShowAddAddressForm(true)
                        setSelectedAddress(-1)
                    }}
                    type='submit'
                >
                    Add New Address
                </button>

                {showAddAddressForm ? (
                    <div className="ms-5">

                        <div
                            style={{ marginLeft: '90px' }}
                        >
                            <h4>Personal Information</h4>
                            <p
                                style={{ fontSize: '14px' }}
                                className='text-secondary'
                            >
                                Use a Permanent address where you can receive mail.
                            </p>
                        </div>

                        <div className="container px-3 py-3 mb-5 m-auto">
                            <form
                                // noValidate
                                onSubmit={handleSubmit((data) => {
                                    dispatch(
                                        updateUserAsync({
                                            ...userInfo,
                                            addresses: [...userInfo.addresses, data]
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
                                        className="form-control border-2"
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
                                        className="form-control border-2"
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
                                        className="form-control border-2"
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
                                        className="form-control border-2"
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
                                        className="form-control border-2"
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
                                        className="form-control border-2"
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
                                        className="form-control border-2"
                                        id="Pincode"
                                        {...register('Pincode', {
                                            required: 'Pincode is required',
                                        })}
                                    />
                                </div>
                                <div className="container-fluid">
                                    <hr className='my-5' />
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
                    </div>
                ) : null}
                <p
                    className='text-secondary'
                    style={{marginLeft:'149px'}}
                >
                    Your Addresses :
                </p>
                <ul className='container px-5'>
                    {userInfo && userInfo.addresses.map((address, index) => (
                        <>
                            <div key={index}>
                                {selectedEditIndex === index ? (
                                    <div className="">
                                        <form
                                            noValidate
                                            onSubmit={handleSubmit((data) => {
                                                console.log(data);
                                                handleEdit(data, index);
                                                reset();
                                            })}
                                            className='row g-3'
                                        >
                                            <div
                                                className='ms-3'
                                            >
                                                <h4>Personal Information</h4>
                                                <p
                                                    style={{ fontSize: '14px' }}
                                                    className='text-secondary'
                                                >
                                                    Use a Permanent address where you can receive mail.
                                                </p>
                                            </div>

                                            <div className="container px-3 py-3 mb-5 m-auto">

                                                <div className="col-10">
                                                    <label
                                                        htmlFor="fullname"
                                                        className="form-label"
                                                    >
                                                        Fullname
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control border-2"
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
                                                        className="form-control border-2"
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
                                                        className="form-control border-2"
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
                                                        className="form-control border-2"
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
                                                        className="form-control border-2"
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
                                                        className="form-control border-2"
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
                                                        className="form-control border-2"
                                                        id="Pincode"
                                                        {...register('Pincode', {
                                                            required: 'Pincode is required',
                                                        })}
                                                    />
                                                </div>
                                                <div className="container-fluid">
                                                    <hr className='my-5' />
                                                    <div className="d-flex justify-content-end mx-2">
                                                        <div className="">
                                                            <button
                                                                onClick={(e) => setSelectedEditIndex(-1)}
                                                                type='button'
                                                                className='me-4 btn btn-close-white'
                                                            >
                                                                Cencel
                                                            </button>
                                                            <button
                                                                type='submit'
                                                                className='btn btn-primary'
                                                            >
                                                                Edit Address
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                ) : null}
                            </div>

                            <div>
                                <li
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
                                            <div className="mt-3 me-2 lh-md">
                                                <button
                                                    onClick={(e) => handleEditForm(index)}
                                                    type='button'
                                                    className='text-primary fw-semibold text-decoration-none border-0 color'
                                                >
                                                    Edit
                                                </button>
                                                <br />
                                                <button
                                                    onClick={(e) => handleRemove(e, index)}
                                                    type='button'
                                                    className='text-primary fw-semibold text-decoration-none border-0 color'
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </div>
                        </>
                    ))}
                </ul>
            </div >
        </>
    )
}

export default ProfileUser