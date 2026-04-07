import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';


const Registration = () => {

    const getApiConfig = () => ({
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const [userName, setUserName] = useState("");
    const [userNameErr, setUserNameErr] = useState("");

    const [mob, setMobNum] = useState("");
    const [mobErr, setMobErr] = useState("");

    const [email, setEmail] = useState("");
    const [emailErr, setEmailErr] = useState("");

    const [addr, setAddr] = useState("");
    const [addrErr, setAddrErr] = useState("");

    const [pin, setPin] = useState("");
    const [pinErr, setPinErr] = useState("");

    const [pass, setPass] = useState("");
    const [passErr, setPassErr] = useState("");

    const [isValid, setIsValid] = useState(false);


    const handleUserName = (e) => {
        setUserName(e.target.value);
    }


    const handleMobile = (e) => {
        setMobNum(e.target.value);
    }

    const handleEmail = (e) => {
        setEmail(e.target.value);
    }
    const handleAddr = (e) => {
        setAddr(e.target.value);
    }
    const handlePin = (e) => {
        setPin(e.target.value);
    }

    const handlePass = (e) => {
        setPass(e.target.value);
    }

    const handleRegister = async (e) => {
        e.preventDefault();
        if (userName === "") {
            setUserNameErr("User name can not be empty!");
            setIsValid(false);
        } else {
            setIsValid(true);
        }

        if (mob === "") {
            setMobErr("Mobile number is required!");
            setIsValid(false);
        } else {
            setIsValid(true);
        }

        if (email === "") {
            setEmailErr("Emai Required!");
            setIsValid(false);
        }
        else if (!email.includes('@')) {
            setEmailErr('Enter a valid Email!');
            setIsValid(false);
        }
        else {
            setIsValid(true);
        }
        if (addr === "") {
            setAddrErr("Please enter your address!");
            setIsValid(false);
        } else {
            setIsValid(true);
        }
        if (pin === "") {
            setPinErr("Please enter a city pin code!");
            setIsValid(false);
        } else {
            setIsValid(true);
        }
        if (pass === "") {
            setPassErr("Please enter a password!");
            setIsValid(false);
        }
        else if (pass.length < 6) {
            setPassErr('Please create a strong password!');
            setIsValid(false);
        }
        else {
            setIsValid(true);
        }

        if (isValid) {
            const value = {
                name: userName,
                number: mob,
                email: email,
                pin: pin,
                address: addr,
                password: pass,
            }

            const url = "http://localhost:9000/auth/sign-up";

            const response = await axios.post(url, value, getApiConfig());
            console.log(response);

            if (response.status === 201) {
                alert("Registered Successfully!");

                setUserName('');
                setMobNum('');
                setEmail('');
                setAddr('');
                setPin('');
                setPass('');
            }
           

        }
        else {
            alert('empty field cannot be submitted');
        }

    }


    return (
        <>
            <div className="container-fluid">
                <div className="row justify-content-center py-4">
                    <div className="col-4">
                        <div className="card p-3">
                            <form autoComplete='off' onSubmit={handleRegister}>
                                <h3 className='text-center text-warning'>Create Account  </h3>

                                <div className='mb-2'>
                                    <label for='num' className='form-label '>Mobile Number:</label>
                                    <div className="input-group flex-nowrap">
                                        <span className="input-group-text" id="addon-wrapping">+91</span>
                                        <input type="tel" value={mob} onChange={handleMobile} className="form-control" placeholder="Enter Mobile Number" aria-label="Username" aria-describedby="addon-wrapping" />
                                        <span className='text-danger'>{mobErr && mobErr}</span>
                                    </div>
                                    {/* <div className="row">
                                        <div className="col-lg-3">
                                            <select id="inputState" class="form-select">
                                                <option selected>+91 </option>
                                                <option>+88</option>
                                                <option>+89</option>
                                                <option>+87</option>
                                                <option>+85</option>
                                            </select>
                                        </div>

                                        <div className="col-lg-9">
                                            <input id="num" type='tel' value={mob} onChange={handleMobile} className='form-control' aria-describedby='numberHelp' placeholder='Enter your mobile number.' />
                                            <span className='text-danger'>{mobErr && mobErr}</span>
                                        </div>
                                    </div> */}

                                </div>

                                <div className='mb-3'>
                                    <label for='userName' className='form-label'>Your Name:</label>
                                    <input id="userName" type='text' value={userName} onChange={handleUserName} className='form-control' aria-describedby='nameHelp' placeholder='Enter your name.' />
                                    <span className='text-danger'>{userNameErr && userNameErr}</span>
                                </div>


                                <div className='mb-2'>
                                    <label for='inputEmail' className='form-label '>Email:</label>
                                    <input id="inputEmail" value={email} onChange={handleEmail} type='email' className='form-control' aria-describedby='emailHelp' placeholder='Enter your email' />
                                    <span className='text-danger'>{emailErr && emailErr}</span>
                                </div>

                                <div className='mb-2'>
                                    <label for='addr' className='form-label '>Address:</label>
                                    <textarea id="addr" type='text' value={addr} onChange={handleAddr} rows={1} className='form-control' aria-describedby='addrHelp' placeholder='Enter your address' />
                                    <span className='text-danger'>{addrErr && addrErr}</span>
                                </div>

                                <div className='mb-2'>
                                    <label for='pin' className='form-label '>City PIN Code:</label>
                                    <input id="pin" type='tel' value={pin} onChange={handlePin} className='form-control' aria-describedby='pinHelp' placeholder='Your city pin code' />
                                    <span className='text-danger'>{pinErr && pinErr}</span>
                                </div>

                                <div className='mb-2'>
                                    <label for='inputPass' className='form-label '> Password:</label>
                                    <input id='inputPass' value={pass} onChange={handlePass} type='password' className='form-control' placeholder='Create password' />
                                    <span className='text-danger'>{passErr && passErr}</span>
                                </div>

                                <button type="submit" className='btn btn-warning w-100 mt-2'>Create</button>
                                <p className='mt-2'>Already have an Account? <Link to={"/sign-in"}>Sign In</Link></p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Registration