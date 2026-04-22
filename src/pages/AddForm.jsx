import { useActionState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useListing } from "../context/ListingContext";
import { useListingForm } from "../hooks/useListingForm";
import styles from "./AddForm.module.css";

const getRecordFormData = (record) => ({
  name: record.name,
  email: record.email,
  mobile: record.mobile,
  priority: record.priority,
  dob: record.dob,
});

const AddForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editRecord = location.state?.record || null;
  const { addRecord, updateRecord } = useListing();

  const { formData, errors, handleChange, validate, clearForm, setForm } = useListingForm(
    editRecord ? getRecordFormData(editRecord) : undefined
  );

  useEffect(() => {
    if (editRecord) {
      setForm(getRecordFormData(editRecord));
    } else {
      clearForm();
    }
  }, [editRecord]);

  const formAction = async (_prevState, _formData) => {
    if (!validate()) return { success: false, message: "Please fix the errors above." };
    if (editRecord) {
      updateRecord(editRecord.id, formData);
      navigate("/list", { state: { message: "Record updated successfully!" } });
    } else {
      addRecord(formData);
      navigate("/list", { state: { message: "Record added successfully!" } });
    }
    return { success: true };
  };

  const [state, submitAction, isPending] = useActionState(formAction, null);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeading}>
        <div className={styles.container}>
          <h6>{editRecord ? "Edit Record" : "Add New Listing"}</h6>
          <h2>{editRecord ? `Editing: ${editRecord.name}` : "Fill in the details below"}</h2>
        </div>
      </div>

      <div className={styles.formSection}>
        <div className={styles.container}>
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <div className={styles.formHeaderIcon}>{editRecord ? "✏️" : "📋"}</div>
              <div>
                <h3>{editRecord ? "Update Record" : "New Listing"}</h3>
                <p>{editRecord ? "Modify the record details" : "Add a new entry to your listings"}</p>
              </div>
            </div>

            {state && !state.success && (
              <div className={styles.errorBanner}>{state.message}</div>
            )}

            <form action={submitAction}>
              <div className={styles.formGrid}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="name">Full Name <span className={styles.req}>*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={errors.name ? styles.inputError : ""}
                  />
                  {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="email">Email Address <span className={styles.req}>*</span></label>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className={errors.email ? styles.inputError : ""}
                  />
                  {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="mobile">Mobile Number <span className={styles.req}>*</span></label>
                  <input
                    type="text"
                    id="mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Enter 10-digit mobile number"
                    className={errors.mobile ? styles.inputError : ""}
                  />
                  {errors.mobile && <span className={styles.errorMsg}>{errors.mobile}</span>}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="priority">Priority <span className={styles.req}>*</span></label>
                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className={errors.priority ? styles.inputError : ""}
                  >
                    <option value="">-- Select Priority --</option>
                    <option value="High">🔴 High</option>
                    <option value="Medium">🟡 Medium</option>
                    <option value="Low">🟢 Low</option>
                  </select>
                  {errors.priority && <span className={styles.errorMsg}>{errors.priority}</span>}
                </div>

                <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                  <label htmlFor="dob">Date of Birth <span className={styles.req}>*</span></label>
                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className={errors.dob ? styles.inputError : ""}
                  />
                  {errors.dob && <span className={styles.errorMsg}>{errors.dob}</span>}
                </div>
              </div>

              <div className={styles.formActions}>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={isPending}
                >
                  {isPending ? "Saving..." : editRecord ? "✔ Update Record" : "✔ Submit"}
                </button>
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={clearForm}
                >
                  ✕ Clear
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddForm;
