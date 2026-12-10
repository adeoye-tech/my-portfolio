
"use client";

import { useState } from "react";

export default function ContactSection() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    setIsSending(true);
    setStatus("");

    const formData = new FormData(form);

    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""
    );

    formData.append("subject", "New Portfolio Contact Message");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("Your message has been sent successfully!");
        form.reset();
      } else {
        setStatus(
          result.message || "Message could not be sent. Please try again."
        );
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus(
        "Message delivery could not be confirmed. Please check your email before retrying."
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-[#1d252d] px-6 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-center font-serif text-3xl font-bold sm:text-4xl">
          Contact <span className="text-[#f5a016]">Me</span>
        </h2>

        <p className="mb-10 text-center text-sm leading-7 text-gray-300 sm:text-base">
          Have a project, opportunity or just want to connect?
          I'd love to hear from you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-gray-200"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full rounded-md border border-white/10 bg-[#242424] px-4 py-3 text-sm text-white outline-none transition focus:border-[#f5a016]"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-200"
            >
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-md border border-white/10 bg-[#242424] px-4 py-3 text-sm text-white outline-none transition focus:border-[#f5a016]"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-gray-200"
            >
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Write your message..."
              required
              className="w-full resize-none rounded-md border border-white/10 bg-[#242424] px-4 py-3 text-sm text-white outline-none transition focus:border-[#f5a016]"
            />
          </div>

          <button
            type="submit"
            disabled={isSending}
            className="w-full rounded-md bg-[#f5a016] px-6 py-3 font-semibold text-white transition hover:bg-[#dc8b0b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p
              role="status"
              className="text-center text-sm text-[#f5a016]"
            >
              {status}
            </p>
          )}
        </form>

        <div className="mt-10 flex justify-center gap-7 text-sm">
          <a
            href="https://www.linkedin.com/in/adeoye-taiwo-77a63430b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 transition hover:text-[#f5a016]"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/adeoye-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 transition hover:text-[#f5a016]"
          >
            GitHub
          </a>

          <a
            href="mailto:adeoyetaiwo95@gmail.com"
            className="text-gray-300 transition hover:text-[#f5a016]"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
