import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookTable from '@/components/BookTable';
import Image from 'next/image';

export default function DinnerMenu() {
  const soups = [
    { img: 'harira2.png', name: 'Moroccan harira', price: '30dh', circle: true },
    { img: 'harira7.png', name: 'Chainese soup with mashroom', price: '50dh' },
    { img: 'harira3.png', name: 'Beef soup', price: '50dh' },
    { img: 'harira5.png', name: 'Moroccan hassoua', price: '30dh' },
    { img: 'harira6.png', name: 'Saikouk', price: '30dh' },
    { img: 'harira4.png', name: 'Vegetables soup', price: '50dh' },
  ];

  const saladerie = [
    { img: 's11.png', name: 'Salade variée', price: '49dh' },
    { img: 'S2.png', name: 'Salade Niçoise', price: '45dh' },
    { img: 's33.png', name: 'Salade Légumes Grillées', price: '45dh' },
  ];

  const specialties = [
    { img: 'sp1.png', name: 'Rfissa', price: '100dh', circle: true },
    { img: 'sp2.png', name: 'Hergma', price: '100dh' },
    { img: 'sp3.png', name: 'Tanjia', price: '150dh' },
  ];

  const fish = [
    { img: 'fish1.png', name: 'Grilled fish', price: '200dh', circle: true },
    { img: 'fish2.png', name: 'Salamon with lemon', price: '300dh' },
    { img: 'fish3.png', name: 'Fish with lemon', price: '250dh' },
    { img: 'fish4.png', name: 'Salamon with potatos', price: '250dh' },
    { img: 'fish5.png', name: 'Fish with brocoli', price: '250dh' },
    { img: 'fish6.png', name: 'Salamon with vegetables', price: '300dh' },
    { img: 'fish7.png', name: 'Mix fried with sauce', price: '400dh' },
    { img: 'fish8.png', name: 'Mix fried fish', price: '400dh' },
    { img: 'fish9.png', name: 'Mix fried with vegetables', price: '450dh' },
  ];

  return (
    <>
      <div className="breakfast">
        <Navbar />
        <hr />
        <div className="d-flex justify-content-center align-items-center text-light" style={{ marginTop: '120px', letterSpacing: '3px' }}>
          <h1>Menus - <span>dinner</span></h1>
        </div>
      </div>
      <div className="zalija"></div>
      <div className="menubreakfast">
        <div className="container">
          <h1 className="py-5 text-light">Soups</h1>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {soups.map((item, idx) => (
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

          <h1 className="py-5 text-light">Saladerie</h1>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {saladerie.map((item, idx) => (
              <div className="col" key={idx}>
                <div className="card">
                  <Image src={`/image/${item.img}`} className="card-img-top" alt={item.name} width={300} height={300} objectFit="cover" />
                  <div className="card-body">
                    <hr />
                    <p className="card-text">{item.name}</p>
                    <h4>{item.price}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h1 className="py-5 text-light">Moroccan specialties</h1>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {specialties.map((item, idx) => (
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
          
          <h1 className="py-5 text-light">Fish</h1>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {fish.map((item, idx) => (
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
