const FieldError = ({ field, message }: { field: string; message?: string }) =>
  message ? (
    <p className="field-error" data-testid={`${field}-error`}>
      {message}
    </p>
  ) : null

export default FieldError
