import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookTable from '@/components/BookTable';
import Image from 'next/image';

export default function LunchMenu() {
  const tagines = [
    { img: 'beouf.jpeg', name: 'Tajine Beef Dried Fruits', price: '120dh', circle: true },
    { img: 'kefta.jpeg', name: 'Kefta tajine with eggs', price: '100dh' },
    { img: 'polet.jpeg', name: 'Tajine Chicken Lemon', price: '95dh' },
    { img: 'legumes.jpeg', name: 'Tajine Maazi with vegetables', price: '130dh' },
    { img: 'Charmoula.jpeg', name: 'Brains Tajine with Charmoula', price: '95dh' },
    { img: 'foie.jpeg', name: 'Liver Tajine with Charmoula', price: '100dh' },
  ];

  const couscous = [
    { img: 'couscou1.png', name: 'Couscous chekeen', price: '100dh', circle: true },
    { img: 'couscous2.png', name: 'Couscous beef', price: '150dh' },
    { img: 'couscous3.png', name: 'Couscous with tefaya', price: '150dh' },
    { img: 'couscous4.png', name: 'Couscous maEzii', price: '150dh' },
    { img: 'couscous5.png', name: 'Couscous vegetables', price: '100dh' },
    { img: 'couscous6.png', name: 'Couscous with 7 vegetables', price: '120dh' },
  ];

  const pastilla = [
    { img: 'pastila1.png', name: 'Seafood Pastilla', price: '600dh', circle: true },
    { img: 'pastila2.png', name: 'Chicken Pastilla with almonds', price: '400dh' },
    { img: 'pastila3.png', name: 'Mix Pastilla', price: '800dh' },
    { img: 'pastila4.png', name: 'Small pastilla with chicken and almonds', price: '130dh' },
    { img: 'pastila5.png', name: 'Small pastilla with seafood', price: '200dh' },
    { img: 'pastila6.png', name: 'Chekeen Pastilla', price: '400dh' },
  ];

  return (
    <>
      <div className="breakfast">
        <Navbar />
        <hr />
        <div className="d-flex justify-content-center align-items-center text-light" style={{ marginTop: '120px', letterSpacing: '3px' }}>
          <h1>Menus - <span>lunch</span></h1>
        </div>
      </div>
      <div className="zalija"></div>
      <div className="menubreakfast">
        <div className="container">
          <h1 className="py-5 text-light">Tagine choices</h1>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {tagines.map((item, idx) => (
              <div className="col" key={idx}>
                <div className="card">
                  <Image src={`/image/${item.img}`} style={item.circle ? { borderTopLeftRadius: '50%' } : {}} className="card-img-top" alt={item.name} width={300} height={300} objectFit="cover" />
                  <div className="card-body">
                    <p className="card-text">{item.name}</p>
                    <h4>{item.price}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h1 className="py-5 text-light">Couscous dishe</h1>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {couscous.map((item, idx) => (
              <div className="col" key={idx}>
                <div className="card">
                  <Image src={`/image/${item.img}`} style={item.circle ? { borderTopLeftRadius: '50%' } : {}} className="card-img-top" alt={item.name} width={300} height={300} objectFit="cover" />
                  <div className="card-body">
                    <hr />
                    <p className="card-text">{item.name}</p>
                    <h4>{item.price}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <h1 className="py-5 text-light">Pastilla</h1>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {pastilla.map((item, idx) => (
              <div className="col" key={idx}>
                <div className="card">
                  <Image src={`/image/${item.img}`} style={item.circle ? { borderTopLeftRadius: '50%' } : {}} className="card-img-top" alt={item.name} width={300} height={300} objectFit="cover" />
                  <div className="card-body">
                    <hr />
                    <p className="card-text">{item.name}</p>
                    <h4>{item.price}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="zalija"></div>
      <BookTable />
      <div className="zalija"></div>
      <Footer />
    </>
  );
}
