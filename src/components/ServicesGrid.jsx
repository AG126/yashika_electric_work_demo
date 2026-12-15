import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function ServicesGrid() {
  const { site, tx } = useSite()
  return (
    <div className="grid g3">
      {site.services.map((s) => (
        <article className="card service" key={s.id}>
          <div className="icon-tile">
            <Icon name={s.icon || 'bolt'} size={26} />
          </div>
          <h3>{tx(s.title)}</h3>
          <p>{tx(s.text)}</p>
        </article>
      ))}
    </div>
  )
}
