import {
  Shirt,
  ShoppingBasket,
  Sparkles,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const About = () => {
  const services = [
    {
      icon: <Shirt size={32} />,
      title: "Fashion Collection",
      desc: "Discover trendy clothing for men, women, and kids at affordable prices.",
    },
    {
      icon: <ShoppingBasket size={32} />,
      title: "Fresh Groceries",
      desc: "Daily essentials, snacks, beverages, and groceries delivered to your doorstep.",
    },
    {
      icon: <Sparkles size={32} />,
      title: "Beauty & Makeup",
      desc: "Explore premium skincare, cosmetics, and beauty products from trusted brands.",
    },
    {
      icon: <Truck size={32} />,
      title: "Fast Delivery",
      desc: "Quick and reliable delivery with real-time order tracking.",
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Secure Payments",
      desc: "100% safe and secure online payment methods for worry-free shopping.",
    },
    {
      icon: <Headphones size={32} />,
      title: "24/7 Customer Support",
      desc: "Our support team is always ready to help with your questions.",
    },
  ];

  return (
    <section className="bg-gray-50">

      {/* Hero */}
      <div className="bg-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            About ShopEase
          </h1>

          <p className="mt-5 text-lg max-w-3xl mx-auto text-gray-100">
            Your one-stop destination for Fashion, Fresh Groceries,
            Beauty Products, and Everyday Essentials.
          </p>
        </div>
      </div>

      {/* About */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
          alt="Shopping"
          className="rounded-3xl shadow-xl"
        />

        <div>
          <h2 className="text-4xl font-bold mb-6">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-8 mb-5">
            Welcome to <span className="font-semibold">ShopEase</span>,
            where shopping is simple, affordable, and enjoyable.
            We bring together the latest fashion, fresh groceries,
            premium beauty products, and daily essentials—all in one place.
          </p>

          <p className="text-gray-600 leading-8">
            Our mission is to provide high-quality products, competitive
            prices, secure shopping, and fast delivery so you can enjoy
            a seamless online shopping experience.
          </p>
        </div>

      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold text-center mb-12">
          What We Offer
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-xl transition"
            >
              <div className="text-pink-600 mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>

      {/* Stats */}
      <div className="bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">

          <div>
            <h2 className="text-4xl font-bold">15K+</h2>
            <p>Happy Customers</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">800+</h2>
            <p>Products</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">100+</h2>
            <p>Trusted Brands</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">24/7</h2>
            <p>Customer Support</p>
          </div>

        </div>
      </div>

    </section>
  );
};

export default About;