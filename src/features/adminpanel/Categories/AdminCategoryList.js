import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { categoryAsync, deleteCategoryAsync, selectCatagories } from '../../Product/ProductSlice'

const AdminCategoryList = () => {

  const Category = useSelector(selectCatagories)

  const dispatch = useDispatch();
  const [del, setDel] = useState(0)

  useEffect(() => {
    dispatch(categoryAsync());
  }, [dispatch, del])

  const handleDelete = (id) => {
    dispatch(deleteCategoryAsync(id))
    setDel((d) => d + 1)
  }

  return (
    <>
      <div className="container-fluid">
        <div className='py-3'>
          <h2 className='pb-3'>Categories</h2>
          <Link to='/insertcategory' className='btn btn-primary'>+ Add Category</Link>
        </div>
      </div>

      <div className="container-fluid py-4">
        <table className='table table-hover table-light'>
          <thead>
            <tr>
              <th>ID</th>
              <th>CATEGORY</th>
              <th className='text-center'>UPDATE & DELETE</th>
            </tr>
          </thead>

          <tbody>
            {
              Category.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.category}</td>
                  <td className='text-center'>
                    <Link
                      to={`/updatecategory/${c.id}`}
                      className='btn btn-outline-primary rounded-pill me-4'
                    >
                      <i className="fa-solid fa-pen"></i>
                    </Link>
                    <button
                      onClick={() => handleDelete(c.id)}
                      className='btn btn-outline-danger rounded-pill'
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

export default AdminCategoryList