import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectCategoryy } from '../ProductSlice'
import Pagination from '../../common/Pagination';

const Main = () => {

    const category = useSelector(selectCategoryy);
    const dispatch = useDispatch

    useEffect(() => {

    })

    return (
        <>
            <div>
                <div className="container-fluid">
                    <Pagination />
                </div>
            </div>
        </>
    )
}

export default Main