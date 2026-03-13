import Title from "../components/Title";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <section className="px-4 md:px-10 lg:px-20 py-10">
      {/* Section Title */}
      <div className="text-2xl text-center border-gray-300 pt-8">
        <Title text1="ABOUT" text2="US" />
      </div>

      {/* About Content */}
      <div className="my-10 flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Image */}
        <img
          src={assets.header_playstation_image}
          alt="About Ecommerce"
          className="w-full md:max-w-[400px] rounded-lg shadow-lg object-cover"
        />

        {/* Text Content */}
        <div className="flex flex-col gap-5 text-gray-700 md:w-3/5 text-justify">
          <p>
            Welcome to <span className="font-semibold text-gray-900">Ecommerce</span> — your trusted destination for high-quality essentials delivered right to your doorstep. We offer a wide selection of products, including fresh produce, pantry staples, household items, and more.
          </p>

          <h2 className="text-lg font-semibold text-gray-900">Our Mission</h2>
          <p>
            At <span className="font-semibold text-gray-900">Ecommerce</span>, our mission is to simplify your shopping experience by providing a reliable, time-saving, and sustainable online platform. We aim to empower communities with fresh products, healthier lifestyles, and dependable service.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
