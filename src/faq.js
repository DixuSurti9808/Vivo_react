import poster from './image/faqposter.png';
import './faq.css'
function FAQ()
{
    return(
        <>
        <div className="container-fluid">
            <img src={poster} width="100%" alt=" " />
        </div>

        <div className='container mt-3'>
            <h1 className='text-center fw-bolder'>Top Questions</h1>

            <div className='row'>
                <div className='fw-bold fs-4'>1. How do I check my vivo phone model?
                    <div className='faq'>Ans: Go to Settings → About Phone to see the model name and device details.</div>
                </div>
            </div>

             <div className='row mt-2'>
                <div className='fw-bold fs-4'>2. How can I update my vivo phone software?
                    <div className='faq'>Ans: Open Settings → System Update and check for available updates.</div>
                </div>
            </div>

            <div className='row mt-2'>
                <div className='fw-bold fs-4'>3. How do I take a screenshot on vivo phones?
                    <div className='faq'>Ans: Usually by pressing Power + Volume Down together.<br/>
                        You can also use three-finger swipe gestures on many models.
                    </div>
                </div>
            </div>

            <div className='row mt-2'>
                <div className='fw-bold fs-4'>4. How do I reset a vivo phone?
                    <div className='faq'>Ans: Go to Settings → System Management → Backup & Reset → Erase all data.<br/>
                    Make sure to back up important data firs</div>
                </div>
            </div>

            <div className='row mt-2'>
                <div className='fw-bold fs-4'>5. How can I improve battery life?
                    <div className='faq'>Ans: 1. Lower screen brightness <br/>
                                        2.Turn off unused apps in background <br/>
                                        3. Enable Battery Saver <br/>
                                        4. Keep software updated</div>
                </div>
            </div>

            <div className='row mt-2'>
                <div className='fw-bold fs-4'>6. My vivo phone is hanging or slow. What should I do?
                    <div className='faq'>Ans: 1.Restart the device <br/>
                                        2.Clear unused apps/storage <br/>
                                        3. Update software <br/>
                                        4. Reset phone if problem continues
                    </div>
                </div>
            </div>

            <div className='row mt-2'>
                <div className='fw-bold fs-4'>7. How do I transfer data to a new vivo phone?
                    <div className='faq'>Ans: Use the EasyShare app available on vivo devices for transferring contacts, photos, apps, and files.</div>
                </div>
            </div>

        </div>
        </>
    )
}

export default FAQ;