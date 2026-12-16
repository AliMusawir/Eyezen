import { Link } from 'react-router-dom';
import './Pages.css';

function NotFound() {
  return (
    <div className="not-found section-padding">
      <div className="container">
        <div className="not-found-content">
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-medium)', marginBottom: '2rem' }}>
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary btn-large">Go Home</Link>
            <Link to="/contact" className="btn btn-secondary btn-large">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
