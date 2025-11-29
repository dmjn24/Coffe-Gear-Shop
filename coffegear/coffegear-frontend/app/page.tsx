"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Deals from "@/components/homepage/Deals";
import RenewalProcess from "@/components/homepage/RenewalProcess";
import BestSellers from "@/components/products/BestSellers";

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />
      <Deals />
      <BestSellers />
      <RenewalProcess />
      <Footer />
    </>
  );
}