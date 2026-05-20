import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <>
      <div className="footer">
        <div className="container-fluid px-4">
          <div className="row gx-5">
            <div className="col-md-3 mx-5">
              <div className="p-3">
                <Image className="mt-3" src="/image/Tajin.ma.png" alt="Tajin.ma" width={180} height={80} style={{ objectFit: 'contain' }} />
                <p className="mt-3" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>
                  Our resturant offering a traditional Moroccan <br />dishes with a special menu for <span>Ramadan🌙</span>
                </p>
                <div>
                  <Link href="#"><i className="fa-brands fa-square-instagram fa-2xl mx-3" style={{ color: '#f7f7f7' }}></i></Link>
                  <Link href="#"><i className="fa-brands fa-facebook fa-2xl mx-3" style={{ color: '#ffffff' }}></i></Link>
                  <Link href="#"><i className="fa-brands fa-x-twitter fa-2xl mx-3" style={{ color: '#ffffff' }}></i></Link>
                  <i className="fa-brands fa-airbnb fa-2xl mx-3" style={{ color: '#ffffff' }}></i>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 mt-3 text-light" style={{ letterSpacing: '2px' }}>Quick links</div>
              <ul className="nav flex-column">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" href="/" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/about" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>About Us</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/contact" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>Contact Us</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/blog" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>Blog</Link>
                </li>
              </ul>
            </div>
            <div className="col-md-3">
              <div className="p-3 mt-3 text-light" style={{ letterSpacing: '2px' }}>Opening hours</div>
              <ul className="nav flex-column">
                <li className="nav-item">
                  <span className="nav-link active" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>Monday - Friday: 9:00 AM - 10:00 PM</span>
                </li>
                <li className="nav-item">
                  <span className="nav-link" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>Saturday: 10:00 AM - 11:00 PM</span>
                </li>
                <li className="nav-item">
                  <span className="nav-link" style={{ letterSpacing: '2px', color: 'rgb(192, 180, 180)' }}>Sunday: 10:00 AM - 9:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="copy">
        <p className="d-flex justify-content-center text-light" style={{ letterSpacing: '4px' }}>©Tajin.ma</p>
      </div>
    </>
  );
}
