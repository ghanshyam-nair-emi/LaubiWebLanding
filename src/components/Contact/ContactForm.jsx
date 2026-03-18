import React, { useState } from "react";
import emailjs from "emailjs-com";
import { Link } from "react-router-dom";
import logo from "../../images/laubi_transparent.png";

// ─── EmailJS config ────────────────────────────────────────────────────────────
// Set these three values in your .env file as:
//   REACT_APP_EMAILJS_SERVICE_ID
//   REACT_APP_EMAILJS_TEMPLATE_ID
//   REACT_APP_EMAILJS_USER_ID
// Get them from https://www.emailjs.com after creating a service + template.
// The template should expose these variables:
//   {{society_name}}, {{city}}, {{address}}, {{pin_code}},
//   {{contact_phone}}, {{contact_email}}, {{estimated_units}},
//   {{admin_name}}, {{admin_phone}}, {{admin_email}},
//   {{plan}}, {{billing_cycle}}, {{message}}
// ───────────────────────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID  || "";
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "";
const EMAILJS_USER_ID     = process.env.REACT_APP_EMAILJS_USER_ID     || "";

const PLANS = [
  {
    id: "Pro",
    label: "Pro",
    price: "₹999 / month",
    description: "Up to 200 units · Email & push · Visitor & complaint management",
  },
  {
    id: "ProPlus",
    label: "ProPlus",
    price: "₹1,999 / month",
    description: "Up to 1,000 units · WhatsApp, SMS & all Pro features · Treasury module",
  },
  {
    id: "Infinity",
    label: "Infinity",
    price: "₹4,999 / month",
    description: "Unlimited units · Every channel · API access · Custom branding · Dedicated support",
  },
];

const INITIAL_STATE = {
  // Society
  societyName: "",
  address: "",
  city: "",
  pinCode: "",
  contactEmail: "",
  contactPhone: "",
  estimatedUnits: "",
  // Admin user
  adminName: "",
  adminPhone: "",
  adminEmail: "",
  // Subscription
  planId: "",
  billingCycle: "Monthly",
  // Extra
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.societyName.trim()) next.societyName = "Society / community name is required";
    if (!form.city.trim()) next.city = "City is required";
    if (!form.contactPhone.trim()) next.contactPhone = "Society contact phone is required";
    else if (!/^[6-9]\d{9}$/.test(form.contactPhone.replace(/\s/g, "")))
      next.contactPhone = "Enter a valid 10-digit Indian mobile number";
    if (!form.estimatedUnits || isNaN(form.estimatedUnits) || Number(form.estimatedUnits) < 1)
      next.estimatedUnits = "Please enter a valid number of units";
    if (!form.adminName.trim()) next.adminName = "Admin name is required";
    if (!form.adminPhone.trim()) next.adminPhone = "Admin phone is required";
    else if (!/^[6-9]\d{9}$/.test(form.adminPhone.replace(/\s/g, "")))
      next.adminPhone = "Enter a valid 10-digit Indian mobile number";
    if (!form.planId) next.planId = "Please select a plan";
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSending(true);
    setSendError("");

    const templateParams = {
      society_name:    form.societyName,
      address:         form.address || "—",
      city:            form.city,
      pin_code:        form.pinCode || "—",
      contact_phone:   form.contactPhone,
      contact_email:   form.contactEmail || "—",
      estimated_units: form.estimatedUnits,
      admin_name:      form.adminName,
      admin_phone:     form.adminPhone,
      admin_email:     form.adminEmail || "—",
      plan:            form.planId + " (" + form.billingCycle + ")",
      billing_cycle:   form.billingCycle,
      message:         form.message || "—",
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_USER_ID
      );
      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError(
        "Something went wrong sending your request. Please try again or email us directly at helpatlaubi@outlook.com"
      );
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center px-4 text-center">
        <img className="h-16 mb-8" src={logo} alt="Laubi logo" />
        <div className="bg-white rounded-2xl shadow-lg px-8 py-12 max-w-md w-full">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-3xl font-bold text-black mb-3">You're on the list!</h2>
          <p className="text-gray-600 text-lg mb-8">
            Thanks, <strong>{form.adminName}</strong>. Our team will reach out to{" "}
            <strong>{form.adminPhone}</strong> within one business day to get{" "}
            <strong>{form.societyName}</strong> set up on Laubi.
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 text-lg font-semibold text-primary rounded-xl bg-secondary"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      {/* ── Navbar ── */}
      <div className="bg-primary pt-2">
        <div className="flex justify-between py-4 w-11/12 mx-auto">
          <Link className="flex" to="/">
            <img className="lg:h-16 h-14 lg:mt-0 mt-2" src={logo} alt="Laubi logo" />
          </Link>
          <div className="mt-5">
            <Link
              to="/"
              className="text-black text-lg font-semibold hover:opacity-50"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* ── Hero ── */}
      <div className="lg:w-8/12 w-11/12 mx-auto pt-12 pb-6 text-center">
        <h1 className="lg:text-5xl text-4xl font-bold text-black leading-tight">
          Get Started with Laubi
        </h1>
        <p className="text-xl text-black mt-4 max-w-2xl mx-auto">
          Tell us about your community and we'll have your intercom, visitor
          management, and notification system live within days.
        </p>
      </div>

      {/* ── Form card ── */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:w-8/12 w-11/12 mx-auto pb-24"
      >
        {/* ─ Section: Society details ─ */}
        <Section title="1. About Your Society">
          <div className="grid lg:grid-cols-2 gap-5">
            <Field
              label="Society / Community Name"
              required
              error={errors.societyName}
            >
              <input
                type="text"
                name="societyName"
                value={form.societyName}
                onChange={handleChange}
                placeholder="e.g. Prestige Lakeside Habitat"
              />
            </Field>

            <Field label="City" required error={errors.city}>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="e.g. Bangalore"
              />
            </Field>

            <Field label="Full Address" error={errors.address}>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Street, locality"
              />
            </Field>

            <Field label="PIN Code" error={errors.pinCode}>
              <input
                type="text"
                name="pinCode"
                value={form.pinCode}
                onChange={handleChange}
                placeholder="e.g. 560103"
                maxLength={6}
              />
            </Field>

            <Field
              label="Society Contact Phone"
              required
              error={errors.contactPhone}
            >
              <input
                type="tel"
                name="contactPhone"
                value={form.contactPhone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
              />
            </Field>

            <Field label="Society Contact Email" error={errors.contactEmail}>
              <input
                type="email"
                name="contactEmail"
                value={form.contactEmail}
                onChange={handleChange}
                placeholder="office@mysociety.com"
              />
            </Field>

            <Field
              label="Estimated Number of Units / Flats"
              required
              error={errors.estimatedUnits}
              hint="Helps us recommend the right plan"
            >
              <input
                type="number"
                name="estimatedUnits"
                value={form.estimatedUnits}
                onChange={handleChange}
                placeholder="e.g. 120"
                min={1}
              />
            </Field>
          </div>
        </Section>

        {/* ─ Section: Plan ─ */}
        <Section title="2. Choose a Subscription Plan">
          {errors.planId && (
            <p className="text-red-600 text-sm mb-3">{errors.planId}</p>
          )}
          <div className="grid lg:grid-cols-3 gap-4">
            {PLANS.map((plan) => {
              const isSelected = form.planId === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, planId: plan.id }));
                    setErrors((prev) => ({ ...prev, planId: undefined }));
                  }}
                  className={`text-left rounded-2xl p-5 border-2 transition-all ${
                    isSelected
                      ? "border-black bg-secondary text-white"
                      : "border-black/20 bg-white hover:border-black"
                  }`}
                >
                  <p className="text-lg font-bold">{plan.label}</p>
                  <p
                    className={`text-sm font-semibold mt-1 ${
                      isSelected ? "text-primary" : "text-gray-500"
                    }`}
                  >
                    {plan.price}
                  </p>
                  <p
                    className={`text-sm mt-2 leading-snug ${
                      isSelected ? "text-gray-200" : "text-gray-500"
                    }`}
                  >
                    {plan.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex gap-4">
            {["Monthly", "Annual"].map((cycle) => {
              const isActive = form.billingCycle === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, billingCycle: cycle }))
                  }
                  className={`px-6 py-2 rounded-xl border-2 font-semibold transition-all ${
                    isActive
                      ? "bg-secondary text-white border-secondary"
                      : "bg-white text-black border-black/20 hover:border-black"
                  }`}
                >
                  {cycle}
                  {cycle === "Annual" && (
                    <span className="ml-2 text-xs bg-yellow-300 text-black px-2 py-0.5 rounded-full">
                      Save 17%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Section>

        {/* ─ Section: Admin user ─ */}
        <Section title="3. Society Admin Contact">
          <p className="text-sm text-gray-600 mb-4">
            This person will be the primary admin. They will receive an OTP on
            their phone to activate the account — no password needed.
          </p>
          <div className="grid lg:grid-cols-2 gap-5">
            <Field label="Full Name" required error={errors.adminName}>
              <input
                type="text"
                name="adminName"
                value={form.adminName}
                onChange={handleChange}
                placeholder="e.g. Rajesh Kumar"
              />
            </Field>

            <Field
              label="Mobile Number"
              required
              error={errors.adminPhone}
              hint="This becomes the admin login identity"
            >
              <input
                type="tel"
                name="adminPhone"
                value={form.adminPhone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
              />
            </Field>

            <Field
              label="Email Address"
              error={errors.adminEmail}
              hint="Optional — used only for invoices and announcements"
            >
              <input
                type="email"
                name="adminEmail"
                value={form.adminEmail}
                onChange={handleChange}
                placeholder="admin@mysociety.com"
              />
            </Field>
          </div>
        </Section>

        {/* ─ Section: Message ─ */}
        <Section title="4. Anything Else?">
          <Field label="Additional Message or Questions" error={errors.message}>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us about any specific requirements, integrations, or questions..."
            />
          </Field>
        </Section>

        {/* ─ Submit ─ */}
        <div className="text-center mt-8">
          {sendError && (
            <p className="text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4 text-sm">
              {sendError}
            </p>
          )}
          <button
            type="submit"
            disabled={sending}
            className="px-12 py-4 text-xl font-semibold text-primary rounded-xl bg-secondary hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? "Sending…" : "Submit Request"}
          </button>
          <p className="text-sm text-gray-600 mt-3">
            No credit card required. Our team will contact you within one
            business day.
          </p>
        </div>
      </form>
    </div>
  );
}

/* ─────────────── helper sub-components ─────────────── */

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-black/10 p-6 lg:p-8 mb-6">
      <h2 className="text-2xl font-bold text-black mb-5">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, required, hint, error, children }) {
  const styledChild = React.cloneElement(children, {
    className:
      "w-full bg-transparent px-4 py-3 text-base outline-none resize-none block",
  });

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-black">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-500 -mt-0.5">{hint}</p>}
      <div
        className={[
          "rounded-xl border-2 bg-gray-50 transition-colors focus-within:border-black overflow-hidden",
          error ? "border-red-400" : "border-black/20",
        ].join(" ")}
      >
        {styledChild}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
