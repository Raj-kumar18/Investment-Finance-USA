import Header from "../components/Header";
import Footer from "../components/Footer";
import { Briefcase, BarChart2, PieChart, DollarSign } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Briefcase size={40} className="text-blue-600" />,
      title: "Investment Planning",
      description: "Tailored investment strategies to grow and protect your wealth."
    },
    {
      icon: <BarChart2 size={40} className="text-blue-600" />,
      title: "Fintech finance",
      description: "Making modern finance simple, safe, and accessible for every American through smart FinTech solutions."
    },
    {
      icon: <PieChart size={40} className="text-blue-600" />,
      title: "Healthcare Finance",
      description: "Helping people manage medical costs and plan smarter for lifelong healthcare security."
    },
    {
      icon: <DollarSign size={40} className="text-blue-600" />,
      title: "Wealth Advisory",
      description: "Expert advice on wealth creation, retirement planning, and tax optimization."
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-center py-16 px-6 rounded-b-3xl shadow-md">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Our Services
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Professional financial services to help you achieve your investment and wealth goals.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 text-center"
          >
            <div className="mb-4 flex justify-center">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white text-center py-16 px-6 mt-16 w-[90%] m-auto rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Start?</h2>
        <p className="mb-6 text-lg max-w-xl mx-auto">
          Contact us today to discuss your financial goals and start your journey towards wealth.
        </p>
        <a
          href="/contact"
          className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-xl shadow-md hover:bg-blue-100 transition"
        >
          Contact Us
        </a>
      </section>

      <Footer />
    </div>
  );
}
