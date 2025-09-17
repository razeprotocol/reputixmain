import React from "react";
import SearchBar from "../../components/home/SearchBar";
import HeaderProfile from "../../components/home/HeaderProfile";
import Pills from "../../components/home/Pills";
import FeaturedCard from "../../components/home/FeaturedCard";
import PopularGrid from "../../components/home/PopularGrid";

export const HomeScreen = () => {
  return (
    <div className="relative pt-6 min-h-screen">
      {/* Left purple gradient accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse_at_top_right,rgba(173,216,230,0.11),transparent_50%)]" />
      {/* Top blue gradient */}
      <div
        className="absolute bottom-0 left-0 w-full h-[30%]
       bg-gradient-to-b from-blue-400/10 to-transparent pointer-events-none"
      />

      <HeaderProfile />
      <SearchBar />
      <Pills />
      {/* <FeaturedCard /> */}
      <PopularGrid />
    </div>
  );
};

export default HomeScreen;
