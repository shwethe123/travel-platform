// src/components/layout/Footer.tsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-8 py-12">
        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:underline">Help Center</a></li>
            <li><a href="#" className="hover:underline">Cancellation options</a></li>
            <li><a href="#" className="hover:underline">Safety information</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Community</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:underline">Community Forum</a></li>
            <li><a href="#" className="hover:underline">Hosting events</a></li>
            <li><a href="#" className="hover:underline">Join a group</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">About</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:underline">Newsroom</a></li>
            <li><a href="#" className="hover:underline">Learn about new features</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
          </ul>
        </div>
      </div>
      <div className="bg-gray-200 py-4 px-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} TravelGo, Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;