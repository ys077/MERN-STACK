export default function StatusMessage({ status, message }) {
  if (!status || status === 'idle' || status === 'success') {
    return null;
  }

  const isError = status === 'error' || status === 'not-found';

  return (
    <div
      className={`status-message status-${status}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      {status === 'loading' && <span className="spinner" aria-hidden="true" />}
      <span>{message}</span>
    </div>
  );
}
