import React from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'

const ForgotPassword = () => {

    const {
        register,
        handleSubmit,
        // formState: { errors },  
    } = useForm()

    return (
        <>
            <div className="container-fluid">
                <div className="">
                    <div className="d-flex justify-content-center">
                        <h4><span className='text-danger mt-5'>PANDYA</span> MOBILES</h4>
                    </div>
                    <h4 className='text-center py-5 fw-bold'>Enter Email to Reset Password</h4>

                    <form
                        noValidate
                        onSubmit={handleSubmit((data) => {

                        })}
                        className='d-flex justify-content-center'
                    >

                        <div className="">
                            <div className="mb-2">
                                <label htmlFor="email" className="col-form-label fw-medium mb-1">Email Address: </label>
                                <div className="col-12" style={{ width: '350px' }}>
                                    <input
                                        className='form-control form-control-md border-dark-subtle'
                                        {...register("email",
                                            { required: true })
                                        }
                                    />
                                </div>
                            </div>

                            <div className='d-grid gap-2 mt-4 mb-4'>
                                <button type='submit' className='btn btn-primary'>Log in</button>
                            </div>

                            <div className="text-center">
                                <p>Send me back to ?</p>
                                <Link to={'/login'} >Login</Link>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ForgotPassword