import poster from './image/y400poster.avif';
import img1 from './image/y400_white.png';
import img2 from './image/y400_purple.png';
import img3 from './image/y400_golden.png';

function Y400()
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
                            <img src={img2} style={{width: "100%;"}} height="500px" alt=' ' />
                        </div>

                        <div className="carousel-item">
                            <img src={img3} style={{width: "100%;"}} height="500px" alt=' ' />
                        </div>

                    </div>
                </div>
            </div>

            <div className="col-md-2">
                <img src={img1} height="170" data-bs-target="#img" data-bs-slide-to="0" className=" pt-1" alt=' ' />
                <img src={img2} height="170" data-bs-target="#img" data-bs-slide-to="1" className="pt-2" alt=' ' />
                <img src={img3} height="170" data-bs-target="#img" data-bs-slide-to="2" className="pt-2" alt=' ' />
            </div>

            <div className="col-md-5 card border-0 shadow-lg">
                <div className="card-header">
                    <h5>vivo Y400 Pro 5G(8GB RAM, 256GB Storage)</h5>
                </div>
                <div className="card-body">
                    <h3>Description</h3>
                    <div>
                        <h4>Color</h4>
                        <h5>Freestyle White</h5>
                        <h5>Nebula Purple</h5>
                        <h5>Fest Gold</h5>
                    </div>

                    <h5 className="pt-5">Product Highlights</h5>
                    <div className="row">
                        <div className="col-md-6 product-highlight fw-bold">
                            Front 32 MP, Rear 50 MP + 2 MP. <br/>
                            <div className="text-dark">
                                Segment's slimmest 3D Curved Display Smartphone. 
                            </div>
                        </div>
                        <div className="col-md-6 product-highlight fw-bold">
                            90W Flash Charge.
                            <div className="text-dark">
                                24-Dimension Security Protection.
                            </div>
                        </div>
                    </div>
                    <hr/>
                    <div className="row">
                        <div className="col-md-6 product-highlight">
                            5500 mAh BlueVolt Battery.
                            <div className="text-dark">
                                Premium Design,Slim, Light, and Elegant.
                            </div>
                        </div>
                        <div className="col-md-6 product-highlight">
                            Segment's slimmest 3D Curved Display Smartphone.
                            <div className="text-dark">
                                4K Video - Front and Rear Camera.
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
export default Y400;