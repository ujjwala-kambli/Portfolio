"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";

const GMAIL_REGEX = /^[a-zA-Z0-9]+([._%+-][a-zA-Z0-9]+)*@gmail\.com$/i;
const PHONE_CLEAN_REGEX = /^\+?\d+$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

function validateField(name, value) {
  const trimmed = value.trim();

  if (name === "firstName") {
    if (!trimmed) return "First name is required.";
    if (trimmed.length < 2) return "First name must be at least 2 characters.";
    return "";
  }

  if (name === "email") {
    if (!trimmed) return "Gmail address is required.";
    if (!GMAIL_REGEX.test(trimmed)) {
      return "Please enter a valid @gmail.com address (e.g. name@gmail.com).";
    }
    return "";
  }

  if (name === "phone") {
    if (!trimmed) return "Phone number is required.";
    const compact = trimmed.replace(/[\s\-()]/g, "");
    if (!PHONE_CLEAN_REGEX.test(compact)) {
      return "Phone number can only contain digits (or +91 prefix).";
    }

    let localDigits = compact;
    if (compact.startsWith("+91")) {
      localDigits = compact.slice(3);
      if (!INDIAN_MOBILE_REGEX.test(localDigits)) {
        return "Enter a valid 10-digit mobile number after +91 (starts with 6-9).";
      }
    } else if (compact.startsWith("+")) {
      const intlDigits = compact.slice(1);
      if (intlDigits.length < 10 || intlDigits.length > 15) {
        return "Enter a valid international phone number (10 to 15 digits).";
      }
      if (/^(\d)\1+$/.test(intlDigits)) {
        return "Please enter a genuine phone number.";
      }
      return "";
    } else {
      if (compact.length === 12 && compact.startsWith("91")) {
        localDigits = compact.slice(2);
      } else if (compact.length === 11 && compact.startsWith("0")) {
        localDigits = compact.slice(1);
      }
      if (!INDIAN_MOBILE_REGEX.test(localDigits)) {
        return "Please enter a valid 10-digit phone number (starts with 6-9).";
      }
    }

    if (/^(\d)\1{9}$/.test(localDigits)) {
      return "Please enter a genuine phone number.";
    }
    return "";
  }

  if (name === "message") {
    if (!trimmed) return "Message is required.";
    return "";
  }

  return "";
}

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [buttonText, setButtonText] = useState("Send");
  const [status, setStatus] = useState({ success: null, message: "" });

  const handleChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === "phone") {
      // Allow digits, spaces, hyphens, and only a single leading +
      const hasLeadingPlus = value.trimStart().startsWith("+");
      value = (hasLeadingPlus ? "+" : "") + value.replace(/[^\d\s-]/g, "");
    }

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (status.message) {
      setStatus({ success: null, message: "" });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === "lastName") return;
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const newErrors = {
      firstName: validateField("firstName", formData.firstName),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
      message: validateField("message", formData.message),
    };
    setErrors(newErrors);

    const firstError = Object.values(newErrors).find(Boolean);
    if (firstError) {
      setStatus({
        success: false,
        message: firstError,
      });
      return;
    }

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() || "service_73vuzne";
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() || "template_5i4j9oq";
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() || "szvMndFD_Z0OQLC7X";

    setIsSending(true);
    setButtonText("Sending...");
    setStatus({ success: null, message: "" });

    const fullName =
      `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            name: fullName,
            from_name: `${fullName} (Portfolio)`,
            first_name: formData.firstName.trim(),
            last_name: formData.lastName.trim(),
            email: formData.email.trim(),
            from_email: formData.email.trim(),
            reply_to: formData.email.trim(),
            phone: formData.phone.trim(),
            title: `Portfolio Inquiry from ${fullName}`,
            subject: `Portfolio Inquiry from ${fullName}`,
            site_name: "Ujjwala Kambli Portfolio",
            message: formData.message.trim(),
            to_email: "ujjwalakambli49@gmail.com",
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "EmailJS request failed");
      }

      setButtonText("Sent!");
      setStatus({
        success: true,
        message: "Thank you! Your message has been sent directly to my email.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
      setErrors({});
      setTimeout(() => setButtonText("Send"), 4000);
    } catch (err) {
      setButtonText("Send");
      setStatus({
        success: false,
        message:
          "Could not send message right now. Please try again or email ujjwalakambli49@gmail.com.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-preeti-section">
      <div className="contact-preeti-container">
        {/* Section Heading matching user's exact uploaded image */}
        <motion.div
          className="contact-preeti-title-wrap"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="contact-preeti-heading">Get In Touch</h2>
        </motion.div>

        {/* 2-Column Content: Left = Girl Illustration, Right = Form */}
        <div className="contact-preeti-layout">
          {/* Left Column: IT Girl illustration at laptop */}
          <motion.div
            className="contact-preeti-illustration-box"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="illustration-glow-ring" />
            <img
              src="/contact-girl-3d.png"
              alt="Get In Touch - Ujjwala Kambli"
              className="contact-preeti-girl-img"
            />
          </motion.div>

          {/* Right Column: Clean Form Matching Exact Screenshot */}
          <motion.div
            className="contact-preeti-form-box"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} noValidate className="preeti-form-grid">
              {/* Row 1: First Name | Last Name */}
              <div className="preeti-form-row">
                <div className="preeti-input-wrap">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="First Name *"
                    className={`preeti-input-field ${errors.firstName ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.firstName)}
                    required
                  />
                  {errors.firstName && (
                    <span className="preeti-field-error">{errors.firstName}</span>
                  )}
                </div>
                <div className="preeti-input-wrap">
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className="preeti-input-field"
                  />
                </div>
              </div>

              {/* Row 2: Email Address | Phone No. */}
              <div className="preeti-form-row">
                <div className="preeti-input-wrap">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Gmail Address *"
                    className={`preeti-input-field ${errors.email ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {errors.email && (
                    <span className="preeti-field-error">{errors.email}</span>
                  )}
                </div>
                <div className="preeti-input-wrap">
                  <input
                    type="tel"
                    inputMode="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={15}
                    placeholder="Phone No. (10 digits) *"
                    className={`preeti-input-field ${errors.phone ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.phone)}
                    required
                  />
                  {errors.phone && (
                    <span className="preeti-field-error">{errors.phone}</span>
                  )}
                </div>
              </div>

              {/* Row 3: Message Textarea */}
              <div className="preeti-input-wrap full-width">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows="6"
                  placeholder="Message *"
                  className={`preeti-textarea-field ${errors.message ? "has-error" : ""}`}
                  aria-invalid={Boolean(errors.message)}
                  required
                ></textarea>
                {errors.message && (
                  <span className="preeti-field-error">{errors.message}</span>
                )}
              </div>

              {/* Status Alert if any */}
              {status.message && (
                <div
                  className={`preeti-status-alert ${status.success ? "success" : "error"}`}
                >
                  {status.success ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <AlertCircle size={16} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Row 4: Send Button on the left */}
              <div className="preeti-btn-row">
                <motion.button
                  type="submit"
                  disabled={isSending}
                  className="preeti-send-btn"
                  whileHover={!isSending ? { scale: 1.03, y: -2 } : undefined}
                  whileTap={!isSending ? { scale: 0.97 } : undefined}
                >
                  <span>{buttonText}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
