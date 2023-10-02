type InputProps = {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: string;
};

const Input = ({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required = false,
  error = "",
}: InputProps) => {
  return (
    <div className="mb-6">
      <label htmlFor={name} className="block mb-2 text-sm font-medium text-gray-900">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5${
          error ? "border-red-500" : ""
        }`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
      {error && (
        <p className="mt-2 text-sm font-medium text-red-500" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
