"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ContactForm from "./ContactForm";
import { personalInfo } from "@/data/personalInfo";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { HiMail, HiLocationMarker } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const socialLinks = [
  { icon: FaGithub, href: personalInfo.social.github, label: "GitHub" },
  { icon: FaLinkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
  { icon: FaTwitter, href: personalInfo.social.twitter, label: "Twitter" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-100px"
  });

  return (
    <section id="contact" className="py-20 md:py-32 bg-zinc-50 dark:bg-zinc-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-accent font-mono text-sm">04. Contact</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Get In Touch
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Have a project in mind or just want to say hello? Feel free to reach
              out. I&apos;m always open to discussing new opportunities and ideas.
            </p>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mt-4" />
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <motion.div
              variants={fadeInUp}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h3 className="text-xl font-bold mb-6">Let&apos;s talk!</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-8">
                  I&apos;m currently looking for new opportunities. Whether you have a
                  question or just want to say hi, my inbox is always open!
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-accent hover:shadow-md transition-all group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <HiMail className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Email me at</p>
                    <p className="font-medium group-hover:text-accent transition-colors">
                      {personalInfo.email}
                    </p>
                  </div>
                </motion.a>

                <motion.div
                  className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <HiLocationMarker className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Based in</p>
                    <p className="font-medium">{personalInfo.location}</p>
                  </div>
                </motion.div>
              </div>

              {/* Social Links */}
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Find me on</p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-accent hover:border-accent hover:shadow-md transition-all"
                      whileHover={{ y: -3 }}
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={fadeInUp}
              className="lg:col-span-3 bg-white dark:bg-zinc-800 rounded-2xl p-8 border border-zinc-200 dark:border-zinc-700 shadow-sm"
            >
              <h3 className="text-xl font-bold mb-6">Send me a message</h3>
              <ContactForm />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
