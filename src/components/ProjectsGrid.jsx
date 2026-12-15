import Photo from './Photo.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function ProjectsGrid({ limit }) {
  const { site, tx } = useSite()
  const list = limit ? site.projects.slice(0, limit) : site.projects
  return (
    <div className="grid g3">
      {list.map((p) => (
        <article className="card project" key={p.id}>
          <Photo from={p.from} to={p.to} src={p.img} label={p.year} />
          <div className="card-body">
            <h3>{tx(p.name)}</h3>
            <p>{tx(p.type)}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
