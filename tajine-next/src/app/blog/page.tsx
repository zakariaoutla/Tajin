import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function Blog() {
  const blogPosts = [
    {
      title: "The Art of Moroccan Tajine",
      img: "tajinblog.png",
      desc: "Moroccan cuisine is renowned for its rich flavors, aromatic spices, and unique cooking techniques. Among its most iconic dishes is the Tajine Marocain...",
      time: "Last updated 30 mins ago",
      link: "#"
    },
    {
      title: "Pastilla: A Sweet and Savory Delight",
      img: "pastelablog.png",
      desc: "Pastilla, also known as Bastilla, is a Moroccan delicacy that perfectly balances sweet and savory flavors. This intricate pie is made with layers of thin, flaky pastry...",
      time: "Last updated 2 hour ago",
      link: "#"
    },
    {
      title: "Couscous: A Moroccan Tradition",
      img: "couscousblog.png",
      desc: "Couscous is often referred to as the \"national dish\" of Morocco, and for good reason. This fluffy semolina-based dish is a staple in Moroccan households...",
      time: "Last updated 4 hour ago",
      link: "#"
    },
    {
      title: "Mechoui: A Feast for Special Occasions",
      img: "machwiblog.png",
      desc: "Mechoui is a whole roasted lamb dish that is synonymous with celebration in Morocco. Slow-cooked over an open fire or in a pit...",
      time: "Last updated 6 hour ago",
      link: "#"
    },
    {
      title: "Harira: The Ultimate Comfort Food",
      img: "harirablog.png",
      desc: "Harira is a hearty, flavorful soup that holds a special place in Moroccan cuisine. Traditionally served during Ramadan to break the fast...",
      time: "Last updated 21 hour ago",
      link: "#"
    },
    {
      title: "Zaalouk: A Flavorful Moroccan Salad",
      img: "zaallokblog.png",
      desc: "Zaalouk is a flavorful Moroccan salad made with roasted eggplant, tomatoes, and a blend of aromatic spices. It's a versatile dish that can be served as a side..",
      time: "Last updated 1 day ago",
      link: "#"
    }
  ];

  return (
    <>
      <div className="blog-ous">
        <Navbar />
        <hr />
        <div className="d-flex justify-content-center align-items-center text-light" style={{ marginTop: '100px', letterSpacing: '3px' }}>
          <h1 style={{ fontSize: '90px' }}>Blog</h1>
        </div>
      </div>
      <div className="zalija"></div>
      <div className="blog">
        <div className="container-fluid">
          <div className="row row-cols-1 row-cols-md-2 g-4">
            {blogPosts.map((post, idx) => (
              <div className="col-md-4" key={idx}>
                <div className="card">
                  <Image src={`/blog/image-blog/${post.img}`} className="card-img-top" alt={post.title} width={400} height={300} style={{ objectFit: 'cover' }} />
                  <div className="card-body">
                    <h5 className="card-title" style={{ letterSpacing: '2px' }}>{post.title}</h5>
                    <p className="card-text">{post.desc}</p>
                    <p className="card-text"><small className="text-body-secondary">{post.time}</small></p>
                    <Link href={post.link} style={{ color: '#ef5423' }}>Read more</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="zalija"></div>
      <Footer />
    </>
  );
}
