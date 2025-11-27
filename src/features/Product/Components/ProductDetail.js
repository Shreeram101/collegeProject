import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductByIdAsync, selectProductById } from '../ProductSlice'
import { useParams } from 'react-router-dom'
import { addToCartAsync } from '../../Cart/cartSlice'
import { selectLoggedInUser } from '../../auth/authSlice'

const ProductDetail = () => {

    const [qty, setQty] = useState(1);

    const { id } = useParams();
    const dispatch = useDispatch();
    const user = useSelector(selectLoggedInUser);
    // const items = useSelector(selectItems);
    const selectedproduct = useSelector(selectProductById);

    useEffect(() => {
        dispatch(fetchProductByIdAsync(id))
    }, [dispatch, id])

    const handleCart = (e) => {
        e.preventDefault();
        const item = { product: selectedproduct.id, user: user.id, qty }
        console.log(item);
        dispatch(addToCartAsync(item))
    }

    const decrement = () => {
        if (qty > 1) {
            setQty((q) => q - 1)
        }
    }
    const increment = () => {
        setQty((q) => q + 1)
    }

    return (
        <>
            {selectedproduct &&
                <div className="container rounded rounded mt-5 shadow-lg py-5" style={{ height: '640px' }}>
                    <div className="row">
                        <div className="col-lg-5">
                            {
                                selectedproduct && selectedproduct.avatar &&
                                <img
                                    src={require(`../../../uploads/${selectedproduct.avatar}`)}
                                    alt="avatar"
                                    width={520}
                                    className='img-fluid'
                                />
                            }
                        </div>
                        <div className="col-lg-7 py-2">
                            <h3 className='pt-3 text-uppercase fw-semibold'>{selectedproduct.title}</h3>
                            <p className='pt-1 fw-semibold fs-4'>
                                <span className='fw-semibold'>Price : </span>
                                {selectedproduct.price}
                            </p>
                            <div className='d-flex'>
                                <p className='fw-semibold fs-4' >{selectedproduct.rating} /</p>
                                <div className='pt-2 ms-1'>
                                    <i className="fa-solid fa-star text-secondary"></i>
                                    <i className="fa-solid fa-star text-secondary"></i>
                                    <i className="fa-solid fa-star text-secondary"></i>
                                    <i className="fa-solid fa-star text-secondary"></i>
                                    <i className="fa-solid fa-star text-secondary"></i>
                                </div>
                            </div>
                            <hr style={{ width: '700px' }} className='border-2' />
                            <p className='d-flex justify-content-start text-secondary fw-semibold me-5 py-2'>{selectedproduct.description}</p>
                            <hr style={{ width: '700px' }} className='border-2' />

                            <p className='fw-bold fs-5'>Color : </p>
                            <div className="d-flex mb-3">
                                <div className="form-check me-3">
                                    <input className="form-check-input p-3 bg-body-tertiary rounded" id="defaultCheck1" />
                                    <label className="form-check-label" htmlFor="defaultCheck1">
                                    </label>
                                </div>
                                <div className="form-check me-3">
                                    <input className="form-check-input p-3 bg-success-subtle rounded" id="defaultCheck2" />
                                    <label className="form-check-label" htmlFor="defaultCheck2">
                                    </label>
                                </div>
                                <div className="form-check me-3">
                                    <input className="form-check-input p-3 bg-dark rounded" id="defaultCheck3" />
                                    <label className="form-check-label" htmlFor="defaultCheck3">
                                    </label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input p-3 bg-warning-subtle rounded" id="defaultCheck4" />
                                    <label className="form-check-label" htmlFor="defaultCheck4">
                                    </label>
                                </div>
                            </div>

                            <div className="">
                                
                            </div>

                            <div className="">
                                <label className="form-label fw-bold mb-3">Select Quantity:</label>
                                <div className="d-flex justify-content-start gap-2">
                                    <button className="btn quantity-btn" onClick={decrement}>
                                        <i className="fas fa-minus"></i>
                                    </button>
                                    <input type="number" className="form-control quantity-input" id="quantityInput"
                                        value={qty} min="1" max="99" style={{ width: '60px' }} />
                                    <button className="btn quantity-btn" onClick={increment}>
                                        <i className="fas fa-plus"></i>
                                    </button>
                                </div>
                            </div>

                            <div className="pt-3">
                                <button
                                    type='submit'
                                    className='btn btn-primary px-4'
                                    onClick={handleCart}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}

export default ProductDetail