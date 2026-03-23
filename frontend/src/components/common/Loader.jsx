const Loader = ({ label = 'Loading content...' }) => (
  <div className="loader" role="status" aria-live="polite">
    <span className="loader__dot" />
    <span>{label}</span>
  </div>
);

export default Loader;

