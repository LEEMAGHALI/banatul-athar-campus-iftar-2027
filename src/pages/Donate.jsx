
import { useState } from 'react'
import { CheckCircle2, Info, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import DonateButton from '../components/DonateButton'

const amounts = [10, 20, 50, 100, 200, 500]

export default function Donate() {
  const [amount, setAmount] = useState(50)
  const [custom, setCustom] = useState('')
  const [anonymous, setAnonymous] = useState(false)

  const chosen = custom ? Number(custom) : amount

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">
            YOUR GENEROSITY MATTERS
          </span>
          <h1>
            Give a little.
            <br />
            <em>Change a lot.</em>
          </h1>
          <p>
            Your contribution could help provide a fasting student
            with the food they need this Ramadan.
          </p>
        </div>
      </section>

      <section className="section donate-section">
        <div className="container donate-layout">
          <div className="donation-panel">
            <span className="eyebrow">MAKE A DONATION</span>
            <h2>Choose your contribution</h2>
            <p className="panel-description">
              Select an amount below, then continue securely to
              our Paystack donation page.
            </p>

            <div className="amount-grid">
              {amounts.map((v) => (
                <button
                  key={v}
                  className={
                    amount === v && !custom
                      ? 'amount-active'
                      : 'amount-button'
                  }
                  onClick={() => {
                    setAmount(v)
                    setCustom('')
                  }}
                >
                  GH₵ {v}
                </button>
              ))}
            </div>

            <label className="field-label" htmlFor="customAmount">
              Custom amount (GH₵)
            </label>

            <input
              id="customAmount"
              className="form-input"
              type="number"
              min="1"
              placeholder="Enter any amount"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
            />

            <label className="check-row">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
              />
              Keep my donation anonymous publicly
            </label>

            <div className="chosen-amount">
              <span>Your selected contribution</span>
              <strong>
                GH₵{' '}
                {Number.isFinite(chosen) && chosen > 0
                  ? chosen.toLocaleString('en-GH')
                  : '—'}
              </strong>
            </div>

            <DonateButton className="button-full">
              Continue to Paystack
            </DonateButton>

            <p className="secure-note">
              <ShieldCheck size={15} />
              Payment is completed securely on Paystack.
            </p>

            <div className="notice">
              <Info size={17} />
              <p>
                This website uses a single Paystack payment link.
                Your selected amount and anonymous preference are
                for your reference and may need to be entered or
                selected again on the Paystack page. The website
                does not automatically receive payment confirmations
                through a simple payment link.
              </p>
            </div>
          </div>

          <div className="donate-aside">
            <div className="aside-card">
              <CheckCircle2 />
              <h3>Giving with confidence</h3>
              <p>
                Funds raised through this campaign will support
                the Campus Iftar Project. We are committed to
                responsible management and sharing project updates.
              </p>
            </div>

            <div className="aside-quote">
              “The most beloved of deeds to Allah are those that
              are most consistent, even if they are small.”
              <small>— Prophetic teaching</small>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
