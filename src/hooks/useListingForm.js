import { useState } from "react";

const defaultForm = {
  name: "",
  email: "",
  mobile: "",
  priority: "",
  dob: "",
};

export const useListingForm = (initialValues = defaultForm) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.mobile.trim()) newErrors.mobile = "Mobile is required";
    else if (!/^\d{10}$/.test(formData.mobile.replace(/\s/g, "")))
      newErrors.mobile = "Mobile must be 10 digits";
    if (!formData.priority) newErrors.priority = "Priority is required";
    if (!formData.dob) newErrors.dob = "Date of Birth is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const clearForm = () => {
    setFormData(defaultForm);
    setErrors({});
  };

  const setForm = (data) => setFormData(data);

  return { formData, errors, handleChange, validate, clearForm, setForm };
};
