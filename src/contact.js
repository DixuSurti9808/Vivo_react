function Contact()
{
    return(
        <>
        <div class="container mt-2">
  <div class="row justify-content-center">
    <div class="col-md-6">
      <div class="card shadow p-4">
        <h3 class="text-center mb-4">Contact Us</h3>

        <form>
          <div class="mb-3">
            <label class="form-label">Name</label>
            <input type="text" class="form-control" placeholder="Enter your name" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" placeholder="Enter your email" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Message</label>
            <textarea class="form-control" rows="4" placeholder="Your message..." required></textarea>
          </div>

          <button type="submit" class="btn btn-primary w-100">
            Send Message
          </button>
        </form>

      </div>
    </div>
  </div>
</div>

        <div class="mt-4">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14884.79860277812!2d72.80659755541991!3d21.144451500000017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be051e655f893e1%3A0x86ed7caaae90ce32!2sVinit%20Mobile%20Private%20Limited!5e0!3m2!1sen!2sin!4v1771158664607!5m2!1sen!2sin" 
         width="100%" 
         height="800" 
         style={{border:"0"}}
         allowfullscreen="" 
         loading="lazy" 
         referrerpolicy="no-referrer-when-downgrade">
        </iframe>
		
    </div>

    </>

    )
}

export default Contact;