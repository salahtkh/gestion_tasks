declare class DepartmentRefDto {
    id: number;
}
export declare class CreateEmployeeDto {
    name: string;
    email: string;
    department: DepartmentRefDto;
}
export {};
