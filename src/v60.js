import poster from './image/v6o poster.jpg';
import img1 from './image/v6o.png';
import img2 from './image/v60_blue.png';
import img3 from './image/v60_golden.png';


function V60()
{
    return(
        <>
        <div>
        <img src={poster} alt=" " width="100%" />
        </div>

        <div className="container pt-5">
        <div className="row">
            <div className="col-md-5">

                <div id="img" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src={img1} style={{width: "100%;"}} height="500px" alt='' />
                        </div>

                        <div className="carousel-item">
                            <img src={img2} style={{width: "100%;"}} height="500px" alt='' />
                        </div>

                        <div className="carousel-item">
                            <img src={img3} style={{width: "100%;"}} height="500px"alt='' />
                        </div>

                    </div>
                </div>
            </div>

            <div className="col-md-2">
                <img src={img1} height="170" data-bs-target="#img" data-bs-slide-to="0" className=" pt-1" alt='' />
                <img src={img2} height="170" data-bs-target="#img" data-bs-slide-to="1" className="pt-2" alt='' />
                <img src={img3} height="170" data-bs-target="#img" data-bs-slide-to="2" className="pt-2" alt='' />
            </div>

            <div className="col-md-5 card border-0 shadow-lg">
                <div className="card-header">
                    <h5>Vivo V6o(12GB RAM, 256GB Storage)</h5>
                </div>
                <div className="card-body">
                    <h3>Description</h3>
                    <div>
                        <h4>Color</h4>
                        <h5>Mist Gray</h5>
                        <h5>Moonlit Blue</h5>
                        <h5>Auspicious Gold</h5>
                    </div>

                    <h5 className="pt-5">Product Highlights</h5>
                    <div className="row">
                        <div className="col-md-6 product-highlight fw-bold">
                            50 MP ZEISS Super <br/>
                            <div className="text-dark">
                                India's Slimmest Smartphone in the  6500 mAh Battery  Category. 
                            </div>
                        </div>
                        <div className="col-md-6 product-highlight fw-bold">
                            Qualcomm Snapdragon® 7 Gen 4.
                            <div className="text-dark">
                               AI Photography Suite. <br/>
                                10x Telephoto Stage Portrait.
                            </div>
                        </div>
                    </div>
                    <hr/>
                    <div className="row">
                        <div className="col-md-6 product-highlight">
                           6500 mAh (TYP)
                            <div className="text-dark">
                               AI Hyper Zoom
                            </div>
                        </div>
                        <div className="col-md-6 product-highlight">
                            India's Exclusive Wedding vLog4
                            <div className="text-dark">
                                AI Aura Light Portrait 2.0
                            </div>
                        </div>
                    </div>
                    <div className="card-footer border-0 bg-white text-center">
                        <button className="btn btn-warning mx-3">Add to Cart</button>
                        <button className="btn btn-success">Buy Now</button>
                    </div>
                </div>
            </div>
</div>
        </div>
        </>
    )
}
export default V60;