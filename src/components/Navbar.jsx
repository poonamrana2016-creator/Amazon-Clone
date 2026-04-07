//  navbar of Amazon Sample
import Styles from '../components/modules-CSS/navbar.module.css';
import { Link } from "react-router-dom"


const Navbar = () => {
    return (
        <>

            <nav className="navbar navbar-expand-lg sticky-top bg-body-tertiary">
                <div className="container-fluid">
                    <Link to="/" className="navbar-brand mt-1 ms-5" >
                        {/* <img src="https://logos-world.net/wp-content/uploads/2020/06/Amazon-Logo.png" height={50} /> */}
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsTQ0fuz7S5Blm0NgxrgN1HaY0M6rVOjJzZw&s" height={50} />
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mt-2 me-auto mb-2 mb-lg-0">
                            <li className="nav-item ms-3">
                                <button type="button" class="btn btn-link" data-bs-toggle="modal" data-bs-target="#exampleModal">
                                    Delivering to Aligarh <br />
                                    <img className="flex-left" src="https://www.iconpacks.net/icons/2/free-location-icon-2952-thumb.png" height={18} />
                                    <b>Update location</b>
                                </button>
                            </li>
                            <li className="nav-item mt-2 ">
                                {/* <a className="nav-link active" aria-current="page" href="#">Home</a> */}
                                <form className="ms-4 d-flex" style={{ width: '700px' }}>
                                    <input className="form-control me-2 " type="search" placeholder="Search Amazon.in" aria-label="Search" />
                                    <button className="btn btn-outline-success" type="submit">Search</button>
                                </form>
                            </li>
                        </ul>
                        <div className="d-flex me-3 " role="search">
                            <select className="form-select" aria-label="Default select example">
                                <option value='1'>English</option>
                                <option value="2">Hindi</option>
                                <option value="3">Punjabi</option>

                            </select>
                        </div>
                        <div className="d-flex me-3">
                            <Link to={'/sign-in'}>
                                <button type="button" className="btn btn-light">Sign In</button>
                            </Link>
                            {/* <button className="btn btn-outline-primary px-3">Sign in</button> */}
                        </div>
                        <div className="d-flex me-5">
                            <Link to={'/order-and-returns'} className="nav-link active" >
                                <button type="button" className="btn btn-light">
                                    <p>Orders & <br /> Returns</p>
                                </button>
                            </Link>
                        </div>

                        <Link to={'/carts-item'}>

                            <button type="button" class={`btn ${Styles.cart_btn} position-relative`}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className={`bi ${Styles.cart_icon}  bi-cart4`} viewBox="0 0 16 16">
                                    <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l.5 2H5V5zM6 5v2h2V5zm3 0v2h2V5zm3 0v2h1.36l.5-2zm1.11 3H12v2h.61zM11 8H9v2h2zM8 8H6v2h2zM5 8H3.89l.5 2H5zm0 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0" />
                                </svg>
                                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    0
                                    <span class="visually-hidden">unread messages</span>
                                </span>
                            </button>

                        </Link>


                    </div>
                </div>
            </nav>

            {/* modal for location map */}
            <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div className='row justify-content-center'>
                                <div className="col-lg-10">
                                    <div className="card location_box p-1">
                                        <p className='text-center p-2'> We choose a general location to help you shop. For more accurate selection and delivery times, update your location.</p>
                                    </div>
                                    <span > Select a delivery location to see product availability and delivery options </span>

                                    <Link className='add_addrs'><p className='py-4 '>Add an address or pick-up point </p></Link>
                                    <hr /> <span>or enter an Indian pincode</span>
                                    <div className="row ">
                                        <div className="col-lg-6">
                                            <input type='text' className='form-control' placeholder='enter city pincode' />
                                        </div>
                                        <div className="col-lg-6">
                                            <button className='btn apply_B  tn btn-sm btn-primary w-100' type='submit'>Apply</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                        
                    </div>
                </div>
            </div>
            {/* Menu Section Ends */}
        </>
    )
}

export default Navbar