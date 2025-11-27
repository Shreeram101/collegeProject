import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { insertProductAsync } from '../../Product/ProductSlice'
import { useNavigate } from 'react-router-dom'

const InsertProduct = () => {

    const [avatar, setavatar] = useState('');

    const navigate = useNavigate();

    const dispatch = useDispatch();


    const onSubmit = (data) => {

        const formData = new FormData();
        formData.append("avatar", avatar)
        formData.append("title", data.title)
        formData.append("description", data.description)
        formData.append("price", data.price)
        formData.append("rating", data.rating)
        formData.append("category", data.category)
        formData.append("stock", data.stock)

        dispatch(insertProductAsync(formData));
        navigate('/adminproductlist');
    }

    const handleUploadImage = (event) => {
        setavatar(event.target.files[0]);
    }

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    return (
        <>
            <div className="container py-1 ms-1 mt-3 bg-body-tertiary">
                <h2 className='text-center text-primary fw-medium mb-5'>Product Save info</h2>

                <div className="colo">
                    <div className="mx-4">
                        <form
                            className="row g-3"
                            onSubmit={handleSubmit(onSubmit)}
                            encType="multipart/form-data"
                        >
                            <div className="col-5">
                                <label htmlFor="title" className=" col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Title:</label>
                                <input
                                    className='form-control form-control-md border-dark-subtle'
                                    {...register("title",
                                        { required: true })
                                    }
                                />
                            </div>
                            <div className="col-7">
                                <label htmlFor="description" className=" col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Description: </label>
                                <input
                                    className='form-control form-control-md border-dark-subtle'
                                    {...register("description",
                                        { required: true })
                                    }
                                />
                            </div>
                            <div className="col-3">
                                <label htmlFor="price" className=" col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Price: </label>
                                <input
                                    className='form-control form-control-md border-dark-subtle'
                                    {...register("price",
                                        { required: true })
                                    }
                                />
                            </div>
                            <div className="col-3">
                                <label htmlFor="rating" className=" col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Rating: </label>
                                <input
                                    className='form-control form-control-md border-dark-subtle'
                                    {...register("rating",
                                        { required: true })
                                    }
                                />
                            </div>
                            <div className="col-3">
                                <label htmlFor="category" className=" col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Category: </label>
                                <input
                                    className='form-control form-control-md border-dark-subtle'
                                    {...register("category",
                                        { required: true })
                                    }
                                />
                            </div>
                            <div className="col-3">
                                <label htmlFor="stock" className=" col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Stock: </label>
                                <input
                                    className='form-control form-control-md border-dark-subtle'
                                    {...register("stock",
                                        { required: true })
                                    }
                                />
                            </div>

                            <div className="col-6">
                                <label htmlFor="thumbnail" className=" col-form-label fw-medium me-4" style={{ fontFamily: 'sans-serif' }}>Thumbnail: </label>
                                <input
                                    className="form-control form-control-md border-dark-subtle"
                                    type="file"
                                    id="thumbnail"
                                    onChange={handleUploadImage}
                                />
                            </div>

                            <div className="">
                                {/* <label htmlFor="title" className="col-form-label fs-5 fw-medium me-4" style={{ fontFamily: 'sans-serif' }}></label> */}
                                <button
                                    type='submit'
                                    className='btn btn-primary mt-3 mb-4'
                                >
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default InsertProduct