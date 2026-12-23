import logo from '../assets/launcherdesk-logo-transparent.png'
import large from '../assets/reception-1920.webp'
import small from '../assets/reception-960.webp'

export default function Reception() {
  return (
    <div className="reception" role="img" aria-label="Illustrative reception with LauncherDesk branding">
      <div className="reception-scene">
        <img className="reception-photo" alt="" fetchPriority="high" src={large}
          srcSet={small + ' 960w, ' + large + ' 1920w'} sizes="(max-width: 959px) 100vw, 62vw" />
        <img className="reception-brand" src={logo} alt="" width="9206" height="2496" />
      </div>
    </div>
  )
}
