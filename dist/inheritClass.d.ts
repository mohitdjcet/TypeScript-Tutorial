declare class Emp {
    protected salary: number;
    constructor(salary: number);
}
declare class Dev extends Emp {
    showSalary(): void;
}
declare const dev: Dev;
