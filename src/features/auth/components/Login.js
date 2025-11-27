import React from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { loginUserAsync, selectError, selectLoggedInUser } from '../authSlice'

const Login = () => {

  const dispatch = useDispatch();
  const error = useSelector(selectError);
  const user = useSelector(selectLoggedInUser);
  console.log(user);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate()

  if (user && user.role === 'admin') {
    navigate('/adminpanel')
  }

  return (
    <>
      {user && user.role == 'user' && <Navigate to='/' replace={true}></Navigate>}
      <div className="container-fluid">
        <div className="mt-5 mx-auto">
          <div
            className="text-center border border-3 mx-auto border-dark-subtle bg-body-tertiary rounded mb-4"
            style={{ width: '380px', marginLeft: '560px' }}
          >
            <h2 className='mt-2 fw-bold'><span className='text-danger'>PANDYA</span> MOBILES</h2>
          </div>
          {/* <h2 className='text-center py-5 fw-bold'>Log in to your account</h2> */}

          <form
            noValidate
            onSubmit={handleSubmit((data) => {
              dispatch(
                loginUserAsync({
                  email: data.email,
                  password: data.password
                })
              )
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
                  {errors.email && (
                    <p className="text-red-500">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="password" className="col-form-label fw-medium mb-1">
                  Password:
                </label>
                <div className="col-12" style={{ width: '350px' }}>
                  <input
                    className='form-control form-control-md border-dark-subtle'
                    type='password'
                    {...register("password",
                      { required: true })
                    }
                  />
                  {errors.password && (
                    <p style={{ color: 'red' }}>{errors.password.message}</p>
                  )}
                  {error && <p style={{ color: 'red' }}>{error || error.message}</p>}
                </div>
              </div>

              <div className='d-grid gap-2 mt-4 mb-4'>
                <button type='submit' className='btn btn-primary'>Log in</button>
              </div>

              <div className="text-center">
                <p>not a member?</p>
                <Link
                  to={'/signup'}
                >
                  <span
                    style={{ color: '#281ee3ff' }}
                    className='fw-semibold me-1'
                  >
                    Create an Account
                  </span>
                </Link>
                <Link
                  to={'/forgot-password'}
                  className='fw-semibold'
                >
                  Forgot Password?
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login  