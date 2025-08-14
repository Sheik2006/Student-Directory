function StudentCard({ name, course, onDelete }) {
  return (
    <div style={styles.card}>
      <h3>{name}</h3>
      <p>{course}</p>
      <button style={styles.deleteBtn} onClick={onDelete}>Delete</button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid black",
    borderRadius: "8px",
    padding: "10px",
    margin: "10px",
    backgroundColor: "#f9f9f9",
    textAlign: "center",
    width: "200px",
    boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px"
  }
};

export default StudentCard;
