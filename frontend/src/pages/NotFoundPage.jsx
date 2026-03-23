import { Link } from 'react-router-dom';
import PageShell from '../components/common/PageShell.jsx';

const NotFoundPage = () => (
  <PageShell>
    <section className="container page-hero page-hero--centered">
      <span className="section-eyebrow">404</span>
      <h1>The page you requested does not exist.</h1>
      <p>Use the navigation or jump back to the homepage.</p>
      <Link to="/" className="button button--primary">
        Return home
      </Link>
    </section>
  </PageShell>
);

export default NotFoundPage;
