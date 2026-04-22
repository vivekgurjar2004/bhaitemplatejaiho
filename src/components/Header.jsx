import { Link, useLocation } from "react-router-dom";
import styles from "./Header.module.css";

const Header = () => {
  const { pathname } = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span className={styles.logoText}>PlotList</span>
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={`${styles.navLink} ${pathname === "/" ? styles.active : ""}`}>
            Home
          </Link>
          <Link to="/list" className={`${styles.navLink} ${pathname === "/list" ? styles.active : ""}`}>
            List
          </Link>
          <Link to="/add" state={null} className={styles.addBtn}>
            <span className={styles.addIcon}>+</span> Add
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
