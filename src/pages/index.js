import * as React from 'react';
import Helmet from 'react-helmet';

import * as styles from './index.module.css';

const IndexPage = () => {
  return (
    <>
      <Helmet>
        <title>Coming Soon</title>
        <meta name="description" content="Something exciting is coming soon. Stay tuned!" />
      </Helmet>

      <div className={styles.comingSoonPage}>
        {/* Header */}
        <header className={styles.comingSoonHeader}>
          <h1 className={styles.logo}>Created by Ajay</h1>
        </header>

        {/* Main Content */}
        <main className={styles.comingSoonMain}>
          <h2 className={styles.comingSoonTitle}>Coming Soon</h2>
          <p className={styles.comingSoonSubtitle}>
            We're working on something special. Stay tuned.
          </p>
        </main>

        {/* Black and White Image Gallery */}
        <div className={styles.imageGallery}>
          <div className={styles.imageItem}>
            <img src="/banner1.png" alt="Fashion preview 1" />
          </div>
          <div className={styles.imageItem}>
            <img src="/highlight.png" alt="Fashion preview 2" />
          </div>
          <div className={styles.imageItem}>
            <img src="/banner2.png" alt="Fashion preview 3" />
          </div>
          <div className={styles.imageItem}>
            <img src="/banner3.png" alt="Fashion preview 4" />
          </div>
        </div>

        {/* Footer */}
        <footer className={styles.comingSoonFooter}>
          <p>&copy; 2024 Sydney. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default IndexPage;
