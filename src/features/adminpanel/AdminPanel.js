import React from 'react'
import { Link } from 'react-router-dom';

const AdminPanel = ({ children }) => {

    return (
        <>
            <div className="container-fluid">
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <h4 className='ms-4 mt-2 text-primary fw-bolder'><span className='text-danger px-2'>SSC</span> MOBILES</h4>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                {/* <form className="d-flex ms-lg-5 px-lg-5 ms-sm-2" role="search">
                                    <i className="fa-solid fa-magnifying-glass text-secondary my-3 ms-4"></i>
                                    <input className="form-control me-2 rounded-pill border-0 bg-body-tertiary mb-1" type="search" placeholder="Search..." aria-label="Search" />
                                </form> */}
                            </ul>
                        </div>
                        {/* <div className='d-flex'>
                            <div className="dropdown dropdown-center">
                                <Link className="dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    <img src={profile} alt="" className='rounded-circle img-fluid' width={35} />
                                </Link>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li><Link className="dropdown-item" to="#">Action</Link></li>
                                    <li><Link className="dropdown-item" to="#">Another action</Link></li>
                                </ul>
                            </div>
                        </div> */}
                    </div>
                </nav>
            </div>

            <div className="container-fluid">
                <div className="row gray">
                    <div className="col-lg-2 col-md-0 col-sm-0">
                        <div className="border border-top-0 border-start-0 border-bottom-0 border-1 border-secondary-subtle">

                            <ul className='py-2'>

                                <li className='list-unstyled py-2'>
                                    <Link
                                        to='/dashboard'
                                        className='text-decoration-none btn btn-primary pe-5 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-house me-3"></i>
                                        </span>
                                        Dashboard
                                    </Link>
                                </li>

                                {/* <li className='list-unstyled py-2'>
                                    <Link
                                        to='/adminorders'
                                        className='light text-decoration-none btn pe-5 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-list me-3"></i>
                                        </span>
                                        Orders
                                    </Link>
                                </li> */}

                                {/* <li className='list-unstyled py-2'>
                                    <Link
                                        to='/adminproductlist'
                                        className='light text-decoration-none btn pe-5 py-2 border border-0'
                                    >
                                        <span>
                                            <i className="fa-solid fa-globe me-3"></i>
                                        </span>
                                        Products
                                    </Link>
                                </li> */}

                                <li className='list-unstyled py-2'>
                                    <Link
                                        to='/admincategorylist'
                                        className='light text-decoration-none btn pe-5 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-folder me-3"></i>
                                        </span>
                                        Categories
                                    </Link>
                                </li>

                                {/* <li className='list-unstyled py-2'>
                                    <Link
                                        to=''
                                        className='light text-decoration-none btn pe-5 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-user me-3"></i>
                                        </span>
                                        Users
                                    </Link>
                                </li> */}

                            </ul>

                            <ul>
                                <p style={{ fontSize: "15px" }} className='text-secondary fw-semibold ms-2'>Authantication</p>
                                <li className='list-unstyled py-2'>
                                    <Link
                                        to='/signup'
                                        className='light1 text-decoration-none btn pe-5 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-user-plus me-3"></i>
                                        </span>
                                        Sign up
                                    </Link>
                                </li>

                                <li className='list-unstyled'>
                                    <Link
                                        to='/login'
                                        className='light1 text-decoration-none btn pe-5 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-right-to-bracket me-3"></i>
                                        </span>
                                        Sign in
                                    </Link>
                                </li>

                                {/* <li className='list-unstyled py-2'>
                                    <Link
                                        to=''
                                        className='light1 text-decoration-none btn pe-3 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-lock me-3"></i>
                                        </span>
                                        Forgot Password
                                    </Link>
                                </li> */}

                                {/* <li className='list-unstyled'>
                                    <Link
                                        to=''
                                        className='light1 text-decoration-none btn pe-3 py-2 border border-0'>
                                        <span>
                                            <i className="fa-solid fa-unlock me-3"></i>
                                        </span>
                                        Reset Password
                                    </Link>
                                </li> */}

                            </ul>
                        </div>
                    </div>

                    <div className="col-lg-10 col-md-10">
                        {children}
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminPanel