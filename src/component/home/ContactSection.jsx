import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="container mx-auto px-4 py-16" data-aos="fade-up">
      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <div className="space-y-6">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Contact Us
          </span>
          <h2 className="text-4xl font-bold">
            Need help? We're here to support you.
          </h2>
          <p className="text-gray-600 max-w-xl">
            Ask a question, track your order, or get product advice from our friendly customer service team. We respond quickly and are happy to help.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <Mail size={24} className="text-blue-600" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-600">support@techshop.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <Phone size={24} className="text-blue-600" />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-gray-600">(+855) 12 345 678</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <MapPin size={24} className="text-blue-600" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-gray-600">Phnom Penh, Cambodia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-slate-900 p-10 text-white shadow-xl">
          <h3 className="text-3xl font-bold mb-6">Send us a message</h3>
          <form className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-white/80">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-white/80">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-white/80">Message</label>
              <textarea
                rows="4"
                placeholder="How can we help you?"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>
            <button
              type="button"
              className="w-full rounded-2xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
