declare class Emp {
    protected salary: number;
    constructor(salary: number);
}
declare class Developer extends Emp {
    showSalary(): void;
}
declare const dev: Developer;
