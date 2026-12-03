import React from "react";
import Header from "@/app/layout/Header";
import Cards from "@/components/ui/Cards";
import Filter from "@/components/ui/Filter";
import Footer from "@/app/layout/Footer";

const page = () => {
  return (
    <div>
      <Header />
      <Filter />
      <Cards />
      <Footer />
    </div>
  );
};

export default page;
