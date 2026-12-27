"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Cctv,
  Check,
  ClipboardCheck,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  UsersRound,
  X,
} from "lucide-react";
import { company, services, testimonials } from "../lib/company";

const protectionGroups = [
  {
    icon: UsersRound,
    title: "Trusted Gate & Estate Presence",
    copy: "Courteous, vetted guards who greet your family and guests warmly while keeping unwanted visitors out.",
    serviceIds: ["standing-guards", "armed-guards", "canine-services"],
  },
  {
    icon: BellRing,
    title: "24/7 Alarm & Rapid Response",
    copy: "Instant local backup stationed right here in Zvishavane—and soon Harare—ready to act in minutes.",
    serviceIds: ["rapid-response", "alarm-systems"],
  },
  {
    icon: Cctv,
    title: "Smart Eyes on Your Property",
    copy: "Discreet CCTV and access control set up so you never have to micromanage your own security.",
    serviceIds: ["cctv-surveillance", "access-control"],
  },
  {
    icon: ClipboardCheck,
    title: "Tailored Property Assessments",
    copy: "We walk your home or business with you, spot vulnerabilities, and handle the entire security plan from day one.",
    serviceIds: ["risk-assessment"],
  },
];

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
          <div className="section-eyebrow">HOW WE SAFEGUARD YOUR LIFESTYLE</div>
          <h2>Complete protection, quietly handled.</h2>
          <p className="service-lead">
            Behind your peace of mind is a disciplined team and 24/7 local
            response tailored to your home or business.
          </p>
          <p className="service-promise">
            We visit first, listen to what worries you, and recommend only what
            your property needs.
          </p>
          <div className="protection-grid">
            {protectionGroups.map(({ icon: Icon, title, copy, serviceIds }) => (
              <article key={title}>
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
                <div className="service-options">
                  {services
                    .filter((service) => serviceIds.includes(service.id))
                    .map((service) => (
                      <button
                        type="button"
                        key={service.id}
                        aria-haspopup="dialog"
                        onClick={() => open(service)}
                      >
                        {service.name}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                    ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="about" className="section about">
        <div className="container about-grid">
          <div>
            <div className="eyebrow">ABOUT MCHENGETI</div>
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
                  <Check size={16} aria-hidden="true" />
                </li>
              ))}
            </ul>
            <p id="harare">
              <strong>Coming soon to Harare.</strong>{" "}
              <a href="#enquiry">Register your interest</a>
            </p>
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
            <div className="section-eyebrow">TESTIMONIALS</div>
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
            <div className="section-eyebrow">CONTACT</div>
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
              <Info size={16} aria-hidden="true" /> SERVICE DETAILS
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
