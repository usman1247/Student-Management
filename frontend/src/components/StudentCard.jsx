function StudentCard({
  student,
  currentUser,
  onEdit,
  onDelete,
}) {

  const isOwner =
    student.owner &&
    currentUser &&
    student.owner._id === currentUser.id;

  return (
    <div className="card">

      <h3>{student.name}</h3>

      <p>
        <strong>Education:</strong> {student.education}
      </p>

      <p>
        <strong>Email:</strong> {student.email}
      </p>

      <p>
        <strong>Skills:</strong> {student.skills}
      </p>

      <p>
        <strong>Created By:</strong>{" "}
        {student.owner?.name || "Unknown"}
      </p>

      {isOwner && (
        <>
          <button onClick={() => onEdit(student)}>
            Edit
          </button>

          <button onClick={() => onDelete(student._id)}>
            Delete
          </button>
        </>
      )}

    </div>
  );
}

export default StudentCard;