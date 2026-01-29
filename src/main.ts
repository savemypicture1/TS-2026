enum WorkName {
  HOMEWORK = "homework",
  PROJECT = "project",
  EXAM = "exam",
}

enum Lessons {
  MATH = "math",
  PHYSICS = "physics",
  CHEMISTRY = "chemistry",
  HISTORY = "history",
  LITERATURE = "literature",
}

enum LevelName {
  BEGINNER = "Beginner",
  INTERMEDIATE = "Intermediate",
  ADVANCED = "Advanced",
}

enum Courses {
  WEB_DEVELOPMENT = "Web Development",
  DATA_SCIENCE = "Data Science",
  MACHINE_LEARNING = "Machine Learning",
  CYBER_SECURITY = "Cyber Security",
  CLOUD_COMPUTING = "Cloud Computing",
}

enum Position {
  PROFESSOR = "Professor",
  ASSOCIATE_PROFESSOR = "Associate Professor",
  LECTURER = "Lecturer",
  INSTRUCTOR = "Instructor",
}

class School {
  // implement 'add area', 'remove area', 'add lecturer', and 'remove lecturer' methods

  private _areas: Area[] = [];
  private _lecturers: Lecturer[] = []; // Name, surname, position, company, experience, courses, contacts

  get areas(): Area[] {
    return this._areas;
  }

  get lecturers(): Lecturer[] {
    return this._lecturers;
  }

  addArea(area: Area): void {
    this._areas.push(area);
  }

  removeArea(area: Area): void {
    const index = this._areas.findIndex((a) => a === area);

    if (index !== -1) {
      this._areas.splice(index, 1);
    }
  }

  addLecturer(lecturer: Lecturer): void {
    this._lecturers.push(lecturer);
  }

  removeLecturer(lecturer: Lecturer): void {
    const index = this._lecturers.findIndex((l) => l === lecturer);

    if (index !== -1) {
      this._lecturers.splice(index, 1);
    }
  }
}

class Lecturer {
  private _name: string;
  private _surname: string;
  private _position: Position;
  private _company: string;
  private _experience: number;
  private _courses: Courses[] = [];
  private _contacts: string[] = [];

  constructor(
    name: string,
    surname: string,
    position: Position,
    company: string,
    experience: number,
  ) {
    this._name = name;
    this._surname = surname;
    this._position = position;
    this._company = company;
    this._experience = experience;
  }

  get name(): string {
    return this._name;
  }

  get surname(): string {
    return this._surname;
  }

  get position(): string {
    return this._position;
  }

  get company(): string {
    return this._company;
  }

  get experience(): number {
    return this._experience;
  }

  get courses(): Courses[] {
    return this._courses;
  }

  get contacts(): string[] {
    return this._contacts;
  }

  addCourse(course: Courses): void {
    this._courses.push(course);
  }

  addContact(contact: string): void {
    this._contacts.push(contact);
  }

  removeCourse(course: Courses): void {
    const index = this._courses.findIndex((c) => c === course);

    if (index !== -1) {
      this._courses.splice(index, 1);
    }
  }

  removeContact(contact: string): void {
    const index = this._contacts.findIndex((c) => c === contact);

    if (index !== -1) {
      this._contacts.splice(index, 1);
    }
  }
}

class Area {
  // implement getters for fields and 'add/remove level' methods

  private _levels: Level[] = [];
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }

  get levels(): Level[] {
    return this._levels;
  }

  get name(): string {
    return this._name;
  }

  addLevel(level: Level): void {
    this._levels.push(level);
  }

  removeLevel(level: Level): void {
    const index = this._levels.findIndex((l) => l === level);

    if (index !== -1) {
      this._levels.splice(index, 1);
    }
  }
}

class Level {
  // implement getters for fields and 'add/remove group' methods

  private _groups: Group[] = [];
  private _name: LevelName;
  private _description: string;

  constructor(name: LevelName, description: string) {
    this._name = name;
    this._description = description;
  }

  get name(): LevelName {
    return this._name;
  }

  get description(): string {
    return this._description;
  }

  get groups(): Group[] {
    return this._groups;
  }

  addGroup(group: Group): void {
    this._groups.push(group);
  }

  removeGroup(group: Group): void {
    const index = this._groups.findIndex((g) => g === group);

    if (index !== -1) {
      this._groups.splice(index, 1);
    }
  }
}

class Group {
  // implement getters for fields and 'add/remove student' and 'set status' methods

  private _area: Area | null = null;
  private _status: string | null = null;
  private _students: Student[] = []; // Modify the array so that it has a valid toSorted method*
  private _directionName: string;
  private _levelName: Level["name"];

  constructor(directionName: string, levelName: Level["name"]) {
    this._directionName = directionName;
    this._levelName = levelName;
  }

  get area(): Area | null {
    return this._area;
  }

  get status(): string | null {
    return this._status;
  }

  get students(): Student[] {
    return this._students.toSorted((a, b) =>
      a.fullName.localeCompare(b.fullName),
    );
  }

  get directionName(): string {
    return this._directionName;
  }

  get levelName(): Level["name"] {
    return this._levelName;
  }

  set area(value: Area) {
    this._area = value;
  }

  set status(value: string) {
    this._status = value;
  }

  addStudent(student: Student): void {
    this._students.push(student);
  }

  removeStudent(student: Student): void {
    const index = this._students.findIndex((s) => s === student);

    if (index !== -1) {
      this._students.splice(index, 1);
    }
  }

  showPerformance() {
    const sortedStudents = this._students.toSorted(
      (a, b) => b.getPerformanceRating() - a.getPerformanceRating(),
    );
    return sortedStudents;
  }
}

class Student {
  // implement 'set grade' and 'set visit' methods

  private _firstName: string;
  private _lastName: string;
  private _birthYear: number;
  private _grades: {
    [key in (typeof WorkName)[keyof typeof WorkName]]?: number;
  } = {}; // workName: mark
  private _visits: {
    [key in (typeof Lessons)[keyof typeof Lessons]]?: number;
  }[] = []; // lesson: present

  constructor(firstName: string, lastName: string, birthYear: number) {
    this._firstName = firstName;
    this._lastName = lastName;
    this._birthYear = birthYear;
  }

  get fullName(): string {
    return `${this._lastName} ${this._firstName}`;
  }

  set fullName(value: string) {
    [this._lastName, this._firstName] = value.split(" ");
  }

  get age(): number {
    return new Date().getFullYear() - this._birthYear;
  }

  setGrade(workName: WorkName, mark: number): void {
    this._grades[workName] = mark;
  }

  setVisit(lesson: Lessons, present: boolean): void {
    this._visits.push({ [lesson]: present });
  }

  getPerformanceRating(): number {
    const gradeValues = Object.values(this._grades);

    if (!gradeValues.length) return 0;

    const averageGrade =
      gradeValues.reduce((sum, grade) => sum + grade, 0) / gradeValues.length;
    const attendancePercentage =
      (this._visits.filter((present) => present).length / this._visits.length) *
      100;

    return (averageGrade + attendancePercentage) / 2;
  }
}
