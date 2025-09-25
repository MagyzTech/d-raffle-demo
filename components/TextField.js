import { ErrorMessage, useField, Field } from "formik";

const TextField = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <div className="w-full mb-4 space-y-1 text-sm text-gray-300">
      <label className="form__label" htmlFor={field.name}>
        {label}
      </label>
      <Field id={field.name} {...field} {...props} autoComplete="off" />
      <ErrorMessage
        component="div"
        name={field.name}
        className="text-sm text-red-500"
      />
    </div>
  );
};

export default TextField;
