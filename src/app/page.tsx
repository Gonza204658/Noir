"use client";

import { useState } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Brands from "@/components/Brands";
import CartDrawer from "@/components/CartDrawer";
import Catalog from "@/components/Catalog";
import FavoritesDrawer from "@/components/FavoritesDrawer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div id="inicio" className="noir-page">
      <AnnouncementBar />

      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main>
        <Hero />
        <Brands />
        <Catalog
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      </main>

      <Footer />
      <CartDrawer />
      <FavoritesDrawer />
    </div>
  );
}
