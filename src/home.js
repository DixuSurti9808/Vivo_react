// import img1 from '././image/logo1.png';
import img2 from '././image/v0.jpg';
import img3 from '././image/v1.jfif';
import img4 from '././image/v3.jpg';
import img5 from '././image/v5.jpg';

import Pim1 from '././image/p1.jpg';
import Pim2 from '././image/post1.jpg';
import Pim3 from '././image/ph1.gif';
import Pim4 from '././image/post3.jpg';

import im1 from '././image/x200.jpg';
import im2 from '././image/img_home.jpg';
import im3 from '././image/buds.jpg';
import im4 from '././image/Vivo T4.jpg';
import im5 from '././image/Home_T4 Ultra.jpg';


function Home()
{
    return(
        <>
         <div className="carousel slide" data-bs-ride="carousel" id="demo">
        <div className="carousel-indicators">
            <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="btn btn-primary active"></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="1" className="btn btn-primary"></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="2" className="btn btn-primary"></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="3" className="btn btn-primary"></button>
        </div>
    
        <div className="carousel-inner">
            <div className="carousel-item active">
                <img src={img2} width="100%" height="700px" alt=''/>
                <div className="carousel-caption">
                {/* <h3 class="text-success">Dixita Surti...</h3> */}
                </div>
            </div>
        
            <div className="carousel-item ">
                <img src={img3} width="100%" height="700px" alt=''/>
                <div className="carousel-caption">
                   {/* <img src="Image/S1.jfif" height="500px" width="300px"/> */}
                </div>
            </div>
        
            <div className="carousel-item ">
                <img src={img4} width="100%" height="700px" alt=''/>
            </div>

            <div className="carousel-item ">
                <img src={img5} width="100%" height="700px" alt=''/>
            </div>
        
        </div>

        <button className="carousel-control-prev" data-bs-target="#demo" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
        </button>
        
        <button className="carousel-control-next" data-bs-target="#demo" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
        </button>
    </div>


    <h2 className='mt-3'>More new products</h2>
    <div className='container'>
    <img src={Pim1} width="90%" className='rounded-5 zoom-image' alt='' />
    </div>

    <div className='container mt-3'>
    <img src={Pim2} width="90%" height="" className='rounded-5 zoom-image' alt='' />
    </div>

    <div className='container mt-3'>
    <img src={Pim3} width="90%" height="500px" className='rounded-5 zoom-image' alt='' />
    </div>

    <div className='container mt-3'>
    <img src={Pim4} width="90%" height="500px" className='rounded-5 zoom-image' alt='' />
    </div>

    <div className='container'>
        <div className='row py-4'>
            <div className='col-md-4'>
                <img src={im1} width='100%' className='rounded-5 zoom-image' alt='' />
            </div>

            <div className='col-md-4'>
                <img src={im2} width='100%' className='zoom-image' alt='' />
            </div>

            <div className='col-md-4'>
                <img src={im3} width='100%' className='rounded-5 zoom-image' alt='' />
            </div>

            <div className='col-md-4'>
                <img src={im4} width='100%' className='rounded-5 zoom-image' alt='' />
            </div>

             <div className='col-md-4'>
                <img src="" width='100%' className='zoom-image' alt='' />
            </div> 

             <div className='col-md-4'>
                <img src={im5} width='100%' className='rounded-5 zoom-image' alt='' />
            </div>
            
        </div>
    </div>

    <div className='container'>
        {/* <video src={video}></video> */}
    </div>


   

   </>     
    
    )
}

export default Home;