import logo from '../assets/logo.png'
import { useSite } from '../context/SiteContext.jsx'

export default function Logo({ className = '', sparks = false, alt }) {
  const { company } = useSite()
  return (
    <span className={`logo-wrap ${sparks ? 'has-sparks' : ''} ${className}`}>
      <img className="logo-img" src={logo} alt={alt ?? company.name} draggable="false" />
      {sparks && (
        <>
          <i className="spark s1" />
          <i className="spark s2" />
          <i className="spark s3" />
          <i className="spark s4" />
        </>
      )}
    </span>
  )
}
