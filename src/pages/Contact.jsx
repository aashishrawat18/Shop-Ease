import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <div className="bg-blue-800 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-5xl font-bold">Contact Us</h1>

          <p className="mt-5 max-w-2xl mx-auto text-lg text-gray-100">
            Have questions about clothing, groceries, beauty products,
            or your order? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div>

            <h2 className="text-3xl font-bold mb-8">
              Get in Touch
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-5 bg-white p-6 rounded-2xl shadow-md">
                <div className="bg-pink-100 p-4 rounded-xl">
                  <MapPin className="text-pink-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Address</h3>
                  <p className="text-gray-600">
                    123 Market Street,
                    Jaipur, Rajasthan, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 bg-white p-6 rounded-2xl shadow-md">
                <div className="bg-green-100 p-4 rounded-xl">
                  <Phone className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-gray-600">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 bg-white p-6 rounded-2xl shadow-md">
                <div className="bg-blue-100 p-4 rounded-xl">
                  <Mail className="text-blue-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-gray-600">
                    support@shopease.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 bg-white p-6 rounded-2xl shadow-md">
                <div className="bg-yellow-100 p-4 rounded-xl">
                  <Clock className="text-yellow-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Working Hours
                  </h3>

                  <p className="text-gray-600">
                    Monday - Saturday
                    <br />
                    9:00 AM - 9:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="text-indigo-600" />
              <h2 className="text-3xl font-bold">
                Send Us a Message
              </h2>
            </div>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>

              <button
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl flex justify-center items-center gap-2 transition"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* Why Contact Us */}

      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Contact ShopEase?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-gray-50 rounded-2xl p-8 shadow">
              <h3 className="font-bold text-xl mb-3">
                📦 Order Support
              </h3>

              <p className="text-gray-600">
                Questions about your order, delivery,
                cancellation, or returns? We're here to help.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 shadow">
              <h3 className="font-bold text-xl mb-3">
                💄 Product Assistance
              </h3>

              <p className="text-gray-600">
                Need help choosing clothing,
                groceries, or beauty products?
                Our team can guide you.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 shadow">
              <h3 className="font-bold text-xl mb-3">
                🤝 Customer Care
              </h3>

              <p className="text-gray-600">
                Your satisfaction is our priority.
                Reach out anytime for quick support.
              </p>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
};

export default Contact;