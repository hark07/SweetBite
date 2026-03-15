import Title from "../components/Title";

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
          src="https://images.squarespace-cdn.com/content/v1/5404d54ce4b0e9cf18a598b9/1425484690928-QC3J17PM1C0J75RP5J3K/image-asset.jpeg"
          alt="SweetBite Shop"
          className="w-full md:max-w-[400px] h-[300px] rounded-lg shadow-lg object-cover"
        />

        {/* Text Content */}
        <div className="flex flex-col gap-5 text-gray-700 md:w-3/5 text-justify">
          
          <p>
            Welcome to <span className="font-semibold text-gray-900">SweetBite</span> — 
            your favorite destination for delicious sweets, desserts, and baked treats. 
            We specialize in creating fresh, high-quality sweets made with the finest 
            ingredients to bring happiness to every bite.
          </p>

          <h2 className="text-lg font-semibold text-gray-900">Why Choose Us</h2>
          <ul className="list-disc pl-5">
            <li>Freshly prepared sweets and desserts</li>
            <li>High-quality ingredients</li>
            <li>Affordable prices</li>
            <li>Fast and reliable delivery</li>
          </ul>

        </div>
      </div>
    </section>
  );
};

export default About;