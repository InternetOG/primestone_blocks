import React from "react";
import { FaArrowRight, FaLocationDot, FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Enquiry from "../components/Enquiry";

const contactDetails = [
  {
    label: "Call us",
    value: "(+234) 815 354 4441",
    href: "tel:+2348153544441",
    icon: FaPhone,
  },
  {
    label: "Mobile",
    value: "(+234) 912 815 9045",
    href: "tel:+2349128159045",
    icon: FaPhone,
  },
  {
    label: "Email us",
    value: "primestoneblocks@gmail.com",
    href: "mailto:primestoneblocks@gmail.com",
    icon: MdEmail,
  },
];

const Contact = () => {

  return (
    <div className="bg-[#f5f0e8]">
      <section className="bg-[#030f27] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d69a7f]">
            Contact Primestone
          </p>
          <h1 className="mt-3 max-w-3xl font-[Montserrat] text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
            Let’s talk about your project.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Ask us about 6-inch or 9-inch blocks, quantities, and delivery to
            your site. We’re here to help you plan your order.
          </p>
        </div>
      </section>

      <section
        aria-label="Contact details and project enquiry form"
        className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:px-8 lg:py-20"
      >
        <aside>
          <h2 className="font-[Montserrat] text-2xl font-bold text-[#030f27] sm:text-3xl">
            Get in touch
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#59616b] sm:text-base">
            Reach out directly, or send us a few details about what you need
            using the enquiry form.
          </p>

          <div className="mt-7 space-y-3">
            {contactDetails.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 border border-[#ded7ce] bg-white p-4 transition-colors hover:border-[#c97d5a]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#f5f0e8] text-[#a96548]">
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#737983]">
                    {label}
                  </span>
                  <span className="mt-1 block break-all text-sm font-semibold text-[#030f27] sm:text-base">
                    {value}
                  </span>
                </span>
              </a>
            ))}

            <div className="flex items-center gap-4 border border-[#ded7ce] bg-white p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#f5f0e8] text-[#a96548]">
                <FaLocationDot aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#737983]">
                  Find us
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#030f27] sm:text-base">
                  Lekki, Lagos, Nigeria
                </span>
              </span>
            </div>
          </div>
        </aside>
        {/* Enquiry Form */}
        <Enquiry FaArrowRight={FaArrowRight}/>
      </section>

      <section
        aria-labelledby="map-heading"
        className="bg-white py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a96548]">
                Location
              </p>
              <h2
                id="map-heading"
                className="mt-2 font-[Montserrat] text-2xl font-bold text-[#030f27] sm:text-3xl"
              >
                Find us on the map
              </h2>
            </div>
            {/* <p className="max-w-lg text-sm leading-6 text-[#737983]">
              Temporary map preview: Epe, Lagos. Replace this with the
              confirmed business address before publishing.
            </p> */}
          </div>

          <div className="aspect-16/7 min-h-72 overflow-hidden bg-[#e5ddd2] max-md:w-[calc(100vw-2rem)]">
            <iframe
              title="Google Maps preview of Epe, Lagos"
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3964.851902867175!2d4.095913074992032!3d6.413068993577794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMjQnNDcuMSJOIDTCsDA1JzU0LjYiRQ!5e0!3m2!1sen!2sng!4v1794833155553!5m2!1sen!2sng"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
