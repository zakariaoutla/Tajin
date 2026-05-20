import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookTable from '@/components/BookTable';

export default function Home() {
  return (
    <>
      <div className="banner">
        <video autoPlay loop muted>
          <source src="/video/bagckround video.mp4" type="video/mp4" />
          Votre navigateur ne supporte pas la vidéo.
        </video>
        <Navbar />
        <hr />
        <div className="contant container">
          <div className="row g-2">
            <div className="col-12">
              <div className="contat-text text-light">
                <h1>Experience the true taste
                  <br /> of <span>Moroccan</span> tradition.
                </h1>
                <p>A culinary journey that takes you to the heart <br />of Moroccan traditions, with dishes prepared <br />using
                  authentic
                  recipes and high-quality <br />ingredients.</p>
                <div className="btn-contat d-flex my-5">
                  <div className="btn1"><a href="#book-table">Book Now</a></div>
                  <div className="btn2 mx-5"><a href="/menus/breakfast">The Menus</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="zalija"></div>
      
      {/* Start Why choose tajine */}
      <div className="all-why-choose">
        <div className="container">
          <div className="row g-2">
            <div className="col-md-6">
              <div className="cole p-3 px-4">
                <div className="conet d-flex ">
                  <h1>Why Choose </h1>
                  <Image src="/image/Tajin.ma.png" alt="Tajin" width={150} height={70} style={{ objectFit: 'contain' }} />
                </div>
                <p>
                  We are dedicated to offering an authentic Moroccan experience, with traditional recipes made using the highest quality, fresh ingredients. Enjoy a charming atmosphere that reflects the rich Moroccan heritage, paired with top-notch service that pays attention to every detail to ensure your comfort and satisfaction. If you’re looking for a unique experience that blends delicious flavors with warm hospitality, we are the perfect choice for you.
                </p>
                <div className="btn1 d-flex justify-content-center"><a href="#book-table">Book Now</a></div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-5">
                <Image className="rounded-5" src="/image/why choose.webp" alt="Why Choose" width={600} height={490} style={{ width: '100%', height: '490px', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Why choose tajine */}

      {/* Start Slider image */}
      <div id="carouselExampleIndicators" className="carousel slide">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <Image src="/image/9.jpeg" className="d-block w-100" alt="Slide 1" width={1920} height={1080} style={{ objectFit: 'cover', height: '100%' }} />
          </div>
          <div className="carousel-item">
            <Image src="/image/12.jpeg" className="d-block w-100" alt="Slide 2" width={1920} height={1080} style={{ objectFit: 'cover', height: '100%' }} />
          </div>
          <div className="carousel-item">
            <Image src="/image/11.webp" className="d-block w-100" alt="Slide 3" width={1920} height={1080} style={{ objectFit: 'cover', height: '100%' }} />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      {/* End Slider image */}
      
      <div className="zalija"></div>
      
      {/* Start special menu */}
      <div className="special">
        <div className="d-flex justify-content-center text-light" style={{ paddingTop: '40px' }}>
            <Image src="/image/fork.svg" alt="Fork" width={60} height={60} style={{ marginTop: '-20px' }} />
            <h4 style={{ letterSpacing: '2px' }}>Special Menu</h4>
        </div>
        <h2 className="text-center text-light" style={{ letterSpacing: '2px' }}>We Make The Best <span>Morocco</span> Food In <br /> Our Restaurant</h2>
        <div className="container py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { img: '/image/tagin.png', title: 'Tagine', desc: 'There are many types of tagine, such as lamb with prunes, chicken with olives, and fish tagine. It is slow-cooked over low heat to keep the meat tender and the flavors rich.' },
                  { img: '/image/couscous.png', title: 'Couscous', desc: 'The national dish of Morocco, usually prepared on Fridays with vegetables, chickpeas, and meat (lamb or chicken), served with broth.' },
                  { img: '/image/pastila.png', title: 'Pastilla', desc: 'A luxurious dish made with crispy pastry, traditionally stuffed with chicken and almonds or seafood and shrimp. It is often served on special occasions.' },
                  { img: '/image/Harira.png', title: 'Harira', desc: 'A traditional Moroccan soup, commonly eaten during Ramadan. It contains tomatoes, lentils, chickpeas, and vermicelli, with a rich blend of spices.' },
                ].map((item, idx) => (
                  <div className="flex flex-col h-full card card-dor bg-white shadow-lg overflow-hidden" style={{ borderTopRightRadius: '50px', borderTopLeftRadius: '50px', borderBottomRightRadius: '15px', borderBottomLeftRadius: '15px' }} key={idx}>
                      <div className="relative w-full h-48">
                        <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} />
                      </div>
                      <div className="card-body flex flex-col flex-grow p-4">
                          <h5 className="card-title text-center text-xl font-bold text-[#854c2c] mb-2">{item.title}</h5>
                          <p className="card-text text-gray-700 text-sm flex-grow mb-4">{item.desc}</p>
                      
                      </div>
                  </div>
                ))}
            </div>
        </div>
      </div>
      {/* End special menu */}
      
      {/* Start Photo Gallery */}
      <div className="gallry">
        <div className="d-flex justify-content-center text-light pt-4">
          <Image src="/image/camira.svg" alt="Camera Icon" className="img-fluid" width={60} height={60} style={{ marginTop: '-20px', marginRight: '13px' }} />
          <h4 className="mb-0" style={{ letterSpacing: '2px' }}>Our Photo Gallery</h4>
        </div>
        <h2 className="text-center text-light my-4" style={{ letterSpacing: '2px' }}>Let's Check <span>Our Photo</span> Gallery</h2>
        <div className="container mt-5">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
            {['7.jpg', '2.jpg', '4.jpg', 'glary1.jpg'].map((img, idx) => (
              <div className="col" key={idx}><Image src={`/image/${img}`} className="img-fluid" alt={`Gallery ${idx}`} width={400} height={300} style={{ objectFit: 'cover', width: '100%', height: 'auto' }} /></div>
            ))}
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-2 g-4 mt-4">
            {['10.jpeg', '12.jpeg'].map((img, idx) => (
              <div className="col" key={idx}><Image src={`/image/${img}`} className="img-fluid" alt={`Gallery ${idx}`} width={600} height={400} style={{ objectFit: 'cover', width: '100%', height: 'auto' }} /></div>
            ))}
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 mt-4">
            {['14.jpg', '3.jpeg', '5.webp', 'galary2.jpg'].map((img, idx) => (
              <div className="col" key={idx}><Image src={`/image/${img}`} className="img-fluid" alt={`Gallery ${idx}`} width={400} height={300} style={{ objectFit: 'cover', width: '100%', height: 'auto' }} /></div>
            ))}
          </div>
        </div>
      </div>
      {/* End Photo Gallery */}
      
      {/* Start our chef */}
      <div className="our-chef">
        <div className="d-flex justify-content-center text-light" style={{ paddingTop: '40px' }}>
          <Image src="/image/hat-chef.svg" alt="Chef Hat" width={60} height={60} style={{ marginTop: '-20px', paddingRight: '13px' }} />
          <h4 style={{ letterSpacing: '2px' }}>Our Chefs</h4>
        </div>
        <h2 className="text-center text-light" style={{ letterSpacing: '2px' }}>Meet With Our <span> Awesome <br /> And Expert </span>Chefs</h2>
        <div className="container mt-5 ">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 gallery d-flex justify-content-center ">
            {['chef1.png', 'chef2.png', 'chef3.png'].map((chef, idx) => (
              <div className="col mx-5" key={idx}>
                <Image src={`/image/${chef}`} className="img-fluid" alt={`Chef ${idx}`} width={300} height={400} style={{ objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End our chef */}
      
      {/* Start slider instagram */}
      <div className="slider-insta">
        <div className="d-flex justify-content-center " style={{ paddingTop: '40px' }}>
          <Image src="/image/instagram.svg" alt="Instagram" width={60} height={60} style={{ marginTop: '-15px', paddingRight: '13px' }} />
          <h2 style={{ letterSpacing: '2px' }}><span>Instagram</span></h2>
        </div>
        <h4 className="text-center text-light" style={{ letterSpacing: '2px' }}> @Tajin.ma</h4>
        <div className="custom-carousel container mt-5 ">
          <div className="owl-carousel owl-theme">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((num) => (
              <div className="item" key={num}>
                <Image src={`/image/sliderinsta${num}.${num===7?'webp':'jpg'}`} alt={`Insta ${num}`} width={300} height={300} style={{ objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End slider instagram */}
      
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
      
      <BookTable />
      
      <div className="zalija"></div>
      
      <Footer />
    </>
  );
}
