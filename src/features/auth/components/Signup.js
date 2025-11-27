import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { createUserAsync } from '../authSlice'

const Signup = () => {

  const dispatch = useDispatch();
  const addUser = (data) => {
    dispatch(createUserAsync(data))
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  return (
    <>
      <div className="container-fluid">
        <div className="mt-5 mx-auto">
          <div
            className="text-center border border-3 mx-auto border-dark-subtle bg-body-tertiary rounded"
            style={{ width: '380px', marginLeft: '560px' }}
          >
            <h2 className='mt-2 fw-bold'><span className='text-danger'>PANDYA</span> MOBILES</h2>
          </div>

          <h2 className='text-center py-5 fw-bold'>Create a New Account</h2>

          <form
            className='d-flex justify-content-center'
            onSubmit={handleSubmit((data) => addUser(data))}
          >
            <div className="">
              <div className="mb-2">
                <label htmlFor="email" className="col-form-label fw-medium mb-1">
                  Email Address :
                </label>
                <div className="col-12" style={{ width: '350px' }}>
                  <input
                    className='form-control form-control-md border-dark-subtle'
                    type='email'
                    {...register("email", {
                      required: 'email is required',
                      pattern: {
                        value: /\b[\w\.-]+@[\w\.-]+\.\w{2,4}\b/gi,
                        message: 'email not valid',
                      },
                    })
                    }
                  />
                  {errors.email && (
                    <p className='text-danger'>{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="password" className=" col-form-label fw-medium mb-1">
                  Password :
                </label>
                <div className="col-12" style={{ width: '350px' }}>
                  <input
                    className='form-control form-control-md border-dark-subtle'
                    type='password'
                    {...register("password", {
                      required: 'password is required'
                    })
                    }
                  />
                  {errors.password && (
                    <p className="text-danger">{errors.password.message}</p>
                  )}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="confirmPassword" className="col-form-label fw-medium mb-1">
                  Confirm Password :
                </label>
                <div className="col-12" style={{ width: '350px' }}>
                  <input
                    id='confirmPassword'
                    className='form-control form-control-md border-dark-subtle'
                    type='password'
                    {...register("confirmPassword", {
                      required: 'Confirm Password is required',
                      validate: (value, formValues) =>
                        value === formValues.password || 'password not matching'
                    })
                    }
                  />
                  {errors.confirmPassword && (
                    <p className="text-danger">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>
              <div className='d-grid gap-2 mt-4 mb-4'>
                <button type='submit' className='btn btn-primary'>Sign up</button>
              </div>
              <div className="text-center">
                <p>Already a Member ?</p>
                <Link to={'/login'} >Login</Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Signup