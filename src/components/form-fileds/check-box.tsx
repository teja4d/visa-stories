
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


function Checkbox({ label, value, onChange, required }:InputProps) {
  return (
    <div className="flex items-start mb-6">
      <div className="flex items-center h-5">
        <input
          type="checkbox"
          value={value}
          onChange={onChange}
          className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:border-gray-600 dark:focus:ring-blue-600"
          required={required}
        />
      </div>
      <label className="ml-2 text-sm font-medium text-gray-900">
        {label}
      </label>
    </div>
  );
}

export default Checkbox;
