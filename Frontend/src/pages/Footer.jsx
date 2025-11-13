import React from "react";
import { Clock, MapPin, Phone, Mail,  } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";


function Footer() {
  return (
    <footer className="bg-green-900 text-gray-800 "  style={{ backgroundImage: "url('/background.svg')" }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-gray text-2xl font-bold mb-4">Delicious</h3>
            <p className="text-gray-800 text-sm leading-relaxed">
              Experience authentic flavors and exceptional service in a warm, welcoming atmosphere.
            </p>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-black text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Opening Hours
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="text-black font-medium">11:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-black font-medium">10:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-black font-medium">10:00 AM - 9:00 PM</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-black text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex" />
                <span>123 Restaurant Street, Food City, FC 12345</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex" />
                <span>info@delicious.com</span>
              </div>
            </div>

            {/* Social Media */}
            
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          <p>&copy; 2025 Delicious Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;