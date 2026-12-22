function StudentCard({
  student,
  currentUser,
  onEdit,
  onDelete,
}) {

  let ownerId = "";

  if (student.owner) {
    ownerId =
      typeof student.owner === "object"
        ? student.owner._id
        : student.owner.toString();
  }

  const isOwner =
    currentUser &&
    ownerId === currentUser.id;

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
        {typeof student.owner === "object"
          ? student.owner.name
          : "User"}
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
