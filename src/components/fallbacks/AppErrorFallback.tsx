const AppErrorFallback = () => {
  return (
    <div className="error-boundary">
      <h2 className="error-boundary__title">Application failed to load.</h2>
      <p className="error-boundary__message">
        An unexpected error occurred. Please refresh the page.
      </p>
      <button
        className="error-boundary__button"
        onClick={() => window.location.reload()}
      >
        Refresh
      </button>
    </div>
  );
};

export default AppErrorFallback;
