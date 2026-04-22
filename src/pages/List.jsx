import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useListing } from "../context/ListingContext";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";
import styles from "./List.module.css";

const RECORDS_PER_PAGE = 5;

const List = () => {
  const { records, deleteRecord } = useListing();
  const navigate = useNavigate();
  const location = useLocation();
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState(location.state?.message || "");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 3500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const filtered = filter === "All" ? records : records.filter((r) => r.priority === filter);
  const totalPages = Math.ceil(filtered.length / RECORDS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * RECORDS_PER_PAGE, currentPage * RECORDS_PER_PAGE);

  const handleEdit = (record) => navigate("/add", { state: { record } });

  const handleDelete = (id) => {
    deleteRecord(id);
    setDeleteConfirm(null);
    setToast("Record deleted successfully.");
    if (paginated.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
  };

  return (
    <div className={styles.page}>
      {toast && (
        <div className={styles.toast}>
          <span>✓</span> {toast}
        </div>
      )}

      <div className={styles.pageHeading}>
        <div className={styles.container}>
          <h6>Manage your records</h6>
          <h2>All Listings</h2>
        </div>
      </div>

      <div className={styles.listSection}>
        <div className={styles.container}>
          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <Filter activeFilter={filter} onFilterChange={(f) => { setFilter(f); }} />
            </div>
            <div className={styles.toolbarRight}>
              <span className={styles.recordCount}>
                {filtered.length} record{filtered.length !== 1 ? "s" : ""}
              </span>
              <button className={styles.addBtn} onClick={() => navigate("/add")}>
                + Add New
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>📭</div>
              <h4>No records found</h4>
              <p>{filter !== "All" ? `No ${filter} priority records available.` : "Start by adding your first listing."}</p>
              <button className={styles.addBtn} onClick={() => navigate("/add")}>+ Add Listing</button>
            </div>
          ) : (
            <>
              <div className={styles.tableCard}>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Priority</th>
                        <th>Date of Birth</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginated.map((record, index) => (
                        <tr key={record.id}>
                          <td className={styles.indexCell}>
                            {(currentPage - 1) * RECORDS_PER_PAGE + index + 1}
                          </td>
                          <td>
                            <div className={styles.nameCell}>
                              <span className={styles.avatar}>
                                {record.name.charAt(0).toUpperCase()}
                              </span>
                              <div className={styles.nameMeta}>
                                <strong>{record.name}</strong>
                                <span>Listed by you</span>
                              </div>
                            </div>
                          </td>
                          <td className={styles.emailCell}>{record.email}</td>
                          <td>{record.mobile}</td>
                          <td>
                            <span className={styles.priorityBadge} data-priority={record.priority}>
                              {record.priority}
                            </span>
                          </td>
                          <td>{record.dob}</td>
                          <td>
                            <div className={styles.listingActions}>
                              <button
                                className={styles.editBtn}
                                onClick={() => handleEdit(record)}
                                title="Edit"
                              >
                                Edit
                              </button>
                              <button
                                className={styles.deleteBtn}
                                onClick={() => setDeleteConfirm(record.id)}
                                title="Delete"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <Pagination
                totalRecords={filtered.length}
                recordsPerPage={RECORDS_PER_PAGE}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </div>

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className={styles.modalOverlay} onClick={() => setDeleteConfirm(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalIcon}>🗑️</div>
            <h4>Delete Record?</h4>
            <p>This action cannot be undone. Are you sure you want to delete this record?</p>
            <div className={styles.modalActions}>
              <button className={styles.modalCancel} onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button className={styles.modalConfirm} onClick={() => handleDelete(deleteConfirm)}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default List;
