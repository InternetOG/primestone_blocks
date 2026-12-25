import { useEffect, useRef, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { toast } from "sonner";

const Subcribe = () => {
  const [state, handleSubmit] = useForm("mdegevld");
  const [emailError, setEmailError] = useState("");
  const emailInputRef = useRef(null);

  useEffect(() => {
    if (state.succeeded) {
      toast.success("Thanks for subscribing to the PrimeStone newsletter.");
    }
  }, [state.succeeded]);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    setEmailError("");

    const emailInput = emailInputRef.current;
    if (!emailInput || state.submitting || state.succeeded) {
      return;
    }

    const email = emailInput.value.trim();
    emailInput.value = email;

    if (!email || email.length > 254 || !emailInput.checkValidity()) {
      setEmailError("Enter a valid email address to subscribe.");
      emailInput.focus();
      emailInput.reportValidity();
      return;
    }

    handleSubmit(event);
  };

  const handleEmailChange = () => {
    if (emailError) {
      setEmailError("");
    }
  };

  return (
    <div className="grid w-full justify-between gap-8 bg-white/4 p-6 shadow-xl shadow-black/20 md:flex">
      <div>
        <p className="font-['Montserrat'] text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          PRIMESTONE <span className="text-[#e87844]">BLOCKS</span>
        </p>
        <p className="mt-2 font-['Poppins'] text-sm text-[#e0e0da]">
          Building a solid future brick by brick
        </p>
      </div>

      <div className="bg-[#f5f0e8] p-6 text-[#030f27] shadow-xl shadow-black/20 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a96548]">
          The PrimeStone newsletter
        </p>
        <h2 className="mt-2 font-['Montserrat'] text-2xl font-bold text-[#030f27] sm:text-3xl">
          Good things are building.
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[#59616b]">
          Get occasional product news, practical building updates, and a closer
          look at what is happening at PrimeStone.
        </p>

        {state.succeeded ? (
          <p
            className="mt-5 border border-green-800/20 bg-green-50 p-4 text-sm leading-6 text-green-900"
            role="status"
          >
            Thanks for joining us. Your subscription has been received.
          </p>
        ) : (
          <form
            className="mt-5 w-full"
            onSubmit={handleNewsletterSubmit}
            noValidate
          >
            <label
              htmlFor="newsletter-email"
              className="mb-2 block text-sm font-semibold text-[#030f27]"
            >
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-0 sm:border sm:border-[#030f27]/15 sm:bg-white sm:p-1.5">
              <input
                ref={emailInputRef}
                type="email"
                id="newsletter-email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck="false"
                maxLength={254}
                required
                aria-invalid={Boolean(emailError)}
                aria-describedby={
                  emailError ? "newsletter-email-error" : "newsletter-form-status"
                }
                onChange={handleEmailChange}
                className="min-h-12 w-full border border-[#030f27]/20 bg-white px-4 text-sm text-[#030f27] placeholder:text-[#59616b]/70 focus:border-[#e87844] focus:outline-none focus:ring-2 focus:ring-[#e87844]/25 sm:border-0 sm:bg-transparent"
              />
              <button
                type="submit"
                disabled={state.submitting || state.succeeded}
                className="inline-flex min-h-12 shrink-0 items-center justify-center bg-[#e87844] px-6 text-sm font-bold text-white transition-colors hover:bg-[#c96537] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87844] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {state.submitting ? "Subscribing…" : "Subscribe"}
                <span className="ml-3" aria-hidden="true">
                  &rarr;
                </span>
              </button>
            </div>

            {emailError && (
              <p
                id="newsletter-email-error"
                className="mt-2 text-sm text-red-800"
                role="alert"
              >
                {emailError}
              </p>
            )}
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
            {state.errors && (
              <p
                className="mt-2 text-sm text-red-800"
                role="alert"
                aria-live="polite"
              >
                We couldn’t complete your subscription. Please check the email
                address or try again shortly.
              </p>
            )}
            <p
              id="newsletter-form-status"
              className="mt-2 text-xs leading-5 text-[#59616b]"
              role="status"
              aria-live="polite"
            >
              {state.submitting
                ? "Submitting your subscription…"
                : "We’ll only use your email for occasional PrimeStone updates."}
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Subcribe;
