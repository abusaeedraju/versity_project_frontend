"use client";

import logo from "@/assets/images/logo.png";
import { useSubscribeNewsLetterMutation } from "@/redux/features/auth/authApi";
import { handleAsyncWithToast } from "@/utils/handleAsyncWithToast";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaSnapchatGhost,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaThreads, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribe] = useSubscribeNewsLetterMutation();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await handleAsyncWithToast(async () => {
      return subscribe({ email });
    }, "Subscribing to newsletter...");
    if (res?.data?.success) {
      setEmail("");
    }
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" as const },
    }),
  };

  return (
    <footer className="bg-white py-16 px-4 border-t border-gray-100">
      <div className="container mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div
            variants={columnVariants}
            custom={0}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <img
                src={logo.src}
                alt="Logo"
                className="h-auto md:h-[150px] w-[300px]"
              />
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              At TeeCraft Dev we believe every tee tells a story. Whether you're
              designing a custom masterpiece or shopping our curated
              collections, we're here to bring your creative vision to life.
            </p>
          </motion.div>

          {/* Information */}
          <motion.div variants={columnVariants} custom={1}>
            <h3 className="font-semibold text-gray-900 mb-4">Information</h3>
            <ul className="space-y-3">
              {[
                { title: "About Us", link: "/about" },
                { title: "Our Blogs", link: "/blog" },
                // { title: "Privacy Policy", link: "/privacy-policy" },
                { title: "Contact Us", link: "/contact" },
                { title: "FAQ", link: "/#faq" },
                { title: "Stay Connected", link: "/stay-connected" },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.link}
                    className="text-gray-600 hover:text-blue-500 text-sm transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Useful Links */}
          <motion.div variants={columnVariants} custom={2}>
            <h3 className="font-semibold text-gray-900 mb-4">Useful Links</h3>
            <ul className="space-y-3">
              {[
                { title: "My Account", link: "/user/edit-profile" },
                { title: "Browse Shop", link: "/shop" },
                { title: "Your Cart", link: "/cart" },
                { title: "Support", link: "/contact" },
                { title: "Testimonial", link: "/testimonials" },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item?.link}
                    className="text-gray-600 hover:text-blue-500 text-sm transition-colors"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Get In Touch & Newsletter */}
          <motion.div
            variants={columnVariants}
            custom={3}
            className="lg:col-span-1"
          >
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Get In Touch</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <Link href={`https://wa.me/13459293555`} target="_blank">
                  <div className="flex items-center">
                    <span className="text-green-500 mr-2">📱</span>+88 01581-473500
                  </div>
                </Link>
                <div>
                  <span className="text-green-500 mr-1">📧</span>{" "}
                  <a href="https://mail.google.com/" target="_blank" >tech@holic.com</a>
                </div>
                <div>
                  Tech@holic
                  <br /> Dhaka, Bangladesh
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Newsletter</h3>
              <p className="text-sm text-gray-600 mb-4">
                Subscribe our newsletter
              </p>
              <form onSubmit={handleSubmit} className="space-y-3">
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  required
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-core-gradient text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300"
                >
                  Subscribe
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            © 2025 Tech@holic All rights reserved.
          </p>

          <div className="flex space-x-4">
            {[
              { icon: FaFacebookF, url: "https://www.facebook.com" },
              { icon: FaInstagram, url: "https://www.instagram.com" },
              { icon: FaTiktok, url: "https://www.tiktok.com" },
              { icon: FaYoutube, url: "https://www.youtube.com" },
              { icon: FaXTwitter, url: "https://www.x.com" },
              {
                icon: FaLinkedinIn,
                url: "https://www.linkedin.com/company",
              },
              {
                icon: FaPinterestP,
                url: "https://www.pinterest.com",
              },
              { icon: FaThreads, url: "https://www.threads.net" },
              {
                icon: FaSnapchatGhost,
                url: "https://www.snapchat.com/",
              },
            ].map((Icon, idx) => (
              <Link
                key={idx}
                href={Icon.url}
                target="_blank"
                // whileHover={{ scale: 1.2 }}
                className="text-gray-400 hover:text-blue-600 hover:scale-110 transform duration-500 transition-colors"
              >
                <Icon.icon size={18} />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
