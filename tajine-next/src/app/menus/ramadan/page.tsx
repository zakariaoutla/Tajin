import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookTable from '@/components/BookTable';
import Image from 'next/image';

export default function RamadanMenu() {
  const items = [
    { name: 'Harira', price: '20dh' },
    { name: 'Briwat', price: '10dh' },
    { name: 'Msamen', price: '10dh' },
    { name: 'Virgin Olive Oil', price: '12dh' },
    { name: 'Tea', price: '12dh' },
    { name: 'Olives', price: '12dh' },
    { name: 'Harcha', price: '10dh' },
    { name: 'Fresh Cheese', price: '20dh' },
    { name: 'Croissant', price: '20dh' },
    { name: 'khobz', price: '10dh' },
    { name: 'Baghrir', price: '20dh' },
    { name: 'Chbakiya', price: '20dh' },
    { name: 'Datte', price: '20dh' },
    { name: 'Honey', price: '20dh' },
    { name: 'Mini-batbout', price: '20dh' },
    { name: 'Egg', price: '20dh' },
    { name: 'Tagine kafta', price: '20dh' },
    { name: 'Juice', price: '20dh' },
  ];

  return (
    <>
      <div className="ramadan">
        <Navbar />
        <hr />
        <div className="d-flex justify-content-center align-items-center text-light" style={{ marginTop: '120px', letterSpacing: '3px' }}>
          <h1>Menus - <span>Ramadan🌙</span></h1>
        </div>
      </div>
      <div className="zalija"></div>
      <div className="ramadanvibe">
        <div className="container text-center">
          <div className="ramadanname py-3"><Image src="/image/ramadanname.png" alt="Ramadan" width={800} height={200} style={{ objectFit: 'contain' }} /></div>
          <ul className="menu-list mx-auto" style={{ maxWidth: '600px' }}>
            {items.map((item, idx) => (
              <li key={idx}>
                <p>{item.name}</p>
                <p className="price">{item.price}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="zalija"></div>
      <BookTable />
      <div className="zalija"></div>
      <Footer />
    </>
  );
}
