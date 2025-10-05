import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();



  return (

     <footer className="bg-black text-white py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h2 className="text-lg md:text-2xl font-bold mb-3 md:mb-4">CS — Ticket System</h2>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>
  )
}
