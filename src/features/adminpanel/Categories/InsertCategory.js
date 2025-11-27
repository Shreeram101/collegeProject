import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { insertCategoryAsync } from '../../Product/ProductSlice'

const InsertCategory = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const onSubmit = (data) => {
        console.log(data);
        dispatch(insertCategoryAsync(data))

        
            navigate('/admincategorylist');
       
    }

    const {
        register,
        handleSubmit,
        // formState: { errors }, 
    } = useForm()

    return (
        <>
            <div className="container">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    encType="multipart/form-data"
                >
                    <div className="mb-3 row">
                        <label htmlFor="category" className="col-sm-1 col-form-label fs-5 fw-medium me-2 mt-4" style={{ fontFamily: 'sans-serif' }}>Category:</label>
                        <div className="col-sm-10">
                            <input
                                className='form-control form-control-md border-dark-subtle w-50 mt-4'
                                {...register("category",
                                    { required: true })
                                }
                            />
                        </div>
                    </div>

                    <div className="mb-3 row">
                        <label htmlFor="title" className="col-sm-1 col-form-label fs-5 fw-medium me-2" style={{ fontFamily: 'sans-serif' }}></label>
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


export default InsertCategory