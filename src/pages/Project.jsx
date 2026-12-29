
import { ArrowRight, GraduationCap, Utensils, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import DonateButton from '../components/DonateButton'

export default function Project() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">RAMADAN 2027</span>
          <h1>
            Campus Iftar<br />
            <em>Project.</em>
          </h1>
          <p>
            Supporting Muslim students in senior high schools across Ghana.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container project-intro">
          <div>
            <span className="eyebrow">THE INITIATIVE</span>
            <h2>
              Every student deserves
              <br />
              <em>a nourishing start and end to the fast.</em>
            </h2>

            <p>
              The Campus Iftar Project is a humanitarian initiative by
              Banātul Athar Society aimed at supporting Muslim students
              in senior high schools across Ghana during the blessed
              month of Ramadan.
            </p>

            <p>
              For many boarding students, accessing adequate food for
              Suhoor and Iftar can be challenging, particularly for
              those with limited financial support. Through collective
              donations and community support, we seek to provide
              essential food supplies, easing their difficulties and
              enabling them to observe Ramadan with greater comfort.
            </p>

            <p>
              We believe that no student should have to struggle to
              find a meal with which to begin or break their fast.
            </p>
          </div>

          <div className="campaign-objective">
            <span className="eyebrow">CAMPAIGN OBJECTIVE</span>

            <div className="objective-number">Up to 5</div>

            <h3>Senior High Schools</h3>

            <div className="objective-divider" />

            <p>
              Final beneficiary schools to be confirmed based on
              funds raised and identified needs.
            </p>
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <SectionHeading
            eyebrow="THE PURPOSE"
            title="Where your support goes"
            description="Contributions to this campaign will help us deliver practical support to students during Ramadan."
          />

          <div className="impact-grid">
            <article className="impact-card">
              <div className="icon-tile"><Utensils /></div>
              <h3>Suhoor and Iftar</h3>
              <p>
                Helping students access adequate food to begin and
                break their fast throughout Ramadan.
              </p>
            </article>

            <article className="impact-card">
              <div className="icon-tile"><GraduationCap /></div>
              <h3>School Support</h3>
              <p>
                Providing foodstuffs and essential provisions to
                beneficiary senior high schools.
              </p>
            </article>

            <article className="impact-card">
              <div className="icon-tile"><HeartHandshake /></div>
              <h3>Student Welfare</h3>
              <p>
                Easing the burden on students experiencing financial
                difficulties during the blessed month.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section accountability">
        <div className="container accountability-box">
          <span className="eyebrow">
            OUR COMMITMENT TO ACCOUNTABILITY
          </span>
          <h2>
            Every donation is an <em>Amanah.</em>
          </h2>
          <p>
            We recognise every donation as an Amanah and are committed
            to managing all contributions responsibly and transparently.
            Funds raised through this campaign will support the Campus
            Iftar Project. We will maintain proper records of donations
            and expenditure and provide updates on the progress and
            implementation of the project.
          </p>
          <Link to="/contact" className="inline-link">
            Contact us with questions <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">GIVE WITH PURPOSE</span>
            <h2>
              Help a student break their fast with ease.
            </h2>
          </div>
          <DonateButton>Donate Now</DonateButton>
        </div>
      </section>
    </>
  )
}
