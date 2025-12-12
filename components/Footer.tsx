import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-nmims-white border-t border-nmims-red py-8 mt-auto">
      <div className="container mx-auto text-center">
        <h3 className="text-xl font-bold text-nmims-red mb-2">NMIMS Leave Portal</h3>
        <p className="text-nmims-black mb-1">© 2025 All Rights Reserved</p>
        <p className="text-nmims-black">
          Made by <span className="font-bold text-nmims-red text-lg">Arav-Arnav</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;