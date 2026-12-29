
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Utensils,
  ShieldCheck
} from 'lucide-react'

import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import DonateButton from '../components/DonateButton'

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-glow" />

        <div className="container hero-inner">
          <div className="hero-content">
            <span className="eyebrow eyebrow-light">
              BANĀTUL ATHAR SOCIETY PRESENTS
            </span>

            <h1>
              Let No Student<br />
              <em>Break Their Fast</em><br />
              Hungry.
            </h1>

            <p>
              Join us in providing essential food supplies to Muslim students
              in senior high schools across Ghana this Ramadan.
            </p>

            <div className="hero-actions">
              <DonateButton>Donate Now</DonateButton>

              <Link className="text-link text-link-light" to="/project">
                Learn About the Project <ArrowRight size={17} />
              </Link>
            </div>

            <div className="hero-note">
              <span className="note-line" />
              A little from you can mean so much to a student.
            </div>
          </div>

          {/* RAMADAN IFTAR IMAGE */}
          <div className="hero-art hero-photo">
            <img
              src="/campus-iftar.png"
              alt="A beautifully prepared Ramadan iftar meal"
              className="hero-iftar-image"
            />

            <div className="photo-caption">
              <span>RAMADAN 2027</span>
              <strong>CAMPUS IFTAR PROJECT</strong>
            </div>

            <div className="floating-tag">
              A community<br />
              of compassion
            </div>
          </div>
        </div>

        <div className="hero-bottom container">
          <span>Faith in action</span>
          <span>Compassion in every contribution</span>
          <span>Hope for every student</span>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="section intro-section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">WHY THIS MATTERS</span>

            <h2>
              Make Ramadan<br />
              <em>meaningful for them.</em>
            </h2>
          </div>

          <div className="intro-copy">
            <p>
              For many Muslim students in boarding schools, accessing adequate
              food for Suhoor and Iftar can be challenging, especially for
              those with limited financial support.
            </p>

            <p>
              Through collective donations and community support, we can ease
              that burden and help students observe Ramadan with greater comfort.
            </p>

            <Link to="/project" className="inline-link">
              Discover the project <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="section impact-section">
        <div className="container">
          <SectionHeading
            eyebrow="YOUR SUPPORT IN ACTION"
            title="Every contribution makes a difference"
            description="Your generosity helps provide care, nourishment and dignity to students observing Ramadan."
          />

          <div className="impact-grid">
            <article className="impact-card">
              <div className="icon-tile">
                <Utensils />
              </div>

              <h3>Suhoor & Iftar Support</h3>

              <p>
                Helping students access adequate food to begin and break
                their fast throughout Ramadan.
              </p>
            </article>

            <article className="impact-card">
              <div className="icon-tile">
                <BookOpen />
              </div>

              <h3>Essential Food Supplies</h3>

              <p>
                Providing foodstuffs and other essential provisions
                to beneficiary schools.
              </p>
            </article>

            <article className="impact-card">
              <div className="icon-tile">
                <HeartHandshake />
              </div>

              <h3>Student Welfare</h3>

              <p>
                Easing the burden on students experiencing financial
                difficulties during Ramadan.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FUNDRAISING GOAL SECTION - NO PROGRESS CARD */}
      <section className="section goal-section">
        <div className="container goal-layout">
          <div>
            <span className="eyebrow">OUR FUNDRAISING GOAL</span>

            <h2>
              Help us reach<br />
              <em>GH₵50,000.</em>
            </h2>

            <p>
              Our goal is to support up to five senior high schools
              across Ghana during Ramadan 2027. Every contribution
              brings us closer.
            </p>

            <DonateButton>
              Be Part of the Impact
            </DonateButton>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">
              GIVE WITH PURPOSE
            </span>

            <h2>
              Be the reason a student<br />
              breaks their fast with ease.
            </h2>

            <p>
              No amount is too small to make a meaningful difference.
            </p>
          </div>

          <DonateButton>
            Donate to the Project
          </DonateButton>
        </div>
      </section>

      {/* ACCOUNTABILITY SECTION */}
      <section className="section trust-section">
        <div className="container trust-layout">
          <div>
            <span className="eyebrow">
              A TRUST WE TAKE SERIOUSLY
            </span>

            <h2>
              Your donation is an <em>Amanah.</em>
            </h2>

            <p>
              We are committed to managing all contributions responsibly
              and transparently. Funds raised through this campaign will
              support the Campus Iftar Project, with proper records of
              donations and expenditure and updates on implementation.
            </p>

            <Link className="inline-link" to="/project">
              Our commitment to accountability <ArrowRight size={16} />
            </Link>
          </div>

          <div className="trust-stamp">
            <ShieldCheck size={42} />

            <strong>TRANSPARENCY</strong>

            <span>
              Responsibility · Trust · Service
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
