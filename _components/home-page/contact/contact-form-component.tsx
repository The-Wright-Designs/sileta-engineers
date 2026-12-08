"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import classNames from "classnames";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { sendEmail } from "@/_actions/send-email-actions";
import ButtonType from "@/_components/ui/buttons/button-type";

const fieldStyles =
  "w-full rounded-xs bg-white p-3 text-grey font-light placeholder:italic placeholder:text-grey";

const ContactFormComponent = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [showEmailSubmitted, setShowEmailSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    if (showEmailSubmitted) {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [showEmailSubmitted]);

  return (
    <div
      className={classNames(
        "bg-teal flex flex-col gap-7 rounded-xs p-5 min-[900px]:p-7",
        {
          "h-[300px] justify-center min-[900px]:h-[400px]": showEmailSubmitted,
        },
      )}
    >
      <h3
        className={classNames("text-[24px] font-semibold text-white", {
          hidden: showEmailSubmitted,
        })}
      >
        Get In Touch
      </h3>
      {showEmailSubmitted ? (
        <p className="text-white text-[24px] text-center">
          Your email has been sent, we will be in touch soon.
        </p>
      ) : (
        <form
          className="flex flex-col gap-7"
          action={async (formData) => {
            setValues(Object.fromEntries(formData) as Record<string, string>);
            setError(null);

            if (!executeRecaptcha) {
              setError("Security verification unavailable. Please try again.");
              return;
            }

            try {
              const recaptchaToken = await executeRecaptcha("contact_form");
              formData.append("recaptchaToken", recaptchaToken);

              const result = await sendEmail(formData);

              if (result.success) {
                setShowEmailSubmitted(true);
              } else {
                setError(
                  result.error || "Failed to send message. Please try again.",
                );
              }
            } catch (err) {
              setError("An unexpected error occurred. Please try again.");
              console.error("Contact form error:", err);
            }
          }}
        >
          <input
            type="text"
            name="_honey"
            className="absolute -left-[9999px]"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-5">
            <label htmlFor="emailAddress" className="flex flex-col gap-3">
              <span className="font-normal text-white">Email: *</span>
              <input
                type="email"
                id="emailAddress"
                name="email"
                placeholder="Email address"
                className={fieldStyles}
                autoComplete="email"
                defaultValue={values.email}
                required
              />
            </label>
            <label htmlFor="phoneNumber" className="flex flex-col gap-3">
              <span className="font-normal text-white">Phone:</span>
              <input
                type="tel"
                id="phoneNumber"
                name="phone"
                placeholder="Phone number"
                className={fieldStyles}
                autoComplete="tel"
                defaultValue={values.phone}
              />
            </label>
            <label htmlFor="fullName" className="flex flex-col gap-3">
              <span className="font-normal text-white">Name: *</span>
              <input
                type="text"
                id="fullName"
                name="name"
                placeholder="Full name"
                className={fieldStyles}
                autoComplete="name"
                defaultValue={values.name}
                required
              />
            </label>
            <label htmlFor="message" className="flex flex-col gap-3">
              <span className="font-normal text-white">Message: *</span>
              <textarea
                id="message"
                name="message"
                placeholder="Type your message here..."
                className={classNames(fieldStyles, "h-[104px] resize-none")}
                defaultValue={values.message}
                required
              />
            </label>
          </div>
          {error && (
            <div className="rounded-xs bg-white p-3">
              <p className="text-[14px] font-bold text-red">{error}</p>
            </div>
          )}
          <div className="flex flex-col gap-4">
            <ButtonType
              type="submit"
              variant="navy"
              cssClasses="w-full min-[900px]:w-auto min-[900px]:self-start"
            >
              Submit
            </ButtonType>
            <p className="text-center text-[12px] text-white min-[900px]:text-left">
              This site is protected by reCAPTCHA and the Google{" "}
              <Link
                href="https://policies.google.com/privacy"
                target="_blank"
                className="text-white underline"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="https://policies.google.com/terms"
                target="_blank"
                className="text-white underline"
              >
                Terms of Service
              </Link>{" "}
              apply.
            </p>
          </div>
        </form>
      )}
    </div>
  );
};

export default ContactFormComponent;
