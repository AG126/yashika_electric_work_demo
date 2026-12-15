import Carousel from './Carousel.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function Testimonials() {
  const { site, tx } = useSite()
  if (!site.testimonials.length) return null
  return (
    <Carousel
      items={site.testimonials}
      className="testi-car"
      interval={6500}
      render={(item) => (
        <figure className="testi">
          <div className="avatar">{Array.from(tx(item.name))[0] || '•'}</div>
          <blockquote>“{tx(item.text)}”</blockquote>
          <figcaption>
            <strong>{tx(item.name)}</strong>
            <span>{tx(item.role)}</span>
          </figcaption>
        </figure>
      )}
    />
  )
}
