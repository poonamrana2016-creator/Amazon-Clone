import React, { useState } from 'react'
import { data, Link, Route, useNavigate } from 'react-router-dom';
import Registration from './Registration';
import axios from 'axios';


const SignIn = () => {

    const getApiConfig = () => ( {
        headers: {
            'Content-Type': 'application/json'
        } 
    });

    const [email, setEmail] = useState("");
    const [emailErr, setEmailErr] = useState("");

    const [pass, setPass] = useState("");
    const [passErr, setPassErr] = useState("");

    const navigate = useNavigate();

    const handleEmail = (e) => {
        setEmail(e.target.value);
    }

    const handlePass = (e) => {
        setPass(e.target.value);
    }

    const handleSignIn = async (e) => {
        e.preventDefault();
        if (pass === "") {
            setPassErr("Incorrect Password!");
        }
        if (email === "" ) {
            setEmailErr("Invalid email!");
        }

        const url = 'http://localhost:9000/auth/sign-in';

        const value = {
            email: email,
            password: pass
        }; 

        const response = await axios.post( url, value, getApiConfig() );
        console.log(response);
        

        if ( response.status === 200 ) {
            navigate('/');
        }
        else {
            // add redux
           alert ('canot find user');
            
        }

    }

    return (
        <>
            <div className="container-fluid justify-content-center align-items-center vh-100 " >
                <div className="row justify-content-center w-100  py-4">
                    <div className="col-md-4 ">
                        <div className="card p-3">
                            <form autoComplete='off' onSubmit={handleSignIn}>
                                <h3 className='text-center text-primary'> Sign In </h3>
                                
                                <div className='mb-3'>
                                    <label for='inputEmail' className='form-label'>User Name</label>
                                    <input id="inputEmail" value={email} onChange={handleEmail} type='email' className='form-control' aria-describedby='emailHelp' placeholder='Enter email / mobile no.' />
                                    <span className='text-danger'>{emailErr && emailErr}</span>
                                </div>

                                <div className='mb-2'>
                                    <label for='inputPass' className='form-label'> Password</label>
                                    <input id='inputPass' value={pass} onChange={handlePass} type='password' className='form-control' placeholder='Enter Your Password' />
                                    <sapn className='text-danger'>{passErr && passErr}</sapn>
                                </div>

                                
                                <button id='continueBtn' type="submit" className='btn btn-warning w-100 mt-3 mb-2'>Sign In</button>
                                
                                <p className='mt-2'>Do not have an account? <Link to={'/new-registration'}>Create Now</Link></p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SignIn;