import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { editProductAsync, selectProductById, updateProductAsync } from '../../Product/ProductSlice';
import { useNavigate, useParams } from 'react-router-dom';

const UpdateProduct = () => {

  const navigate = useNavigate()
  const products = useSelector(selectProductById);

  const dispatch = useDispatch();
 
  const { id } = useParams();

  const onsubmit = (data) => {
    const update = { ...data, id: id };
    dispatch(editProductAsync(update));
    navigate('/adminproductlist')
  }

  const {
    register,
    handleSubmit,
    // formState: { errors },
  } = useForm(); 

  useEffect(() => {
    dispatch(updateProductAsync(id))
  }, [dispatch, id])

  return (
    <>
      <div className="container">
        <form
          onSubmit={handleSubmit(onsubmit)}
          encType="multipart/form-data"
          className='py-5'
        >
          <div className="mb-3 row">
            <label htmlFor="title" className="col-sm-1 col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Title:</label>
            <div
              className="col-sm-10"
            >
              <input
                className='form-control form-control-md border-dark-subtle w-50'
                name='title'
                defaultValue={products.title}
                {...register("title",
                  { required: true })
                }
              />
              {/* {errors.name && <span>This field is required</span>} */}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="description" className="col-sm-1 col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Description: </label>
            <div className="col-sm-10">
              <input
                className='form-control form-control-md border-dark-subtle w-50'
                name='description'
                defaultValue={products.description}
                {...register("description",
                  { required: true })
                }
              />
              {/* {errors.description &&  <span>This field is required</span>} */}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="price" className="col-sm-1 col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Price: </label>
            <div className="col-sm-10">
              <input
                className='form-control form-control-md border-dark-subtle w-50'
                name='price'
                defaultValue={products.price}
                {...register("price",
                  { required: true })
                }
              />
              {/* {errors.price && <span>This field is required</span>} */}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="rating" className="col-sm-1 col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Rating: </label>
            <div className="col-sm-10">
              <input
                className='form-control form-control-md border-dark-subtle w-50'
                name='rating'
                defaultValue={products.rating}
                {...register("rating",
                  { required: true })
                }
              />
              {/* {errors.rating && <span>This field is required</span>} */}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="category" className="col-sm-1 col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Category: </label>
            <div className="col-sm-10">
              <input
                className='form-control form-control-md border-dark-subtle w-50'
                name='category'
                defaultValue={products.category}
                {...register("category",
                  { required: true })
                }
              />
              {/* {errors.stock && <span>This field is required</span>} */}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="stock" className="col-sm-1 col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Stock: </label>
            <div className="col-sm-10">
              <input
                className='form-control form-control-md border-dark-subtle w-50'
                name='stock'
                defaultValue={products.stock}
                {...register("stock",
                  { required: true })
                }
              />
              {/* {errors.category && <span>This field is required</span>} */}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="title" className="col-sm-1 col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}></label>
            <div className="col-sm-10">
              <button
                type='submit'
                className='btn btn-primary mt-4'
              >
                Submit
              </button>
              {/* {errors.name && <span>This field is required</span>} */}
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default UpdateProduct