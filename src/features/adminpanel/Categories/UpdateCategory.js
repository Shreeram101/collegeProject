import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { editCategoryAsync, selectCategoryy, updateCategoryAsync } from '../../Product/ProductSlice'
import { useNavigate, useParams } from 'react-router-dom'

const UpdateCategory = () => {

    const Category = useSelector(selectCategoryy)
    // console.log(Category);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { id } = useParams();

    const onSubmit = (data) => {
        const updatecategory = { ...data, id: id }
        console.log(updatecategory);
        dispatch(editCategoryAsync(updatecategory))
        navigate('/admincategorylist')
    }

    const {
        register,
        handleSubmit,
        // formState: { errors }, 
    } = useForm()

    useEffect(() => {
        dispatch(updateCategoryAsync(id))
    }, [dispatch, id])

    return (
        <>
            <div className="container">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div className="mb-3 row">
                        <label htmlFor="category" className="col-sm-1 col-form-label fs-5 fw-medium me-2 mt-4" style={{ fontFamily: 'sans-serif' }}>Category:</label>
                        <div className="col-sm-10">
                            <input
                                className='form-control form-control-md border-dark-subtle w-50 mt-4'
                                name='category'
                                defaultValue={Category.category}
                                {...register("category",
                                    { required: true })
                                }
                            />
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

export default UpdateCategory