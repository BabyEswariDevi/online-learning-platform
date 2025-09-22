import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import { fetchCourses } from "../api";

export default function Courses({ token }) {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    if (!token) return;
    fetchCourses(token)
      .then(data => setCourses(data))
      .catch(err => console.error(err));
  }, [token]);

  return (
    <div>
      <h2>Courses</h2>
      {!token && <p>Please login to see courses</p>}
      {courses.map(c => <CourseCard key={c._id} course={c} />)}
    </div>
  );
}
