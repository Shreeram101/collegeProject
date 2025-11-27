import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllOrdersAsync, selectOrders, selectTotalOrders } from '../../Order/OrderSlice';
import { ArrowUpIcon } from '@heroicons/react/16/solid';
import { ArrowDownIcon } from '@heroicons/react/24/outline';

const AdminOrders = () => {

    const dispatch = useDispatch();
    const orders = useSelector(selectOrders);
    console.log(orders);
    const totalOrders = useSelector(selectTotalOrders);
    console.log(totalOrders);
    const [sort, setSort] = useState({});
    console.log(sort);

    useEffect(() => {
        dispatch(fetchAllOrdersAsync({ sort }))
    }, [dispatch, sort])

    const handleSort = (sortOption) => {
        const sort = { _sort: sortOption.sort, _order: sortOption.order };
        console.log({ sort });
        setSort(sort)
    }

    return (
        <>
            <div className="container-fluid">
                <div className="py-2 text-danger">
                    <h1>Orders</h1>
                </div>
                <div className="d-flex">
                    <div className="tb tab">
                        <table className='table table-hover'>
                            <thead>
                                <tr className='text-uppercase d-flex justify-content-between mt-2'>
                                    <th
                                        className='cls py-0 text-start border border-bottom-0 border-start-0 border-end-0 border-top-0'
                                        onClick={(e) =>
                                            handleSort({
                                                sort: 'id',
                                                order: sort?._order === 'asc' ? 'dsc' : 'asc',
                                            })}
                                    >
                                        Order#{' '}
                                        {sort._sort === 'id' && (
                                            (sort._order === 'asc' ? (
                                                <ArrowUpIcon className='d-inline'></ArrowUpIcon>
                                            ) : (
                                                <ArrowDownIcon className='w-50 h-50 d-inline'></ArrowDownIcon>
                                            ))
                                        )}
                                    </th>
                                    <th className='py-0 px-0 text-start text-secondary-emphasis border border-bottom-0 border-start-0 border-end-0 border-top-0'>Items</th>
                                    <th
                                        className='py-0 px-0 text-start cls border border-bottom-0 border-start-0 border-end-0 border-top-0'
                                        onClick={(e) =>
                                            handleSort({
                                                sort: 'totalAmount',
                                                order: sort?._order === 'asc' ? 'dsc' : 'asc',
                                            })
                                        }
                                    >
                                        Total Amount{' '}
                                        {sort._sort === 'totalAmount' && (
                                            (sort._order === 'asc' ? (
                                                <ArrowUpIcon className='d-inline'></ArrowUpIcon>
                                            ) : (
                                                <ArrowDownIcon className='w-50 h-50 d-inline'></ArrowDownIcon>
                                            ))
                                        )}
                                    </th>
                                    <th className='py-0 px-0 text-start border border-bottom-0 border-start-0 border-end-0 border-top-0'>Shipping Address</th>
                                    <th className='py-0 px-0 text-start border border-bottom-0 border-start-0 border-end-0 border-top-0'>Status</th>
                                    <th className='py-0 me-2 text-start border border-bottom-0 border-start-0 border-end-0 border-top-0'>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr
                                        key={order.id}
                                    >
                                        <td className='py-2 px-0 text-start border border-bottom'>
                                            <div className="d-flex align-items-center">
                                                <div className="me-2">
                                                    <span className='fs-5'>
                                                        {order.id}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                    
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminOrders