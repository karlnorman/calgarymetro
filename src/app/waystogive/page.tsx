"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";

const bannerImages: string[] = [
  "/banner_hero_images/hero01.jpeg",
  "/banner_hero_images/hero02.jpeg",
  "/banner_hero_images/hero03.jpeg",
  "/banner_hero_images/hero04.jpeg",
  "/banner_hero_images/hero05.jpeg",
  "/banner_hero_images/hero06.jpeg",
  "/banner_hero_images/hero07.jpeg",
  "/banner_hero_images/hero08.jpeg",
  "/banner_hero_images/hero09.jpeg",
  "/banner_hero_images/hero10.jpeg",
  "/banner_hero_images/hero11.jpeg",
  "/banner_hero_images/hero12.jpeg",
  "/banner_hero_images/hero13.jpeg",
  "/banner_hero_images/hero14.jpg",
  "/banner_hero_images/hero15.jpg",
  "/banner_hero_images/hero16.jpg",
];

export default function WaysToGivePage() {
  const [bannerImage, setBannerImage] = useState<string>(bannerImages[0]);

  useEffect(() => {
    const changeImage = () => {
      const randomIndex = Math.floor(Math.random() * bannerImages.length);
      setBannerImage(bannerImages[randomIndex]);
    };
    changeImage();
    const interval = setInterval(changeImage, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-white">
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={bannerImage}
            alt="Church Banner"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <div className="absolute top-10 w-full">
            <Navbar />
          </div>
          <div className="holographic-card">
            <Image
              src="/pngegg2.png"
              alt="Church Logo"
              width={120}
              height={120}
              priority
            />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mt-6">Ways to Give</h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            Supporting God's work through faithful giving.
          </p>

          <button
            onClick={() => {
              const el = document.getElementById("gallery-section");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group mt-6"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 text-white group-hover:text-red-100 transition">
              Your Gift Changes Lives! ❤️‍🔥
            </span>
          </button>
        </div>
      </div>

      <div className="bg-white text-black py-16 px-4 max-w-5xl mx-auto space-y-20">
        {/* AdventistGiving */}
        <section>
          <h2 className="text-2xl font-bold mb-4">AdventistGiving</h2>
          <p className="mb-4">
            AdventistGiving allows you to return your Tithe and Offerings online
            while you are on a long business trip, on vacation, or even if you
            are unable to attend church. Visit AdventistGiving.ca to get
            started.
          </p>
          <a
            href="https://adventistgiving.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-800"
          >
            Visit AdventistGiving.ca
          </a>
        </section>

        {/* Interac e-Transfer */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Interac e-Transfers</h2>
          <p className="mb-4">
            Interac e-Transfer is a convenient way to return your Tithe and
            Offerings online without the need for a credit card. All that is
            required is access to online or mobile banking through a
            participating financial institution.
          </p>
          <p>
            Send to Email:{" "}
            <strong>etransfer@calgarymetrofilipinoadventist.ca</strong>
          </p>
          <p className="mb-4">
            In the Interac e-Transfer <strong>message box</strong>, please
            specify what the donation is for.
          </p>
          <p className="italic text-sm mb-6">
            This registration is required to issue a tax receipt and ensure
            proper fund allocation.
          </p>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = {
                firstName: form.firstName.value,
                lastName: form.lastName.value,
                address: form.address.value,
                city: form.city.value,
                province: form.province.value,
                postalCode: form.postalCode.value,
                phone: form.phone.value,
                email: form.email.value,
              };
              const res = await fetch("/api/etransfer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
              });
              if (res.ok) {
                alert("Thank you! Your registration was received.");
                form.reset();
              } else {
                alert("Submission failed. Please try again.");
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              name="firstName"
              required
              placeholder="First Name"
              className="border p-2 rounded"
            />
            <input
              name="lastName"
              required
              placeholder="Last Name"
              className="border p-2 rounded"
            />
            <input
              name="address"
              required
              placeholder="Address"
              className="border p-2 rounded md:col-span-2"
            />
            <input
              name="city"
              required
              placeholder="City"
              className="border p-2 rounded"
            />
            <input
              name="province"
              required
              placeholder="Province"
              className="border p-2 rounded"
            />
            <input
              name="postalCode"
              required
              placeholder="Postal Code"
              className="border p-2 rounded"
            />
            <input
              name="phone"
              required
              placeholder="Phone"
              className="border p-2 rounded"
            />
            <input
              name="email"
              required
              type="email"
              placeholder="Email"
              className="border p-2 rounded md:col-span-2"
            />
            <button
              type="submit"
              className="bg-yellow-600 text-white py-2 rounded-md mt-4 md:col-span-2"
            >
              Submit Registration
            </button>
          </form>
        </section>

        {/* Cheque & Mail */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            Cheque, Money Order or Bank Draft
          </h2>
          <p className="mb-4">
            You can also donate via cheque, money order, or bank draft. Please
            be sure to indicate how you wish to designate your Tithe and
            Offerings.
          </p>
          <p>
            Our mailing address is listed on the{" "}
            <a href="/contact" className="underline text-blue-600">
              Contact Us
            </a>{" "}
            page.
          </p>
        </section>

        <div className="text-sm text-center pt-10">
          For more information, email{" "}
          <a
            href="mailto:treasurer@calgarymetrofilipinoadventist.ca"
            className="text-blue-700 underline"
          >
            treasurer@calgarymetrofilipinoadventist.ca
          </a>
        </div>
      </div>
    </div>
  );
}
