import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
    const [nameError, setNameError] = useState("");
    const navigate = useNavigate();
    const { createUser, setUser, updateUser } = use(AuthContext)
    const handleRegister = (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        if (name.length < 3) {
            setNameError("Name should be more then 3 character");
            return;
        } else {
            setNameError("");
        }
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        createUser(email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo });
                        navigate("/");
                    })
                    .catch((error) => {
                        console.log(error);
                        setUser(user);
                    });
                setUser(user);
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorCode, errorMessage);
            });

    }
    return (
        <div className='flex justify-center items-center min-h-screen '>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-2xl text-center'>
                    Register Your Account
                </h2>
                <div className="card-body">
                    <form className="fieldset" onSubmit={handleRegister}>
                        <label className="label">Name</label>
                        <input name='name' type="text" className="input" placeholder="Name" required />

                        {nameError && <p className="text-xs text-error">{nameError}</p>}

                        <label className="label">Photo Url</label>
                        <input name='photo' type="text" className="input" placeholder="Photo URL" required />

                        <label className="label">Email</label>
                        <input name='email' type="email" className="input" placeholder="Email" required />


                        <label className="label">Password</label>
                        <input name='password' type="password" className="input" placeholder="Password" required />

                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        <p className='font-semibold text-center pt-5'>
                            Already Have An Account ? <Link className='text-secondary' to='/auth/login'>Log In</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;