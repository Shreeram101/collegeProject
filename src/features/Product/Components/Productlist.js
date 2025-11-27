import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { categoryAsync, productAsync, selectAllProducts, selectCatagories } from '../ProductSlice'
import { Link } from 'react-router-dom';
import Navbar from '../../Navbar/Navbar';
import Pagination from '../../common/Pagination';

const Productlist = () => {

    const Products = useSelector(selectAllProducts);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(productAsync())
        dispatch(categoryAsync())
    }, [dispatch])

    return (
        <>

            <Navbar />
            <div className="container-fluid shadow" style={{ backgroundColor: '#ffffffff' }}>
                <div className="">
                    <div className="container-fluid">
                        <p className='fs-3 fw-bold py-3 px-3 shadow text-success' style={{ backgroundColor: '#ffffffff' }}>MOBILES</p>
                    </div>
                </div>
                <div
                    className="container bg-body-tertiary px-5 py-1">
                    <div className="row">
                        {
                            Products.map((Product) => (
                                <div
                                    className='col-lg-4 py-4'
                                    key={Product.id}
                                > 
                                    <div className='text-decoration-none'>
                                        <div
                                            className="card rounded-3 border-0 shadow-lg p-1"
                                            style={{ height: '530px', backgroundColor:'whitesmoke' }}
                                        >
                                            <img
                                                src={require(`./../../../uploads/${Product.avatar}`)} 
                                                className="card-img-top img-fluid p-3 mb-4"
                                                alt={Product.title}
                                            />
                                            <div className="row">
                                                <div className="col-md-9">
                                                    <div className="card-body">
                                                        <h5 className="card-title text-center d-flex justify-content-start fw-bold ">{Product.title}</h5>
                                                        <div className="d-flex justify-content-start pt-3">
                                                            <div className='d-flex'>
                                                                <i className="fa-regular fa-star me-1 mt-1 text-dark fs-5"></i>
                                                                <p className='fw-bold fs-5'>{Product.rating}</p>
                                                            </div>
                                                            <p className='ms-4 fw-semibold'>
                                                                <span className='fw-bold fs-5'>Price : </span>
                                                                <span className='fw-bold fs-5'>{Product.price}</span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="col-md-3">
                                                    <div className="padding">
                                                        <Link
                                                            to={`/product-detail/${Product.id}`}
                                                            className='btn btn-outline-primary mt-4 p-3 border-2 rounded-3'
                                                        >
                                                            <i className="fa-solid fa-cart-shopping fs-4"></i>
                                                        </Link>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                        <Pagination />
                    </div>
                </div>
            </div>
            {/* </div> */}
            {/* </div> */}
        </>
    )
}

export default Productlist