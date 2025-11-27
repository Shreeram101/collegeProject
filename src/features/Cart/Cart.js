import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteItemFromCartAsync, selectCartLoaded, selectItems } from './cartSlice'
import { Link, Navigate } from 'react-router-dom';

const Cart = () => {

    const dispatch = useDispatch();
    const items = useSelector(selectItems);
    const cartLoaded = useSelector(selectCartLoaded)
    var subtotal = 0;
    var totalItem = 0;
    console.log(items);

    const handleRemove = (id) => {
        console.log(id);
        dispatch(deleteItemFromCartAsync(id))
    }

    items && items.map((data) => {
        subtotal += data.qty * data.product.price
        totalItem += data.qty
    })

    return (
        <>
            {!items.length && cartLoaded && <Navigate to="/" replace={true}></Navigate>}
            <div className="text-center mt-5 mb-5">
                <h2>My Shopping Cart</h2>
            </div>

            <div className="container-fluid">
                <div className="container">
                    <div className="circle">
                        <table className='table table-light table-borderless'>
                            <thead>
                                <tr>
                                    <th className='col'>Product</th>
                                    <th className='col'>Category</th>
                                    <th className='col'>Quantity</th>
                                    <th className='col'>Price</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item) => (

                                    <>
                                        <tr>
                                            <td
                                                className='d-flex'
                                                key={item.product.id}
                                            >
                                                <img
                                                    src={require(`../../uploads/${item.product.avatar}`)}
                                                    alt={item.product.title}
                                                    className='rounded rounded-4'
                                                    height={130}
                                                    width={135}
                                                />
                                                <p
                                                    className='mx-3 mt-4 fw-semibold'
                                                    style={{ fontSize: '17px' }}
                                                >
                                                    {item.product.title}
                                                    <br />
                                                    <span
                                                        className='text-secondary'
                                                    >
                                                        Product ID :
                                                        {item.product.id}
                                                    </span>
                                                </p>
                                            </td>

                                            <td>
                                                <p
                                                    className='mt-5'
                                                    style={{ fontSize: '18px' }}
                                                >
                                                    {item.product.category}
                                                </p>
                                            </td>

                                            <td>
                                                <div className="mt-3 me-1 ms-2 text-center">
                                                    <div>
                                                        <label className='form-label'></label>
                                                        <input type="number" className="form-control" id="inline1-qty"
                                                            value={item.qty} min="1" max="99" style={{ width: '60px' }} />
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <p className='mt-5'>{item.product.price}</p>
                                            </td>
                                            <td>
                                                <div
                                                    onClick={e => { handleRemove(item.id) }}
                                                >
                                                    <Link
                                                        to=""
                                                        className='text-decoration-none'
                                                    >
                                                        <p
                                                            className='text-danger fw-medium'
                                                            style={{ marginTop: '45px' }}
                                                        >
                                                            Remove
                                                        </p>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    </>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="">
                        <div className="card mx-3 border-3">
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <div className="">
                                        <p className='fs-4 fw-semibold'>Subtotal</p>
                                        <p className='fs-5 fw-semibold'>Total Items in Cart</p>
                                    </div>
                                    <div className="">
                                        <p className='fs-5 fw-semibold'>{subtotal}</p>
                                        <p className='fs-5 fw-semibold text-end'>{totalItem} items</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-6">
                            <div className="d-grid gap-2 mt-4 mb-5 px-4">
                                <Link
                                    to={'/'}
                                    className='btn btn-dark py-2'
                                >
                                    Back to Shop
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="d-grid gap-2 mt-4 mb-5 px-4">
                                <Link
                                    to={'/checkout'}
                                    className='btn btn-primary py-2'
                                >
                                    Cheakout
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Cart