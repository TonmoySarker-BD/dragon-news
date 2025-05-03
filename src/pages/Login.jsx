import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
    const [error , setError] = useState("");
    const {signIn , setUser} = use(AuthContext)
    const location =useLocation();
    const navigate = useNavigate();


    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        signIn(email ,password).then((userCredential) => {
            const user = userCredential.user;
            setUser(user);
            navigate(`${location.state ? location.state : "/"}`)
        })
        .catch((error) => {
            const errorCode = error.code;
            setError(errorCode);
            // const errorMessage = error.message;
            // alert(errorCode , errorMessage);
        });
    }
    return (
        <div className='flex justify-center items-center min-h-screen '>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-2xl text-center'>
                    Login Your Account
                </h2>
                <div className="card-body">
                    <form onSubmit={handleLogin} className="fieldset">

                        <label className="label">Email</label>
                        <input type="email" name='email' className="input" placeholder="Email" required />

                        <label className="label">Password</label>
                        <input type="password" name='password' className="input" placeholder="Password" required />

                        {
                            error && <p className='text-red-400 text-xs'>{error}</p>
                        }

                        <div><a className="link link-hover">Forgot password?</a></div>

                        <button type='submit' className="btn btn-neutral mt-4">Login</button>
                        <p className='font-semibold text-center pt-5'>
                            Don't Have An Account ? <Link className='text-secondary' to='/auth/register'>Register</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;