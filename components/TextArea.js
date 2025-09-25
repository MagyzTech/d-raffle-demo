import { ErrorMessage, useField } from "formik";

const TextArea = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <div className="w-full mb-4 space-y-1 text-sm text-gray-300">
      <label className="form__label" htmlFor={field.name}>
        {label}
      </label>
      <textarea rows="4" id={field.name} {...field} {...props} />
      <ErrorMessage
        component="div"
        name={field.name}
        className="text-sm text-red-500"
      />
    </div>
  );
};

export default TextArea;
