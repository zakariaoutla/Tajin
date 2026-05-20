import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookTable from '@/components/BookTable';
import Image from 'next/image';

export default function BreakfastMenu() {
  return (
    <>
      <div className="breakfast">
        <Navbar />
        <hr />
        <div className="d-flex justify-content-center align-items-center text-light" style={{ marginTop: '120px', letterSpacing: '3px' }}>
          <h1>Menus - <span>breakfast</span></h1>
        </div>
      </div>
      <div className="zalija"></div>
      <div className="menubreakfast">
        <div className="container">
          <div className="row gy-5">
            <div className="col-md-6">
              <div className="p-3">
                <Image src="/image/royal-breakfast.jpeg" alt="Royal Breakfast" width={500} height={520} style={{ width: '90%', height: '520px', marginTop: '50px', borderTopLeftRadius: '50%', objectFit: 'cover' }} />
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3">
                <div className="menu-title">Royal Breakfast</div>
                <ul className="menu-list">
                  <li><p>Fresh Orange Juice</p><p className="price">20dh</p></li>
                  <li><p>Baghrir</p><p className="price">10dh</p></li>
                  <li><p>Msamen</p><p className="price">10dh</p></li>
                  <li><p>Virgin Olive Oil</p><p className="price">12dh</p></li>
                  <li><p>Honey</p><p className="price">12dh</p></li>
                  <li><p>Olives</p><p className="price">12dh</p></li>
                  <li><p>Harcha</p><p className="price">10dh</p></li>
                  <li><p>Fresh Cheese</p><p className="price">20dh</p></li>
                  <li><p>Croissant</p><p className="price">20dh</p></li>
                  <li><p>khobz</p><p className="price">10dh</p></li>
                  <li><p>Frish fruit</p><p className="price">20dh</p></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="row gy-5">
            <div className="col-md-6">
              <div className="p-3">
                <div className="menu-title">Modern Breakfast</div>
                <ul className="menu-list">
                  <li><p>Fresh Orange Juice</p><p className="price">20dh</p></li>
                  <li><p>Baghrir</p><p className="price">10dh</p></li>
                  <li><p>Cake</p><p className="price">10dh</p></li>
                  <li><p>Virgin Olive Oil</p><p className="price">07dh</p></li>
                  <li><p>Honey</p><p className="price">08dh</p></li>
                  <li><p>Dry fruit</p><p className="price">15dh</p></li>
                  <li><p>Pancake</p><p className="price">15dh</p></li>
                  <li><p>Fresh Cheese</p><p className="price">20dh</p></li>
                  <li><p>Croissant</p><p className="price">20dh</p></li>
                  <li><p>Gouffret</p><p className="price">15dh</p></li>
                  <li><p>Frish Fruit</p><p className="price">20dh</p></li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3">
                <Image src="/image/modern2-ftour.jpg" alt="Modern Breakfast" width={500} height={520} style={{ width: '90%', height: '520px', marginTop: '50px', borderTopRightRadius: '50%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          <div className="row gy-5">
            <div className="col-md-6">
              <div className="p-3">
                <Image src="/image/baldii-ftour.jpg" alt="Ftour Baldi" width={500} height={520} style={{ width: '90%', height: '520px', marginTop: '50px', borderTopLeftRadius: '50%', objectFit: 'cover' }} />
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3">
                <div className="menu-title">Ftour Baldi</div>
                <ul className="menu-list">
                  <li><p>Fresh Orange Juice</p><p className="price">20dh</p></li>
                  <li><p>Khoubz-tafarnout</p><p className="price">10dh</p></li>
                  <li><p>Soupe</p><p className="price">10dh</p></li>
                  <li><p>Virgin Olive Oil</p><p className="price">12dh</p></li>
                  <li><p>Honey</p><p className="price">12dh</p></li>
                  <li><p>Olives</p><p className="price">12dh</p></li>
                  <li><p>Amlou</p><p className="price">10dh</p></li>
                  <li><p>Mint-tea</p><p className="price">20dh</p></li>
                  <li><p>Harcha</p><p className="price">20dh</p></li>
                  <li><p>Msamen</p><p className="price">10dh</p></li>
                  <li><p>mini-batbot</p><p className="price">10dh</p></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="row gy-5">
            <div className="col-md-6">
              <div className="p-3">
                <div className="menu-title">Ftour Fassi</div>
                <ul className="menu-list">
                  <li><p>Fresh Orange Juice</p><p className="price">20dh</p></li>
                  <li><p>Khobe-Tafarnout</p><p className="price">10dh</p></li>
                  <li><p>khliia</p><p className="price">40dh</p></li>
                  <li><p>Virgin Olive Oil</p><p className="price">07dh</p></li>
                  <li><p>Honey</p><p className="price">08dh</p></li>
                  <li><p>Jben</p><p className="price">15dh</p></li>
                  <li><p>Soupe</p><p className="price">15dh</p></li>
                  <li><p>Mint-tea</p><p className="price">20dh</p></li>
                  <li><p>Water</p><p className="price">20dh</p></li>
                  <li><p>Harcha</p><p className="price">15dh</p></li>
                  <li><p>Msamen</p><p className="price">10dh</p></li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3">
                <Image src="/image/fassi-ftour.jpg" alt="Ftour Fassi" width={500} height={520} style={{ width: '90%', height: '520px', marginTop: '50px', borderTopRightRadius: '50%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          <div className="row gy-5">
            <div className="col-md-6">
              <div className="p-3">
                <Image src="/image/soussi-ftour.jpg" alt="Ftour Soussi" width={500} height={520} style={{ width: '90%', height: '520px', marginTop: '50px', borderTopLeftRadius: '50%', objectFit: 'cover' }} />
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3">
                <div className="menu-title">Ftour Soussi</div>
                <ul className="menu-list">
                  <li><p>Fresh Orange Juice</p><p className="price">20dh</p></li>
                  <li><p>Khoubz-tafarnout</p><p className="price">10dh</p></li>
                  <li><p>Soupe</p><p className="price">10dh</p></li>
                  <li><p>Virgin Olive Oil</p><p className="price">12dh</p></li>
                  <li><p>Honey</p><p className="price">12dh</p></li>
                  <li><p>Olives</p><p className="price">12dh</p></li>
                  <li><p>Amlou</p><p className="price">10dh</p></li>
                  <li><p>Mint-tea</p><p className="price">20dh</p></li>
                  <li><p>Omelette</p><p className="price">20dh</p></li>
                  <li><p>Jben</p><p className="price">10dh</p></li>
                </ul>
              </div>
            </div>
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
