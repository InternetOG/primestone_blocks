import React from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  blockType: "6-inch blocks",
  quantity: "",
  location: "",
  message: "",
};

const Enquiry = ({ FaArrowRight }) => {
  const [formData, setFormData] = React.useState(initialFormData);
  const [isLoading, setIsLoading] = React.useState(false);
  const [submissionStatus, setSubmissionStatus] = React.useState("");
  const isSubmittingRef = React.useRef(false);

  const fieldClassName = "mt-2 min-h-12 w-full border border-[#d9d0c5] bg-white px-4 py-3 text-sm text-[#030f27] outline-none transition placeholder:text-[#7b818a] focus:border-[#c97d5a] focus:ring-2 focus:ring-[#c97d5a]/20";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSubmissionStatus("");
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    const allowedBlocks = [
      "6-inch blocks",
      "9-inch blocks",
      "Both / not sure yet",
    ];

    const blockType = allowedBlocks.includes(formData.blockType)
      ? formData.blockType
      : "Not specified";

    const sanitizeEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email) ? email : "";
    };

    const TemplateParams = {
      name: formData.name.trim().replace(/[<>]/g, ""),
      email: sanitizeEmail(formData.email.trim()),
      phone:
        formData.phone.replace(/[^\d+\-\s()]/g, "").trim() || "Not provided",
      blockType: blockType,
      quantity: formData.quantity.trim() || "Not specified",
      location:
        formData.location.trim().replace(/[<>]/g, "") || "Not specified",
      message: formData.message.trim(),
    };

    if (
      TemplateParams.email === "" ||
      TemplateParams.name === "" ||
      TemplateParams.message === ""
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    isSubmittingRef.current = true;
    setIsLoading(true);
    setSubmissionStatus("Sending your enquiry...");
    try {
      const response = await emailjs.send(
        "service_ft7dopv",
        "template_x40xulo",
        TemplateParams,
        "lvIdyCvUDjlkwbnOe",
      );

      if (response.status !== 200) {
        throw new Error(`Unexpected EmailJS response status: ${response.status}`);
      }

      toast.success("Enquiry sent successfully!");
      setSubmissionStatus("Enquiry sent successfully.");
      setFormData(initialFormData);
    } catch (err) {
      console.error("Failed to send enquiry:", err);
      setSubmissionStatus(
        "We couldn't send your enquiry. Your details are still here; please try again.",
      );
      toast.error(
        "We couldn't send your enquiry. Your details are still here; please try again.",
      );
    } finally {
      isSubmittingRef.current = false;
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-5 shadow-lg shadow-[#030f27]/5 sm:p-8 lg:p-10">
      <h2 className="font-[Montserrat] text-2xl font-bold text-[#030f27] sm:text-3xl">
        Send a project enquiry
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#59616b]">
        Share what you’re looking for and we’ll be better prepared to help.
      </p>

      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="text-sm font-semibold text-[#030f27]"
            >
              Your name <span className="text-[#a96548]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              type="text"
              autoComplete="name"
              placeholder="Name"
              className={fieldClassName}
              maxLength={100}
              required
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="text-sm font-semibold text-[#030f27]"
            >
              Email address <span className="text-[#a96548]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={fieldClassName}
              maxLength={254}
              required
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="text-sm font-semibold text-[#030f27]"
            >
              Phone number
            </label>
            <input
              id="contact-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel"
              autoComplete="tel"
              placeholder="(+234)"
              className={fieldClassName}
              maxLength={32}
            />
          </div>
          <div>
            <label
              htmlFor="contact-block-type"
              className="text-sm font-semibold text-[#030f27]"
            >
              Block type <span className="text-[#a96548]">*</span>
            </label>
            <select
              id="contact-block-type"
              name="blockType"
              value={formData.blockType}
              onChange={handleChange}
              autoComplete="block-type"
              placeholder="Select a block type"
              className={fieldClassName}
              required
            >
              <option value="" disabled>
                Select a block type
              </option>
              <option>6-inch blocks</option>
              <option>9-inch blocks</option>
              <option>Both / not sure yet</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-quantity"
              className="text-sm font-semibold text-[#030f27]"
            >
              Estimated quantity
            </label>
            <input
              id="contact-quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              type="text"
              inputMode="numeric"
              placeholder="e.g. 500 blocks"
              className={fieldClassName}
              maxLength={80}
            />
          </div>
          <div>
            <label
              htmlFor="contact-location"
              className="text-sm font-semibold text-[#030f27]"
            >
              Delivery location
            </label>
            <input
              id="contact-location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              type="text"
              autoComplete="address-level2"
              placeholder="Area or site address"
              className={fieldClassName}
              maxLength={160}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="text-sm font-semibold text-[#030f27]"
          >
            Tell us about your project <span className="text-[#a96548]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            placeholder="What would you like help with?"
            className={`${fieldClassName} resize-y`}
            maxLength={2000}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#c97d5a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#b76f4e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c97d5a] disabled:cursor-not-allowed disabled:bg-[#c97d5a]/50"
        >
          {isLoading ? "Sending..." : "Send enquiry"} <FaArrowRight aria-hidden="true" />
        </button>
        <p
          className="text-xs leading-5 text-[#737983]"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {submissionStatus ||
            "Your enquiry will be sent directly to our team through this form."}
        </p>
      </form>
    </div>
  );
};

export default Enquiry;
