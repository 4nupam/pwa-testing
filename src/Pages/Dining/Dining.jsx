import React from "react";
import DiningHero from "../../Component/DiningHero";
import BookTable from "../../Component/BookTable";
import Footer from "../../Component/Footer";
import Testimonial from "../../Component/Testimonial";
const Dining = () => {
  return (
    <div className="space-y-4">
      <DiningHero />
      <div className="p-2  w-full">
        <BookTable />
        <Testimonial />
      </div>
      <Footer />
    </div>
  );
};

export default Dining;
