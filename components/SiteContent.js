"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Crosshair,
  MapPin,
  Phone,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  additionalServices,
  company,
  guardingServices,
  services,
  testimonials,
} from "../lib/company";
import AwaySlideshow from "./AwaySlideshow";

function EnquiryForm({ selected, setSelected, status, setStatus }) {
  const busy = useRef(false);
  async function submit(e) {
    e.preventDefault();
    if (busy.current) return;
    const form = e.currentTarget;
    busy.current = true;
    setStatus("sending");
    try {
      const payload = Object.fromEntries(new FormData(form));
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setSelected("");
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }
  if (status === "success")
    return (
      <div className="form-success" role="status">
        <Check size={34} />
        <h3>Enquiry received.</h3>
        <p>Thank you for sharing your security requirements with Mchengeti.</p>
        <button
          className="link-button"
          type="button"
          onClick={() => setStatus("idle")}
        >
          Send another enquiry <ArrowRight size={16} />
        </button>
      </div>
    );
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Full name"
            maxLength={100}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
          />
        </label>
      </div>
      <label>
        Service of interest
        <select
          name="service"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          required
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
          <option value="general">General enquiry</option>
        </select>
      </label>
      <label>
        How can we help?
        <textarea
          name="message"
          rows="3"
          required
          maxLength={2000}
          placeholder="Tell us about your site, location and coverage needs."
        />
      </label>
      {status === "error" && (
        <p className="form-error" role="alert">
          We couldn’t save your enquiry. Check your details and try again.
        </p>
      )}
      <button className="button dark-button" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}{" "}
        <ArrowUpRight size={17} />
      </button>
    </form>
  );
}

export default function SiteContent() {
  const dialog = useRef(null),
    [detail, setDetail] = useState(services[0]);
  const [selected, setSelected] = useState(""),
    [status, setStatus] = useState("idle");
  function open(s) {
    setDetail(s);
    dialog.current.showModal();
  }
  function enquire() {
    dialog.current.close();
    setSelected(detail.id);
    if (status === "success") setStatus("idle");
    window.location.hash = "enquiry";
    document.getElementById("enquiry")?.scrollIntoView({ block: "start" });
  }
  return (
    <div className="content">
      <section id="services" className="section services">
        <div className="container">
          <div className="section-eyebrow">
            <i className="slashes">///</i> OUR SERVICES
          </div>
          <div className="section-intro">
            <h2>
              Security services<span>.</span>
            </h2>
            <p>
              Arrange an on-site guard, connect your alarm to the control room
              or request a security assessment for your property.
            </p>
          </div>
          <div className="service-grid">
            {guardingServices.map((s) => (
              <button
                className="service-card"
                key={s.id}
                onClick={() => open(s)}
                aria-label={"View " + s.name.toLowerCase() + " details"}
              >
                <div className="card-picture">
                  <img
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    width="1080"
                    height="720"
                  />
                </div>
                <div className="card-title">
                  <h3>{s.name}</h3>
                  <span className="round-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
                <p>{s.summary}</p>
              </button>
            ))}
          </div>
          <div className="additional-services">
            <h3>Response, systems &amp; site assessments</h3>
            <div className="service-thumbnails">
              {additionalServices.map((service) => (
                <button
                  type="button"
                  key={service.id}
                  onClick={() => open(service)}
                  aria-label={service.name}
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    width="960"
                    height="640"
                  />
                  <span>
                    {service.name}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <AwaySlideshow />
      <section id="about" className="section about">
        <div className="container about-grid">
          <div>
            <div className="eyebrow">
              <i className="slashes">///</i> ABOUT MCHENGETI
            </div>
            <h2>
              Based in <em>{company.city}.</em>
            </h2>
            <p>
              From Mandava, our control room coordinates guarding and emergency
              response for homes, retail premises and industrial sites. Our
              promise is <em lang="sn">{company.motto}</em>
            </p>
            <a className="text-link" href="#enquiry">
              Talk to our team <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="coverage">
            <div className="coverage-heading">
              <MapPin size={17} /> <span>AREAS WE SERVE</span>
            </div>
            <ul>
              {company.coverage.map((area) => (
                <li key={area}>
                  {area}
                  <Crosshair size={16} aria-hidden="true" />
                </li>
              ))}
            </ul>
            <a className="text-link coverage-more" href="#enquiry">
              Outside these areas? Ask the team <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="container coverage-photos">
          <figure>
            <img
              src="/images/residential-harare.webp"
              alt="A gated home set among jacaranda trees on a tree-lined residential street"
              width="1024"
              height="680"
              loading="lazy"
            />
            <figcaption>
              <h3>Homes &amp; estates</h3>
              <p>
                A familiar face at the gate for residents, visitors and
                deliveries.
              </p>
            </figcaption>
          </figure>
          <figure>
            <img
              src="/images/commercial-harare.webp"
              alt="The entrance to a brick office and warehouse compound"
              width="1024"
              height="680"
              loading="lazy"
            />
            <figcaption>
              <h3>Business premises</h3>
              <p>
                Guarding for offices, warehouses and yards, during business
                hours and after closing.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>
      <section
        id="testimonials"
        className="section testimonials"
        aria-labelledby="testimonials-title"
      >
        <div className="container">
          <div className="testimonial-heading">
            <div className="section-eyebrow">
              <i className="slashes">///</i> TESTIMONIALS
            </div>
            <h2 id="testimonials-title">What Our Clients Say</h2>
            <p>
              Trusted by homeowners, shop owners and businesses across
              Zvishavane.
            </p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map(({ role, location, quote }) => (
              <figure key={role} className="testimonial-card">
                <span aria-hidden="true" className="quote-mark">
                  “
                </span>
                <blockquote>{quote}</blockquote>
                <figcaption>
                  <strong>{role}</strong>
                  <span>{location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section id="enquiry" className="section enquiry">
        <div className="container enquiry-grid">
          <div>
            <div className="section-eyebrow">
              <i className="slashes">///</i> CONTACT
            </div>
            <h2>
              Make an enquiry<span>.</span>
            </h2>
            <p>
              Share your location and the service you need for a quotation. For
              urgent assistance, call the control room.
            </p>
            <address className="company-contact">
              <div>
                <MapPin size={17} aria-hidden="true" />
                <span>{company.address}</span>
              </div>
              <div>
                <Phone size={17} aria-hidden="true" />
                <div>
                  <strong>{company.hours} control room</strong>
                  {company.contacts.map((contact) => (
                    <a
                      key={contact.international}
                      href={"tel:" + contact.international}
                    >
                      {contact.display}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <MessageCircle size={17} aria-hidden="true" />
                <div>
                  <strong>WhatsApp</strong>
                  {company.contacts.map((contact) => (
                    <a
                      key={contact.international}
                      aria-label={"WhatsApp " + contact.display}
                      href={"https://wa.me/" + contact.international.slice(1)}
                    >
                      {contact.display}
                    </a>
                  ))}
                </div>
              </div>
            </address>
            <img
              className="consultation-photo"
              src="/images/site-consultation.webp"
              alt="A Mchengeti supervisor reviewing a site plan with a property manager"
              width="960"
              height="640"
              loading="lazy"
            />
          </div>
          <EnquiryForm {...{ selected, setSelected, status, setStatus }} />
        </div>
      </section>
      <dialog
        ref={dialog}
        aria-labelledby="service-name"
        className="detail-dialog"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-body">
          <button
            className="dialog-close"
            autoFocus
            aria-label="Close service details"
            onClick={() => dialog.current.close()}
          >
            <X size={21} />
          </button>
          {detail.image && (
            <img
              className="detail-image"
              src={detail.image}
              alt={detail.alt}
              loading="lazy"
            />
          )}
          <div className="detail-content">
            <div className="section-eyebrow">
              <ShieldCheck size={16} /> SERVICE DETAILS
            </div>
            <h2 id="service-name">{detail.name}</h2>
            <p>{detail.description}</p>
            {detail.settings && (
              <>
                <b>Typical sites</b>
                <p>{detail.settings}.</p>
              </>
            )}
            {detail.id === "rapid-response" && (
              <p className="dispatch-line">
                <a href={"tel:" + company.contacts[0].international}>
                  Call {company.contacts[0].display}
                </a>
              </p>
            )}
            <button className="button dark-button" onClick={enquire}>
              Enquire about this service <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
