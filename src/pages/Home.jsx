import { Link } from "react-router-dom";
import { useListing } from "../context/ListingContext";
import styles from "./Home.module.css";

const STATS = [
  { icon: "🏠", value: "1,200+", label: "Active Listings" },
  { icon: "⭐", value: "4.8", label: "Average Rating" },
  { icon: "👥", value: "850+", label: "Satisfied Users" },
  { icon: "🌍", value: "40+", label: "Cities Covered" },
];

const FEATURES = [
  { icon: "📋", title: "Easy Listing", desc: "Add your listings in seconds with a clean, intuitive form." },
  { icon: "🎯", title: "Priority Tracking", desc: "Keep high, medium, and low priority listings organized." },
  { icon: "✏️", title: "Edit Anytime", desc: "Update or remove your listings whenever you need." },
];

const CATEGORIES = [
  { emoji: "🏠", name: "Apartments" },
  { emoji: "🍔", name: "Food & Life" },
  { emoji: "🚗", name: "Cars" },
  { emoji: "🛍️", name: "Shopping" },
  { emoji: "✈️", name: "Traveling" },
];

const Home = () => {
  const { records } = useListing();

  return (
    <div className={styles.page}>
      {/* Banner Section */}
      <div className={styles.mainBanner}>
        <div className={styles.Container}>
          <div className={styles.bannerContent}>
            <div className={styles.topText}>
              <h6>Over {records.length + 36500}+ Active Listings</h6>
              <h2>Find Nearby Places &amp; Things</h2>
            </div>
          </div>

          {/* Search Form */}
          <form className={styles.searchForm}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <select className={styles.formSelect}>
                  <option>All Areas</option>
                  <option>New Village</option>
                  <option>Old Town</option>
                  <option>Modern City</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Enter a location" className={styles.formInput} />
              </div>
              <div className={styles.formGroup}>
                <select className={styles.formSelect}>
                  <option>Price Range</option>
                  <option>$100 - $250</option>
                  <option>$250 - $500</option>
                  <option>$500 - $1000</option>
                  <option>$1000+</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <button type="submit" className={styles.searchButton}>🔍 Search Now</button>
              </div>
            </div>
          </form>

          {/* Category Icons Below Search */}
          <div className={styles.categoriesList}>
            {CATEGORIES.map((cat) => (
              <Link key={cat.name} to="/list" className={styles.categoryItem}>
                <span className={styles.categoryIcon}>{cat.emoji}</span>
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Categories Section */}
      <div className={styles.popularCategories}>
        <div className={styles.Container}>
          <div className={styles.sectionHeading}>
            <h2>Popular Categories</h2>
            <h6>Check Them Out</h6>
          </div>

          <div className={styles.categoryTabs}>
            <div className={styles.tabsContainer}>
              <div className={styles.tabMenu}>
                {CATEGORIES.map((cat, idx) => (
                  <div key={cat.name} className={`${styles.tabItem} ${idx === 0 ? styles.active : ''}`}>
                    <span className={styles.tabIcon}>{cat.emoji}</span>
                    {cat.name}
                  </div>
                ))}
              </div>

              <div className={styles.tabContent}>
                <div className={styles.contentItem}>
                  <div className={styles.contentLeft}>
                    <h4>One Of The Most Trending Stuffs Right Now!</h4>
                    <p>PlotList is a responsive listing platform where you can easily manage, discover and track all your listings in one beautiful place. Create, edit, and organize your items with priority tracking.</p>
                    <Link to="/add" className={styles.ctaPrimary}>+ Add New Listing</Link>
                  </div>
                  <div className={styles.contentRight}>
                    <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=60" alt="Featured" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={styles.Container}>
          <div className={styles.statsGrid}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.statCard}>
                <div className={styles.statIcon}>{s.icon}</div>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.Container}>
          <div className={styles.sectionHeading}>
            <h2>Why Use PlotList?</h2>
            <h6>Everything You Need</h6>
          </div>
          <div className={styles.featureGrid}>
            {FEATURES.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Records Preview */}
      {records.length > 0 && (
        <section className={styles.recent}>
          <div className={styles.Container}>
            <div className={styles.sectionHeading}>
              <h2>Recent Listings</h2>
              <h6>Your Latest Additions</h6>
            </div>
            <div className={styles.recentGrid}>
              {records.slice(-3).reverse().map((r) => (
                <div key={r.id} className={styles.recentCard}>
                  <div className={styles.cardTop}>
                    <span className={`${styles.priorityBadge} ${styles[`p${r.priority}`]}`}>{r.priority}</span>
                  </div>
                  <h5>{r.name}</h5>
                  <p className={styles.email}>{r.email}</p>
                  <p className={styles.mobile}>{r.mobile}</p>
                </div>
              ))}
            </div>
            <div className={styles.centerButton}>
              <Link to="/list" className={styles.ctaPrimary}>View All Records →</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
