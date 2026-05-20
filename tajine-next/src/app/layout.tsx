import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Tajine.ma",
  description: "Experience the true taste of Moroccan tradition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link href="https://owlcarousel2.github.io/OwlCarousel2/assets/owlcarousel/assets/owl.carousel.min.css" rel="stylesheet" />
        <link href="https://owlcarousel2.github.io/OwlCarousel2/assets/owlcarousel/assets/owl.theme.default.min.css" rel="stylesheet" />
        <link href="/fonte/style.css" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" strategy="beforeInteractive" />
        <Script src="https://owlcarousel2.github.io/OwlCarousel2/assets/vendors/jquery.min.js" strategy="beforeInteractive" />
        <Script src="https://owlcarousel2.github.io/OwlCarousel2/assets/owlcarousel/owl.carousel.js" strategy="beforeInteractive" />
        <Script id="owl-init" strategy="lazyOnload">
          {`
            function initCarousel() {
              if (window.$ && window.$('.owl-carousel').length && !window.$('.owl-carousel').hasClass('owl-loaded')) {
                window.$('.owl-carousel').owlCarousel({
                    loop:true,
                    margin:10,
                    autoplay:true,
                    autoplayTimeout:2000,
                    autoplayHoverPause:true,
                    responsive:{
                        0:{ items:1 },
                        600:{ items:2 },
                        1000:{ items:4 }
                    }
                });
              }
            }
            setInterval(initCarousel, 1000);
          `}
        </Script>
      </body>
    </html>
  );
}
