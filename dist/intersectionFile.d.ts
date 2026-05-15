interface Person {
    username: string;
}
interface Emp {
    salary: number;
}
type Staff = Person & Emp;
declare let worker: Staff;
