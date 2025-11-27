import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'
import { deleteProductAsync, productAsync, selectAllProducts } from '../../Product/ProductSlice';
import { useEffect, useState } from 'react';

const AdminProductList = () => {

    const products = useSelector(selectAllProducts);

    const [del, setDel] = useState(0)

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(productAsync())
    }, [dispatch, del])

    const handleDelete = (id) => {
        dispatch(deleteProductAsync(id))
        setDel((d) => d + 1)
    }

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <h2 className='py-3'>Products</h2>
                        <Link to="/insertproduct" className='btn btn-primary'>+ Add Product</Link>
                    </div>
                    {/* <div className="col-md-6"> */}
                        {/* <div className="py-3"> */}
                            {/* <span> */}
                            {/* <form className="d-flex ms-lg-5 px-lg-5 ms-sm-2 mt-5" role="search">
                                    <input className="form-control bg-body-tertiary mb-1 me-2 bg-light pb-2" type="search" placeholder="Search..." aria-label="Search" />
                                    <div className="dropdown">
                                        <Link className="btn btn-outline-secondary dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            Status
                                        </Link>
                                        <ul className="dropdown-menu">
                                            <li><Link className="dropdown-item" to="#">New Items</Link></li>
                                            <li><Link className="dropdown-item" to="#">Featured</Link></li>
                                            <li><Link className="dropdown-item" to="#">Out of Stock</Link></li>
                                        </ul>
                                    </div>
                                </form> */}
                            {/* </span> */}
                        {/* </div> */}
                    {/* </div> */}
                </div>
            </div>

            <div className="container-fluid py-4">
                <table className="table table-hover table-light">
                    <thead>
                        <tr>
                            <th>PRODUCTS</th>
                            <th>TITLE</th>
                            <th>PRICE</th>
                            <th>CATEGORY</th>
                            <th>STOCK</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products && products.map((product) => (

                                <tr key={product.id}>
                                    <th>
                                        {
                                            product.avatar &&
                                            <img
                                                src={require(`./../../../uploads/${product.avatar}`)}
                                                alt='img'
                                                width={100}
                                                className='img-fluid bg-body-tertiary'
                                            />
                                        }
                                    </th>
                                    <td className='pt-4 fw-semibold'>{product.title}</td>
                                    <td className='pt-4 fw-semibold'>{product.price}</td>
                                    <td className='pt-4 fw-semibold'>{product.category}</td>
                                    <td className='pt-4 fw-semibold'>{product.stock}</td>
                                    <td className='pt-3'>
                                        <Link
                                            to={`/updateproduct/${product.id}`}
                                            className='btn btn-outline-primary rounded-pill me-4'
                                        >
                                            <i className="fa-solid fa-pen"></i>
                                        </Link>
                                        <button
                                            className='btn btn-outline-danger rounded-pill'
                                            onClick={() => handleDelete(product.id)}
                                        >
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default AdminProductList