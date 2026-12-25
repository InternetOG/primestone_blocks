import React from "react";
import { Link } from "react-router";

export const legalPolicies = [
  {
    heading: "Returns Policy",
    content: [
      "At PrimeStone Concrete & Blocks, we inspect all 6-inch and 9-inch blocks before dispatch. Because concrete blocks are heavy building materials, returns are handled under the following conditions.",
      "Customers or their site representatives must inspect and count all blocks upon delivery before signing the delivery note. If you receive the wrong block size, a short quantity, or blocks damaged in transit during our delivery, please notify us immediately at (+234) 815 354 4441 or primestoneblocks@gmail.com with photos taken before offloading is completed.",
      "Once blocks are offloaded, signed for, exposed to site weather, moved, or used in construction, they cannot be returned. Returns due to over-ordering or project changes are not accepted once blocks have left our yard, unless agreed upon in writing in advance (subject to restocking and return transport fees).",
    ],
  },
  {
    heading: "Refund Policy",
    content: [
      "Refunds apply strictly to approved cases verified by PrimeStone Concrete & Blocks. You may qualify for a refund or replacement if you paid for an order that we cannot fulfill, if you cancelled an order before production/dispatch began, or if we confirmed a delivery error or transit damage on arrival.",
      "For verified damaged or incorrect blocks, our primary remedy is to supply replacement blocks to your site at no extra cost. Orders cancelled at least 24 hours before scheduled dispatch are eligible for a full refund (minus any non-refundable bank charges). Orders already loaded or in transit are not eligible for a full refund.",
      "Delivery and offloading charges are non-refundable once a truck has been dispatched. Approved refunds are processed via bank transfer to the original paying account within 5 to 7 business days. To request a refund, email primestoneblocks@gmail.com with your receipt or payment reference.",
    ],
  },
  {
    heading: "Privacy Policy",
    content: [
      "PrimeStone Concrete & Blocks respects your privacy. This policy explains how we handle information submitted through our website contact form, newsletter, and direct enquiries.",
      "When you submit an enquiry or subscribe to our newsletter, we collect your name, email address, phone number, block type and quantity requirements, delivery location, and project notes. We use this information solely to respond to your enquiries, prepare quotes, coordinate deliveries to your site, and send occasional PrimeStone updates if you subscribed to our newsletter.",
      "We do not sell or rent your personal information. We only share your delivery address and phone number with our drivers or logistics partners when necessary to fulfill your order. We keep your details only as long as needed to serve your enquiry or comply with business recordkeeping.",
      "You may unsubscribe from our newsletter or request that we update or delete your contact details at any time by emailing primestoneblocks@gmail.com. For privacy questions, reach us at primestoneblocks@gmail.com or (+234) 815 354 4441.",
    ],
  },
  {
    heading: "Terms & Conditions",
    content: [
      'By using this website or placing an order with PrimeStone Concrete & Blocks ("PrimeStone", "we", "our"), you agree to the following terms. Submitting the project enquiry form does not constitute a binding contract; orders are confirmed only after we issue a quote and receive agreed payment.',
      "Prices for 6-inch and 9-inch blocks are quoted based on quantity and delivery location in Lagos and surrounding areas, and are subject to change before order confirmation due to raw material costs.",
      "Customers must ensure the delivery site is accessible for heavy delivery trucks and provide adequate space and personnel for offloading (unless offloading is explicitly included in your quote); extra waiting time or inaccessible site rerouting may attract additional charges. While we supply quality concrete blocks, PrimeStone is not responsible for structural defects caused by improper storage, handling, curing, or poor workmanship on your site after delivery.",
      "All text, branding, and content on this website belong to PrimeStone Concrete & Blocks and may not be copied without permission. These terms are governed by the laws of the Federal Republic of Nigeria.",
    ],
  },
];

const PolicyPage = ({ title, summary }) => {
  const policy = legalPolicies.find((item) => item.heading === title);
  if (!policy) return null;

  return (
    <section aria-labelledby="policy-heading" className="bg-[#f5f0e8]">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="space-y-5">
          <h1
            id="policy-heading"
            className="font-[Montserrat] text-4xl font-bold leading-tight text-[#030f27] sm:text-5xl"
          >
            {title}
          </h1>
          <p className="text-base leading-7 text-[#59616b]">{summary}</p>
        </div>
        <div className="mt-6 space-y-5 border-0">
          {policy.content.map((paragraph, index) => (
            <p key={index} className="text-base leading-8 text-[#59616b]">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-8">
          <p className="text-base leading-7 text-[#59616b]">
            For questions, contact{" "}
            <a
              href="mailto:primestoneblocks@gmail.com"
              className="font-semibold text-[#a96548]"
            >
              primestoneblocks
            </a>
            .
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#c97d5a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#b76f4e]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PolicyPage;
