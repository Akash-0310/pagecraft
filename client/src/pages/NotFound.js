import { Link } from 'react-router-dom';
import { HiArrowLeft, HiHome } from 'react-icons/hi';
import { MdRocketLaunch } from 'react-icons/md';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('404 — Page Not Found');

  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <div className="not-found-badge"><MdRocketLaunch /></div>
        <div className="not-found-code">404</div>
        <h1 className="not-found-title">This page took off without a landing</h1>
        <p className="not-found-text">
          The page you're looking for doesn't exist or may have moved. Let's get
          you back to building.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <HiHome /> Back to Home
          </Link>
          <Link to="/generator" className="btn btn-secondary">
            <HiArrowLeft /> Open the Generator
          </Link>
        </div>
      </div>
    </section>
  );
}
