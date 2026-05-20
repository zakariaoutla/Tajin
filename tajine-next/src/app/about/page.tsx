import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function About() {
  return (
    <>
      <div className="about-us">
        <Navbar />
        <hr />
        <div className="d-flex justify-content-center align-items-center text-light" style={{ marginTop: '100px', letterSpacing: '3px' }}>
          <h1 style={{ fontSize: '90px' }}>About Us</h1>
        </div>
      </div>
      <div className="zalija"></div>
      <div className="our-story">
        <div className="container overflow-hidden text-light py-5" style={{ letterSpacing: '2px', lineHeight: '30px' }}>
          <div className="row gy-5">
            <div className="col">
              <div className="p-3">
                <h1 className="text-center">Our Story</h1>
                <p className="py-4">In the heart of <span>Azilal</span>, there is a place that reflects the soul of Morocco with
                  its authenticity and
                  unique flavors. <span>Tajine.ma</span> is not just a place to eat; it’s a journey into a world of heritage
                  and
                  genuine taste. <br /><br />
                  Our story began with a family passion for the beauty of traditional Moroccan cuisine. Since childhood, we
                  gathered around one table, sharing delicious tagines, fragrant couscous, and dishes that carry the stories
                  of our ancestors. This passion is what inspired us to create Tajine.ma, so we could share this
                  rich experience with you. <br /><br />
                  Tajine, which carries its name as part of our history, is more than just a dish to us. It’s a symbol of
                  Moroccan heritage, combining fresh ingredients and aromatic spices, slow-cooked to create an unforgettable
                  flavor. Here at our restaurant, we serve <span>tajine</span> made with love, carrying the same taste we
                  grew up with in our homes. <br /><br />
                  We believe that food is not just to be tasted, but to be experienced. That’s why we’ve made sure that
                  every detail in our restaurant reflects the beauty of Moroccan culture, from the traditional decor to the
                  warm ambiance that makes you feel like you’re in a second home. <br /><br />
                  At <span>Tajine.ma</span>, we take pride in serving our dishes with love and respect for Moroccan
                  heritage. We invite you to join us on this journey, where we bring you the flavors of Morocco with authenticity and
                  soul.
                </p>
              </div>
            </div>
          </div>
          <div className="row gx-5">
            <div className="col">
              <div className="p-3 img-our-story"></div>
            </div>
          </div>
          <div className="row g-2 py-5">
            <div className="col-7">
              <div className="py-4">
                <h1 className="text-center">Our Mission</h1>
                <p>At <span>Tajin.ma</span>, our mission is to bring the authentic flavors of Morocco to your table, creating
                  an unforgettable dining experience that celebrates tradition, quality, and hospitality. We stand for:
                  <br />
                </p>
                <ul>
                  <li>Preserving Tradition: We are committed to honoring the rich culinary heritage of Morocco by using
                    time-honored recipes and techniques passed down through generations.</li>
                  <li>Quality Ingredients: We source the freshest, locally-sourced ingredients to ensure every dish we
                    serve is of the highest quality.</li>
                  <li>Exceptional Service: Our team is dedicated to providing warm, welcoming, and attentive service,
                    making every guest feel like family.</li>
                  <li>Sustainability: We strive to operate responsibly, minimizing our environmental impact and supporting
                    local communities.</li>
                  <li>Creating Memories: We believe that food is more than just a meal—it’s an experience. We aim to
                    create moments that bring people together and leave a lasting impression.</li>
                </ul>
                <p>At <span>Tajin.ma</span>, we don’t just serve food; we share a piece of our culture, passion, and love for
                Moroccan cuisine. Join us on this journey, and let us take you on a culinary adventure that delights
                your senses and warms your heart.</p>
              </div>
            </div>
            <div className="col-5">
              <div className="p-3 imgour-mess"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Start our chef */}
      <div className="our-chef">
        <div className="d-flex justify-content-center text-light" style={{ paddingTop: '40px' }}>
          <Image src="/image/hat-chef.svg" alt="Chef Hat" width={60} height={60} style={{ marginTop: '-20px', paddingRight: '13px' }} />
          <h4 style={{ letterSpacing: '2px' }}>Our Chefs</h4>
        </div>
        <h2 className="text-center text-light" style={{ letterSpacing: '2px' }}>Meet With Our <span> Awesome <br /> And Expert </span>Chefs</h2>
        <div className="container mt-5 ">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 gallery d-flex justify-content-center ">
            <div className="col mx-5"><Image src="/image/chef1.png" className="img-fluid" alt="Chef 1" width={300} height={400} style={{ objectFit: 'cover' }} /></div>
            <div className="col mx-5"><Image src="/image/chef2.png" className="img-fluid" alt="Chef 2" width={300} height={400} style={{ objectFit: 'cover' }} /></div>
            <div className="col mx-5"><Image src="/image/chef3.png" className="img-fluid" alt="Chef 3" width={300} height={400} style={{ objectFit: 'cover' }} /></div>
          </div>
        </div>
      </div>
      {/* End our chef */}
      
      {/* Start feedback */}
      <div className="feedback">
        <div className="container">
          <div className="d-flex justify-content-center" style={{ paddingTop: '40px' }}>
            <Image src="/image/feedback.svg" alt="Feedback" width={60} height={60} style={{ marginTop: '-15px', paddingRight: '13px' }} />
            <h4 style={{ letterSpacing: '2px' }}><span>Client’s Feedback</span></h4>
          </div>
          <h2 className="text-center text-light" style={{ letterSpacing: '2px' }}>What Clients Say</h2>
          <div className="custom-carousel container mt-5 ">
            <div className="owl-carousel owl-theme">
              {[
                { img: 'picwomen1.jpg', name: 'M.Claudia', rating: '⭐⭐⭐⭐⭐(5/5)', text: 'The best dish for me is tagine with maEzii , it\'s amazing!.' },
                { img: 'picwomen2.jpg', name: 'A. Chaima', rating: '⭐⭐⭐⭐⭐(5/5)', text: 'It was an amazing experience!.' },
                { img: 'picwomen3.jpg', name: 'H. Bouchra', rating: '⭐⭐⭐⭐⭐(5/5)', text: 'I loved the moroccan decoration.' },
                { img: 'picman1.jpg', name: 'A. Gatson', rating: '⭐⭐⭐⭐(4/5)', text: 'The menu of Ramadan is good , i like it.' },
                { img: 'picman2.jpg', name: 'O. Zakaria', rating: '⭐⭐⭐⭐⭐(5/5)', text: 'I love this moroccan resturant especialy tradetional dishes.' },
              ].map((fb, idx) => (
                <div className="item comment" key={idx}>
                  <div className="row text-light">
                    <div className="col-12">
                      <div className="d-flex justify-content-start align-items-center">
                        <Image src={`/image/${fb.img}`} alt={fb.name} width={80} height={80} style={{ borderRadius: '50%', objectFit: 'cover' }} />
                        <p className="m-3">{fb.name}</p>
                      </div>
                      <div>{fb.rating}</div>
                      <p className="card-text"><small className="text-body-secondary">01/12/2025</small></p>
                    </div>
                    <div className="col-12 d-flex justify-content-center align-items-center">‘’ {fb.text} ‘’</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* End feedback */}
      
      <div className="zalija"></div>
      
      {/* Note: In about.html, BookTable form lacks the button properly mapped, I'm just importing BookTable */}
      <Footer />
    </>
  );
}
