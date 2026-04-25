import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from '../../models/course';

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.css']
})
export class CourseComponent implements OnInit {

  courses: Course[] = [];

  newCourse: Course = {
    id: 0,
    title: '',
    instructor: '',
    duration: 0
  };

  isEditMode: boolean = false;

  ngOnInit(): void {
    this.loadCourses();
  }

  // ✅ Load Dummy Data
  loadCourses() {
    this.courses = [
      { id: 1, title: 'Angular Basics', instructor: 'John Doe', duration: 10 },
      { id: 2, title: 'React Advanced', instructor: 'Jane Smith', duration: 15 },
      { id: 3, title: 'Spring Boot', instructor: 'Rahul Sharma', duration: 20 }
    ];
  }

  // ✅ Add OR Update Course
  addOrUpdateCourse() {

    if (!this.newCourse.title || !this.newCourse.instructor || !this.newCourse.duration) {
      alert("Please fill all fields");
      return;
    }

    if (this.isEditMode) {
      // 🔥 UPDATE
      const index = this.courses.findIndex(c => c.id === this.newCourse.id);
      if (index !== -1) {
        this.courses[index] = { ...this.newCourse };
      }
      this.isEditMode = false;
    } else {
      // ➕ ADD
      const newId = this.courses.length > 0
        ? Math.max(...this.courses.map(c => c.id)) + 1
        : 1;

      this.courses.push({
        ...this.newCourse,
        id: newId
      });
    }

    // 🔄 Reset form
    this.newCourse = {
      id: 0,
      title: '',
      instructor: '',
      duration: 0
    };
  }

  // ✏️ Edit Course
  editCourse(course: Course) {
    this.newCourse = { ...course };
    this.isEditMode = true;
  }

  // ❌ Delete Course
  deleteCourse(id: number) {
    this.courses = this.courses.filter(c => c.id !== id);
  }
}