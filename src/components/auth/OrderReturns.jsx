import React from 'react'
import { Link } from 'react-router-dom'
import Styles from '../modules-CSS/OrderReturn.module.css';

const OrderReturns = () => {
    return (
        <>

            <div className="container-fluid min-vh-100">
                <div className="row justify-content-center">
                    <div className={`col-lg-8 text-center py-3 ${Styles.container_area}`}>
                        <nav style={{ "--bs-breadcrumb-divider": "'>';" }} aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item text-primary">
                                    <Link to={'/order-and-returns'}>Your Account</Link></li>
                                <li className="breadcrumb-item active text-danger" aria-current="page">Your Orders  </li>
                            </ol>
                        </nav>
                    </div>

                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-8 mb-4">

                        <form className="d-flex" role="search">
                            <p className='ms-5'>Your Orders </p>
                            <input className={`form-control ${Styles.order_search_box} me-2`} type="search" placeholder="Search" aria-label="Search" />
                            <button className={`btn ${Styles.order_btn} btn-outline-success  `} type="submit">Search Orders</button>
                        </form>

                    </div>



                </div>

            </div>

        </>
    )
}

export default OrderReturns