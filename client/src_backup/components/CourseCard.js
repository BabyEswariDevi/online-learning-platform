export default function CourseCard({ course }) {
  return (
    <div style={{border:"1px solid #ccc", padding:"10px", margin:"10px 0"}}>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <p><strong>Instructor:</strong> {course.instructor}</p>
    </div>
  );
}
