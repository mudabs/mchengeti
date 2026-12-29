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
import { company, propertyTypes, services, testimonials } from "../lib/company";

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
    if (!selected.length) {
      setStatus("missing-service");
      form.elements.namedItem("services")[0].focus();
      return;
    }
    busy.current = true;
    setStatus("sending");
    try {
      const fields = new FormData(form);
      const payload = { ...Object.fromEntries(fields), services: selected };
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setSelected([]);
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
          First name
          <input name="firstName" required autoComplete="given-name" maxLength={80} pattern=".*\S.*" />
        </label>
        <label>
          Surname
          <input name="surname" required autoComplete="family-name" maxLength={80} pattern=".*\S.*" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone number
          <input type="tel" name="phone" required autoComplete="tel"
            placeholder="+263 77 123 4567" maxLength={30}
            pattern="(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)\+?[0-9 \(\)\-]+"
            title="Enter 7 to 15 digits, including the area or country code." />
        </label>
        <label>
          Email address
          <input type="email" name="email" required autoComplete="email"
            placeholder="you@example.com" maxLength={254} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Property address or area
          <input name="address" required maxLength={200} pattern=".*\S.*" />
        </label>
        <label>
          Type of property
          <select name="propertyType" required defaultValue="">
            <option value="" disabled>Select a property</option>
            {propertyTypes.map(type => <option key={type}>{type}</option>)}
          </select>
        </label>
      </div>
      <fieldset className="service-choices">
        <legend>Services required (select one or more)</legend>
        <div>
          {[...services, { id: "general", name: "General enquiry" }].map(({ id, name }) => (
            <label key={id}>
              <input type="checkbox" name="services" value={id}
                checked={selected.includes(id)}
                onChange={e => setSelected(e.target.checked
                  ? [...selected, id]
                  : selected.filter(value => value !== id))} />
              {name}
            </label>
          ))}
        </div>
        {status === "missing-service" && !selected.length && (
          <p className="form-error" role="alert">Select at least one service.</p>
        )}
      </fieldset>
      <label>
        Additional information (optional)
        <textarea name="message" rows="3" maxLength={2000}
          placeholder="What else would you like us to know?" />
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
  const [selected, setSelected] = useState([]),
    [status, setStatus] = useState("idle");
  function open(s) {
    setDetail(s);
    dialog.current.showModal();
  }
  function enquire() {
    dialog.current.close();
    setSelected(previous => previous.includes(detail.id) ? previous : [...previous, detail.id]);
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
            We visit your site, listen to your needs, and assess the space to
            recommend the best value option—giving you maximum benefit.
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
              From Masvingo Road, Mandava, Zvishavane, our control room coordinates guarding
              and emergency response for homes, retail premises and industrial sites.
            </p>
            <p>
              Our promise is in our name, Mchengeti, which means Mgcini or Keeper.
              It is our name as well as our job and we know how to do it well.
            </p>
            <a className="text-link" href="#enquiry">
              Let’s talk about what matters to you. <ArrowUpRight size={16} />
            </a>
            <p>Tell us about your home, business or mine, and we will prepare a quotation.</p>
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
