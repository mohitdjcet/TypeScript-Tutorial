declare abstract class Emp {
    name: string;
    constructor(name: string);
    abstract calCuSalary(): number;
}
declare class Dev extends Emp {
    calCuSalary(): number;
}
declare const dev: Dev;
