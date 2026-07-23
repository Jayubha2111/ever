"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";

interface FormField {
  name: string;
  type: string;
  placeholder: string;
  required: boolean;
}

interface ContactInfoItem {
  label: string;
  value: string | string[];
  icon?: StaticImageData;
}

interface MapData {
  embedUrl: string;
}

interface ContactUsPageProps {
  data: {
    title: string;
    description: string;
    formFields: FormField[];
    buttontxt: string;

    ContactInfo: {
      phone: ContactInfoItem;
      address: ContactInfoItem;
      email: ContactInfoItem;
    };

    map: MapData;
  };
}

export default function ContactUsPage({ data }: ContactUsPageProps) {
  const { title, description, formFields, buttontxt, ContactInfo, map } = data;

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      mobile: String(formData.get("mobile") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        setMessage("Message sent successfully!");
        form.reset();
      } else {
        setMessage("Error: " + JSON.stringify(result.errors || result.error));
      }
    } catch {
      setMessage("Network Error! Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="mt-24">
      {/* TOP SECTION */}
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* LEFT — FORM */}
        <div className="flex-1">
          <h2 className="text-5xl font-bold text-[#279977]">{title}</h2>
          <p className="text-[#6f6f6f] mt-3">{description}</p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-4 w-full max-w-[500px]"
          >
            {formFields.map((field) => (
              <div key={field.name}>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full border border-gray-300 p-4 rounded-md h-32 focus:outline-none"
                  />
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full border border-gray-300 p-4 rounded-md focus:outline-none"
                  />
                )}
              </div>
            ))}

            <button
              type="submit"
              className="w-full bg-[#279977] text-white py-3 rounded-md text-lg font-semibold hover:bg-[#1f7d62] transition"
            >
              {loading ? "Sending..." : buttontxt}
            </button>

            {message && (
              <p className="pt-2 text-green-600 font-medium">{message}</p>
            )}
          </form>
        </div>

        {/* RIGHT — CONTACT INFO */}
        <div className="flex-1 space-y-15 md:mt-30">

          {/* PHONE */}
          <div className="flex gap-4 items-start">
            {ContactInfo.phone.icon && (
              <Image
                src={ContactInfo.phone.icon}
                alt="phone"
                width={30}
                height={30}
              />
            )}
            <div>
              <p className="text-[#279977] font-semibold text-lg">
                {ContactInfo.phone.label}
              </p>
              <p className="text-[#289976] mt-1">{ContactInfo.phone.value}</p>
            </div>
          </div>

          {/* ADDRESS */}
          <div className="flex gap-4 items-start">
            {ContactInfo.address.icon && (
              <Image
                src={ContactInfo.address.icon}
                alt="address"
                width={30}
                height={30}
                className="mt-1"
              />
            )}
            <div>
              <p className="text-[#289976] font-semibold text-lg">
                {ContactInfo.address.label}
              </p>

              <div className="text-[#289976] leading-6 mt-1">
                {Array.isArray(ContactInfo.address.value)
                  ? ContactInfo.address.value.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))
                  : ContactInfo.address.value}
              </div>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex gap-4 items-start">
            {ContactInfo.email.icon && (
              <Image
                src={ContactInfo.email.icon}
                alt="email"
                width={30}
                height={30}
                className="mt-1"
              />
            )}
            <div>
              <p className="text-[#279977] font-semibold text-lg">
                {ContactInfo.email.label}
              </p>

              <div className="text-[#289976] mt-1 leading-6">
                {Array.isArray(ContactInfo.email.value)
                  ? ContactInfo.email.value.map((mail, i) => (
                      <p key={i}>{mail}</p>
                    ))
                  : ContactInfo.email.value}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ⭐ MAP — CLICK OPENS YOUR LOCATION ⭐ */}
      <div className="mt-16 w-full relative">

        {/* TRANSPARENT CLICKABLE OVERLAY */}
        <a
          href="https://www.google.com/maps/place/Shilp+Group/@23.0152084,72.5293467,17z/data=!3m1!4b1!4m6!3m5!1s0x395e84d77ec65d49:0x981f0105922fa5b3!8m2!3d23.0152035!4d72.5319216!16s%2Fg%2F11gdknh10k"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10"
        ></a>

        {/* REAL MAP (NON-INTERACTIVE) */}
        <iframe
          src={map.embedUrl}
          className="w-full h-[500px] rounded-md pointer-events-none"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
