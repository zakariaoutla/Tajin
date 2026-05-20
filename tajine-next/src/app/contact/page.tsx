import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Contact() {
  return (
    <>
      <div className="contact-us">
        <Navbar />
        <hr />
        <div className="d-flex justify-content-center align-items-center text-light" style={{ marginTop: '100px', letterSpacing: '3px' }}>
          <h1 style={{ fontSize: '90px' }}>Contact Us</h1>
        </div>
      </div>
      <div className="zalija"></div>
      <div className="contant-contact">
        <div className="container overflow-hidden text-light" style={{ letterSpacing: '3px' }}>
          <div className="row gx-5 py-5">
            <div className="col-md-6">
              <div className="p-3">
                <h1>Have a questions? Contact us now</h1>
                <p className="py-5">Our service allows you to hide your geolocation, bypass blocking and protect your data. Join
                  over 150 thousand people who trust up to keep their life safe.</p>
                <ul className="navbar-nav">
                  <li className="nav-item my-3"><i className="fa-solid fa-phone fa-2xl mx-4" style={{ color: '#ef5423' }}></i>+212 674-735402</li>
                  <li className="nav-item my-3"><i className="fa-solid fa-location-dot fa-2xl mx-4" style={{ color: '#ef5423' }}></i>Rue el Louz, Azilal</li>
                  <li className="nav-item my-3"><i className="fa-regular fa-paper-plane fa-2xl mx-4" style={{ color: '#ef5423' }}></i>contact@tajine.ma</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3">
                <form>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input type="text" className="form-control" id="subject" placeholder="Enter subject" required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea className="form-control" id="message" rows={5} placeholder="Enter your message" required></textarea>
                  </div>
                  <div className="btn12 text-center">
                    <Link type="submit" href="#">Submit</Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d230.87528488899392!2d-6.571436810707351!3d31.965112241894168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda49b6524dc8611%3A0xe66c7bbaaf176d34!2sTraiteur%20mehdi.event!5e1!3m2!1sen!2sma!4v1741556182632!5m2!1sen!2sma"
            width="100%" height="450" style={{ border: 0 }} allowFullScreen={false} loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
      <div className="zalija"></div>
      <Footer />
    </>
  );
}
