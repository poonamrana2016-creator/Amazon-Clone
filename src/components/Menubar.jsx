import React from 'react'
import { Link } from 'react-router-dom'

const Menubar = ({ data }) => {
    return (
        <>


            <nav class="navbar menu bg-body-primary">
                <div class="container-fluid">
                    <div className="row px-5">

                        <ul class="nav  nav-underline">
                            {data.map((item, index) => (
                                <li key={index}>
                                    <Link to={item.url} className='menu-link menu-data active link-display' >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>
                </div>
            </nav>

            {/* Menu Section Start */}


        </>
    )
}

export default Menubar