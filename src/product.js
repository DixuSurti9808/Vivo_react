import pimg1 from './image/v6o.png';
import pimg2 from './image/purple.png';
import pimg3 from './image/t4.png';
import pimg4 from './image/a1.jpg';
import pimg5 from './image/4.png';
import pimg6 from './image/v40e_brown.png';
import pimg7 from './image/v30_peacockblue.png';
import pimg8 from './image/Y39_PURPLE.png';
import pimg9 from './image/T4 Ultra.png';
import { Route, Routes } from 'react-router-dom';

import './style1.css';
import V60 from './v60';
import Y400 from './y400';
import T4 from './t4';
import XFold from './xfold';
import V50e from './v50e';
import V40e from './v40e';

function Product()
{
    return(
        <>
        <div className="container-fluid ">
        <div className="row">
            <p className="text-center fw-bold fs-5 mt-3 name">Our Products</p>
            <div className="col-md-4">
                <div className="card px-2 mt-2 img-hover-zoom" >
                    <img className="card-img-top mt-2" src={pimg1} alt=" " />
                    <div className="card-body">
                        <h4 className="card-title">V60</h4>
                        <p className="card-text">₹36,999</p>
                        <a href="/v60" className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>
    
            <div className="col-md-4">
                <div className="card px-2 mt-2 img-hover-zoom" >
                    <img className="card-img-top mt-2" src={pimg2} alt=" "/>
                    <div className="card-body">
                        <h4 className="card-title">Y400 Pro 5G</h4>
                        <p className="card-text">₹24,999</p>
                        <a href='/y400' className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>
    
            <div className="col-md-4">
                <div className="card px-2 mt-2 img-hover-zoom" >
                    <img className="card-img-top mt-2" src={pimg3} alt=" "/>
                    <div className="card-body">
                        <h4 className="card-title">T4 5G</h4>
                        <p className="card-text">₹21,999</p>
                        <a href='/t4' className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>
    
        </div>
    </div>

    <div className="container-fluid ">
        <div className="row">
            <div className="col-md-4">
                <div className="card px-2 mt-5 img-hover-zoom" >
                    <img className="card-img-top mt-2" src={pimg4} alt=" " />
                    <div className="card-body">
                        <h4 className="card-title">X Fold 5</h4>
                        <p className="card-text">₹1,49,999</p>
                        <a href='/xfold' className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>
    
            <div className="col-md-4">
                <div className="card px-2 mt-5 img-hover-zoom" >
                    <img className="card-img-top mt-2" src={pimg5} alt=" " />
                    <div className="card-body">
                        <h4 className="card-title">V50e</h4>
                        <p className="card-text">₹26,999</p>
                        <a href='/v50e' className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>
    
            <div className="col-md-4">
                <div className="card px-2 mt-5 img-hover-zoom" >
                    <img className="card-img-top mt-2" src={pimg6} alt=" " />
                    <div className="card-body">
                        <h4 className="card-title">V40e</h4>
                        <p className="card-text">₹27,499</p>
                        <a href='/v40e' className="btn btn-primary">Buy</a>
                </div>
            </div>
        </div>
        </div>
    </div>

    <div classNameName="container-fluid ">
        <div className="row">
            <div className="col-md-4">
                <div className="card px-2 mt-5 img-hover-zoom" style={{width:"400px"}}>
                    <img className="card-img-top mt-2" src={pimg7} alt=" " />
                    <div className="card-body">
                        <h4 className="card-title">v30</h4>
                        <p className="card-text">₹38,999</p>
                        <a href='' className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>
    
            <div className="col-md-4">
                <div className="card px-2 mt-5 img-hover-zoom" style={{width:"400px"}}>
                    <img className="card-img-top mt-2" src={pimg8} alt=" " />
                    <div className="card-body">
                        <h4 className="card-title">Y39 5G</h4>
                        <p className="card-text">₹19,999</p>
                        <a href='' className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>
    
            <div className="col-md-4">
                <div className="card px-2 mt-5 img-hover-zoom" style={{width:"400px"}}>
                    <img className="card-img-top mt-2" src={pimg9} alt=" " />
                    <div className="card-body">
                        <h4 className="card-title">T4 Ultra</h4>
                        <p className="card-text">₹29,999</p>
                        <a href='' className="btn btn-primary">Buy</a>
                    </div>
                </div>
            </div>

    
        </div>
    </div>

    <Routes>
        <Route path='/v60' element={<V60/>}></Route>
        <Route path='/y400' element={<Y400/>}></Route>
        <Route path='/t4' element={<T4/>}></Route>
        <Route path='/xfold' element={<XFold/>}></Route>
        <Route path='/v50e' element={<V50e/>}></Route>
        <Route path='/v40e' element={<V40e/>}></Route>

    </Routes>
    

        </>
    )
}

export default Product;