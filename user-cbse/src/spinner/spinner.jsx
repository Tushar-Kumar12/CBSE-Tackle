

const Spinner = () => {
  const spinnerStyle = {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '40px',
    height: '40px',
    border: '6px solid #f3f3f3',
    borderTop: '6px solid black',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  };

  // CSS Keyframe Animation for spinner rotation
  const keyframes = `@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }`;

  return (
    <div>
      <style>{keyframes}</style>
      <div style={spinnerStyle}></div>
    </div>
  );
};

export default Spinner;
