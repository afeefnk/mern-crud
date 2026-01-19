import "./inputfield.css";

const InputField = ({ label, type, name, placeholder, onChange, value }) => {
  return (
    <div className="inputGroup">
      <label htmlFor={name}>{label}</label>
      <input 
      type={type}
      id={name}
      name={name}
      autoComplete="off"
      placeholder={placeholder}
      onChange={onChange}
      value={value}
      />
    </div>
  );
};

export default InputField;
