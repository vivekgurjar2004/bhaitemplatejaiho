import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.about}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>◈</span>
            <span className={styles.logoText}>PlotList</span>
          </div>
          <p>Your trusted platform for managing listings. Add, track, and prioritize your entries with ease.</p>
        </div>
        <div className={styles.links}>
          <h4>Helpful Links</h4>
          <div className={styles.linkCols}>
            <ul>
              <li><a href="#">Categories</a></li>
              <li><a href="#">Reviews</a></li>
              <li><a href="#">Listing</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Awards</a></li>
              <li><a href="#">Useful Sites</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className={styles.contact}>
          <h4>Contact Us</h4>
          <p>27th Street of New Town, Digital Villa</p>
          <div className={styles.phones}>
            <a href="#">010-020-0340</a>
            <a href="#">090-080-0760</a>
          </div>
        </div>
      </div>
      <div className={styles.subFooter}>
        <p>Copyright © 2024 PlotList Co., Ltd. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
