abstract class Shape {
  readonly color: string;
  readonly name: string;

  constructor(color: string, name: string) {
    this.color = color;
    this.name = name;
  }

  abstract calculateArea(): number;
}

class Circle extends Shape {
  private radius: number;

  constructor(radius: number, color: string, name: string) {
    super(color, name);
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  protected width: number;
  protected height: number;

  constructor(width: number, height: number, color: string, name: string) {
    super(color, name);
    this.width = width;
    this.height = height;
  }

  calculateArea(): number {
    return this.width * this.height;
  }

  print(): void {
    console.log(
      `Area = ${this.width} * ${this.height} = ${this.calculateArea()}`,
    );
  }
}

class Square extends Rectangle {
  constructor(side: number, color: string, name: string) {
    super(side, side, color, name);
  }

  print(): void {
    console.log(
      `Area = ${this.width} * ${this.width} = ${this.calculateArea()}`,
    );
  }
}

class Triangle extends Shape {
  private base: number;
  private height: number;

  constructor(base: number, height: number, color: string, name: string) {
    super(color, name);
    this.base = base;
    this.height = height;
  }

  calculateArea(): number {
    return 0.5 * this.base * this.height;
  }
}
