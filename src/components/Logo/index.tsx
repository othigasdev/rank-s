import { Link } from 'react-router'
import styles from './styles.module.css'

type LogoProps = {
  size?: number
  withName?: boolean
}

export function Logo({ size = 32, withName = true }: LogoProps) {
  return (
    <Link to="/" className={styles.logo} aria-label="Rank S, ir para minhas listas">
      <svg width={size * 0.9} height={size} viewBox="0 0 52 58" aria-hidden="true">
        <polygon className={styles.hexagono} points="26,2 50,15 50,43 26,56 2,43 2,15" />
        <text className={styles.letra} x="26" y="40" textAnchor="middle" fontSize="30">S</text>
      </svg>
      {withName && <span className={styles.nome} style={{ fontSize: size * 0.7 }}>Rank S</span>}
    </Link>
  )
}
