
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Music2,
  ArrowUpRight
} from 'lucide-react'

import {
  CONTACT_EMAIL,
  PHONE_NUMBER,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER
} from '../lib/config'

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>
            Let's make an<br />
            <em>impact together.</em>
          </h1>

          <p>
            For donations, sponsorships, partnerships, physical donations
            and general enquiries, kindly reach out.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">

          <div>
            <span className="eyebrow">CONTACT BANĀTUL ATHAR</span>

            <h2>
              Every helping hand<br />
              <em>is welcome.</em>
            </h2>

            <p>
              Whether you would like to make a donation, contribute food
              items, sponsor the project or share our campaign, we would
              be happy to connect with you.
            </p>

            <div className="contact-list">

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                <span>
                  <small>WhatsApp</small>
                  <b>{WHATSAPP_DISPLAY}</b>
                </span>
                <ArrowUpRight />
              </a>

              <a href={`tel:${PHONE_NUMBER.replaceAll(' ', '')}`}>
                <Phone />
                <span>
                  <small>Call</small>
                  <b>{PHONE_NUMBER}</b>
                </span>
                <ArrowUpRight />
              </a>

              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail />
                <span>
                  <small>Email</small>
                  <b>{CONTACT_EMAIL}</b>
                </span>
                <ArrowUpRight />
              </a>

              <div>
                <MapPin />
                <span>
                  <small>Location</small>
                  <b>Ghana</b>
                </span>
              </div>

              <a
                href="https://www.tiktok.com/@banatulathar"
                target="_blank"
                rel="noreferrer"
              >
                <Music2 />
                <span>
                  <small>TikTok</small>
                  <b>@banatulathar</b>
                </span>
                <ArrowUpRight />
              </a>

            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-symbol"></div>

            <span className="eyebrow">OTHER WAYS TO SUPPORT</span>

            <h3>There is more than one way to give.</h3>

            <p>
              <b>Donate food items</b>
              <br />
              Contribute foodstuffs and other essential provisions.
            </p>

            <p>
              <b>Sponsorship and partnerships</b>
              <br />
              We welcome individuals, businesses and organisations
              interested in supporting this initiative.
            </p>

            <p>
              <b>Share our campaign</b>
              <br />
              Help us reach more people by sharing this initiative
              with your family, friends and colleagues.
            </p>

            <a
              className="button button-full"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello, I would like to support the Campus Iftar Project 2027.'
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>

        </div>
      </section>
    </>
  )
}
