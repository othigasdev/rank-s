import styles from "./styles.module.css"

type HeaderProps = {
  left: React.ReactNode
  center?: React.ReactNode
  right?: React.ReactNode
}

export function Header({ left, center, right }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>{left}</div>
      {center && <div className={styles.center}>{center}</div>}
      {right && <div className={styles.right}>{right}</div>}
    </header>
  )
}