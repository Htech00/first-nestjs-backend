import { IsEmail, IsNotEmpty, IsEnum, IsString } from "class-validator"

export enum UserRole {
    Admin = "ADMIN",
    Intern = "INTERN",
    Engineer = "ENGINEER"

}

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string

    @IsEmail()
    email: string

    @IsEnum(UserRole,{
        message: 'Valid role required'
    })
    role: UserRole

}

