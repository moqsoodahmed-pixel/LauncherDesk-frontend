import { Link } from 'react-router-dom'
import { COMPANY } from '../data/company'

const PILLARS = [
  {
    id: 'launch',
    title: '01. Launch',
    badge: 'MCA Compliant',
    services: 'Private Limited • LLP • OPC • Startup India',
    price: 'From ₹4,500',
    href: '/services/private-limited-company-registration',
  },
  {
    id: 'comply',
    title: '02. Comply',
    badge: 'Statutory Filings',
    services: 'GST Registration • MSME • ROC • Accounting',
    price: 'From ₹1,499',
    href: '/services/gst-registration',
  },
  {
    id: 'legal',
    title: '03. Legal',
    badge: 'Digital E-Stamp',
    services: 'E-Stamp Paper • Trademark • Commercial Contracts',
    price: 'Same-Day Delivery',
    href: '/estamp',
  },
  {
    id: 'scale',
    title: '04. Scale',
    badge: 'Bengaluru CBD',
    services: 'Virtual Office • Web & App Tech • WhatsApp API',
    price: 'Koramangala Address',
    href: '/virtual-office',
  },
]

export default function HeroVisual() {
  return (
    <section className="business-directory">
      <h2>LauncherDesk Business HQ</h2>
      <p>One Point of Contact</p>
      <div className="business-links">
        {PILLARS.map(p => (
          <Link key={p.id} to={p.href}>
            <strong>{p.title}</strong>
            <small>{p.badge}</small>
            <span>{p.services}</span>
            <b>{p.price}</b>
            <span>Explore →</span>
          </Link>
        ))}
      </div>
      <div className="business-credentials">
        <span>{COMPANY.legalName}</span>
        <span>CIN: {COMPANY.cin}</span>
        <span>Koramangala, Bengaluru</span>
        <span>MSME Registered</span>
      </div>
    </section>
  )
}
