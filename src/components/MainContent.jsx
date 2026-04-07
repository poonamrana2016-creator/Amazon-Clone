import React from 'react'
import { Link } from 'react-router-dom'

const MainContent = () => {
    return (
        <>
            {/* Banner section */}
            <section className='py-1'>
                <div className="container-fluid w-100">

                    <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
                        <div class="carousel-indicators">
                            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
                        </div>
                        <div class="carousel-inner">
                            <div class="carousel-item active">
                                <img src="https://images-eu.ssl-images-amazon.com/images/G/31/INSLGW/af_pc_2x._CB792409181_.jpg" height={500} class="d-block w-100" alt="image1" />
                            </div>
                            <div class="carousel-item ">
                                <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img21/MA2025/GW/BAU/Unrec/PC/934044815._CB551384116_.jpg" height={500} class="d-block w-100" alt="image2" />
                            </div>
                            <div class="carousel-item">
                                <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img22/Wireless/devjyoti/GW/Uber/Nov/uber_new_high._CB537689643_.jpg" height={500} class="d-block w-100" alt="image3" />
                            </div>
                            <div class="carousel-item">
                                <img src="https://images-eu.ssl-images-amazon.com/images/G/31/Events/img25/Nimesh/JAN26_H1_Static_PC_Deals_Revealed_2X._CB773285417_.jpg" height={500} class="d-block w-100" alt="image3" />
                            </div>
                            <div class="carousel-item">
                                <img src="" height={300} class="d-block w-100" alt="image3" />
                            </div>
                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev" >
                            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span class="visually-hidden">Previous</span>
                        </button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next" >
                            <span class="carousel-control-next-icon" aria-hidden="true"></span>
                            <span class="visually-hidden">Next</span>
                        </button>
                    </div>

                </div>
            </section >
            {/* Banner Section Closed */}

            {/* Display Section Starts */}
            <section className='py-1 ' style={{"margin-top": "-160px"}}>
                <div className="conatiner-fluid  py-1 px-3">
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="card h-100 gap-1">
                                <h3 className='mb-2 mt-2 px-3'>Revamp your home in style</h3>
                                <div className="row mt-2 px-3 mb-2">

                                    <div className="col-lg-6 col-md-4 col-ms-3 ">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/517P-Q+vRWL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/610vEOhYogL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/71Ab8TKh+mL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/71qMK77LqHL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>

                                </div>
                                <Link> <p className='mt-2 px-3'>Explore More</p></Link>

                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="card h-100 gap-1">
                                <h3 className='mb-2 mt-2 px-3'>Bulk order discounts + Up to 18%</h3>
                                <div className="row mt-2 px-3">

                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/G/31/AmazonBusiness/img25/mlp/1_Asin_440_460_2507.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/G/31/AmazonBusiness/img25/mlp/2_Asin_440_460_2507.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/G/31/AmazonBusiness/img25/mlp/5_Asin_440_460_3010.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2 ">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/G/31/AmazonBusiness/img25/mlp/7_Asin_440_460_2507.jpg' />
                                        </div>
                                    </div>
                                    <Link ><p className='mt-2'>Explore More</p></Link>

                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="card h-100 gap-1">
                                <h3 className='mb-3 mt-2 px-3'>Appliances for your home</h3>
                                <div className="row mt- px-3 mb-2">

                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/61VDS7VLHpL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/61UKkiQOAAL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/51ayyOq4zeL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 col-ms-3 mb-2">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://m.media-amazon.com/images/I/81eJzRI-zHL._AC_UL480_FMwebp_QL65_.jpg' />
                                        </div>
                                    </div>
                                    <Link> <p className='mt-2'>See More</p></Link>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Display Section closed */}


            {/* display first */}
            <section className='py-1'>
                <div className="container-fluid py-1 px-3">
                    <div className="row">
                        <div className="col-lg-12 col-md-6 col-sm-4">
                            <div className="card h-100 ">
                                <h3 className='py-2 ms-3'>Best Sellers in Home & Kitchen</h3>

                                <div className="row px-2">

                                    <div className="col-lg-2 col-md-4 col-ms-6 py-2">
                                        <div className="card">
                                            <img src='https://images-eu.ssl-images-amazon.com/images/I/71ipnrfS-1L._AC_UL232_SR232,232_.jpg' alt='image-6' />
                                            <p className='py-2 px-2 text-center'>Honeywell Air Purifier for Home & Office, 3-in-1, Pre, H13 HEPA</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/6181iXAgMjL._AC_UF480,480_SR480,480_.jpg' alt='image-6' />
                                            <p className='py-2 text-center px-2'>ECOVACS Deebot N30 PRO Omni 2 In 1 Robotic Vacuum Cleaner</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2">
                                        <div className="card">
                                            <img src='https://images-eu.ssl-images-amazon.com/images/I/61wzo-7firL._AC_UL165_SR165,165_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>Usha 2 Rod Quartz Heater | 800Watt with Low Power Consumption</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2 ">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/71QfC+NELFL._SX679_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>Orient Electric Areva Portable Room Heater | 2000W | Two Heating Modes</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2 ">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/616y17lGBfL._AC_UF480,480_SR480,480_.jpg' alt='image-6' />
                                            <p className='py-2 px-2 text-center'>MILAGROW Imap15 AI Plus, Lidar, Convertible Robotic Vacuum Cleaner</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2 ">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/41IanGIK3sL._SY300_SX300_QL70_FMwebp_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>ECOVACS DEEBOT N30 Plus White 2 in 1 Robot Vacuum & Mop, 2025 New Launch</p>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* display first ends */}

            {/* display second */}
            <section className='py-1'>
                <div className="container-fluid py-1 px-3">
                    <div className="row">
                        <div className="col-lg-12 col-md-6 col-sm-4">
                            <div className="card h-100 ">
                                <h3 className='py-2 ms-3'>Up to 70% off | Winter essentials curated from emreging brands</h3>

                                <div className="row px-2">

                                    <div className="col-lg-2 py-2">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/81uduov5yCL._AC_UF480,600_SR480,600_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>Lymio Hoodie|| Sweatshirt for Unisex || Unisex Hoodie and Sweatshirt (H-48-49) </p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/61OtZKfnhQL._AC_UF480,600_SR480,600_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>Lymio Hoodie|| Sweatshirt for Unisex || Unisex Hoodie and Sweatshirt (H-29)  </p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/61jeHnpfWNL._AC_UF480,600_SR480,600_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>Lymio Hoodie|| Sweatshirt for Unisex || Unisex Hoodie and Sweatshirt (H-33-35)</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2 ">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/71om+UOvjJL._AC_UF480,600_SR480,600_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>BE SAVAGE Ninja Balaclava Zipper Hoodie Zipper Jacket for men </p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2 ">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/41XXiwXboSL._AC_UF480,600_SR480,600_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>Imsa Moda Men’s Collar Chain Cotton Fleece Sweatshirt</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 py-2 ">
                                        <div className="card">
                                            <img src='https://m.media-amazon.com/images/I/51o8E3MmYYL._AC_UF480,600_SR480,600_.jpg' alt='image-6' />
                                            <p className='px-2 py-2 text-center'>Tagas Men's Streetwear Graphic Hoodie|Sweatshirt for Men Stylish</p>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* display second ends */}

            {/* third display */}

            <section className='py-1'>
                <div className="conatiner-fluid py-1 px-3">
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="card h-100 gap-1">
                                <h3 className='mb-2 mt-2 px-3'>Revamp your home in style</h3>
                                <div className="row mt-2 px-3 mb-2">

                                    <div className="col-lg-6 col-md-6 mb-3">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wipes_low_res_V1._SY116_CB549138744_.jpg' />
                                        <p>Cleaning supplies</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 mb-3">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Shower_heads_low_res_V1._SY116_CB549138744_.jpg' />
                                        <p>Bathroom accessories</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Tools_low_res_V1._SY116_CB549138744_.jpg' />
                                       <p>Hom tools</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 ">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wallpapers_low_res_V1._SY116_CB549138744_.jpg' />
                                            <p >Wallpapers</p>
                                        </div>
                                    </div>

                                </div>
                                <Link> <p className='mt-1 px-2 ms-2'>Explore More</p></Link>

                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="card h-100 gap-1">
                                <h3 className='mb-2 mt-2 px-3'>Bulk order discounts + Up to 18%</h3>
                                <div className="row mt-2 px-3">

                                    <div className="col-lg-6 col-md-6 mb-3">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_2_1x._SY116_CB788857785_.jpg' />
                                        <p>Baby diapers & wipes</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 mb-3">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_1_1x._SY116_CB788857785_.jpg' />
                                        <p>Ride ons</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_3_1x._SY116_CB788857785_.jpg' />
                                        <p>RC cars</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 ">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_4_1x._SY116_CB788857785_.jpg' />
                                        <p>Baby safety essentials</p>
                                        </div>
                                    </div>
                                    <Link ><p className='mt-2'>Explore More</p></Link>

                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="card h-100 gap-1">
                                <h3 className='mb-3 mt-2 px-3'>Starting ₹149 | Headphones</h3>
                                <div className="row px-3 mb-2">

                                    <div className="col-lg-6 col-md-6 mb-3">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_boAt_0.5x._SY116_CB553870684_.jpg' />
                                        <p>Starting Rs.249 | boAt</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 mb-3">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Boult_0.5x._SY116_CB553870684_.jpg' />
                                        <p>Starting Rs.349 | boult</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Noise_0.5x._SY116_CB553870684_.jpg' />
                                       <p>Startin Rs. 649 | Noise</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-4 ">
                                        <div className="card text-center">
                                            <img height={200} width={'auto'} src='https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/MSO/PD3/PC_QuadCard_Zeb_0.5x_1._SY116_CB570220221_.jpg' />
                                        <p>Starting Rs.149 | Zebronic</p>
                                        </div>
                                    </div>
                                    <Link> <p className='mt-2'>See More</p></Link>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* third display ends */}
        </>
    )
}

export default MainContent