import { ErrorMessage, useField, Field } from "formik";

const TextFieldLite = ({ label, ...props }) => {
  const [field] = useField(props);
  return (
    <div className="w-full mb-4 space-y-1 text-sm text-gray-300">
      <label
        className="font-semibold text-gray-800 text-sm"
        htmlFor={field.name}
      >
        {label}
      </label>
      <Field
        id={field.name}
        {...field}
        {...props}
        autoComplete="off"
        className="bg-white text-gray-700 border-gray-300 shadow-sm"
      />
      <ErrorMessage
        component="div"
        name={field.name}
        className="text-sm text-red-500"
      />
    </div>
  );
};

export default TextFieldLite;
