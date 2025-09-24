import React from 'react';
import { useSelector } from 'react-redux';
import { selectError } from '../store/selectors';

const ErrorMessage = () => {
  const error = useSelector(selectError);

  if (!error) return null;

  return (
    <div className="error-message">
      <p className="error">{error}</p>
    </div>
  );
};

export default ErrorMessage;
