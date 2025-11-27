import React from 'react'
import User from '../images/catagories/png-clipart-user-profile-computer-icons-login-user-avatars-monochrome-black-thumbnail.png'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectItems } from '../Cart/cartSlice'
import { ShoppingCartIcon } from '@heroicons/react/24/outline'

const Navbar = () => {

    const cartdata = useSelector(selectItems);
    console.log(cartdata);

    return (
        <>
            <div className="container-fluid"
                style={{ backgroundColor: 'rgb(31 41 55 / var(--tw-bg-opacity, 1)' }}
            >
                <div className='container mb-1' >
                    <nav className="navbar navbar-expand-lg">
                        <div className="container-fluid mt-2">
                            <Link to={'/'} className=' d-flex text-primary text-decoration-none fs-3'><span className='text-danger px-2'>SSC</span> MOBILES</Link>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                <ul className="navbar-nav me-auto mx-auto mb-2 mb-lg-0">
                                    <div className="">
                                        <li className="nav-item">
                                            <Link
                                                className="nav-link active fs-5 text-light"
                                                style={{ marginRight: '750px' }}
                                                aria-current="page"
                                                to="/products"
                                            >                                               
                                            </Link>
                                        </li>
                                    </div>
                                </ul>

                                {/* <div> */}
                                <Link
                                    to={'/cart'}
                                >
                                    <ShoppingCartIcon
                                        className='text-secondary'
                                        style={{ height: '30px' }}
                                    />
                                </Link>
                                <div className="len text-white rounded rounded-2">
                                    <p className='text-danger d-flex mt-3'>{cartdata.length}</p>
                                </div>
                                {/* </div> */}

                                <div className="nav-item dropdown dropstart">
                                    <Link>
                                        <img
                                            src={User}
                                            alt="user"
                                            className='img-fluid rounded rounded-pill mb-1 ms-2 nav-link dropdown-toggle'
                                            width={41}
                                            data-bs-toggle='dropdown'
                                            aria-expanded='false'
                                        />
                                        <ul className='dropdown-menu mt-5 '>
                                            <li>
                                                <Link to={'/profile'} className='dropdown-item fw-semibold'>My Profile</Link>
                                            </li>
                                            <li>
                                                <Link to={'/my-orders'} className='dropdown-item fw-semibold'>My Orders</Link>
                                            </li>
                                            <li>
                                                <Link to={'/logout'} className='dropdown-item fw-semibold'>Sign Out</Link>
                                            </li>
                                        </ul>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </>
    )
}

export default Navbar