const PageErrorFallback = () => {
  return (
    <div className="error-boundary">
      <h2 className="error-boundary__title">Something went wrong.</h2>
      <p className="error-boundary__message">
        This page failed to load. You can try again or go back.
      </p>
      <button
        className="error-boundary__button"
        onClick={() => window.history.back()}
      >
        Go back
      </button>
    </div>
  );
};

export default PageErrorFallback;
