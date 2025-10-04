import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user-dto';


@Injectable()
export class UsersService {
    private users = [
        {
            "id": 1,
            "name": "Leanne Graham",
            "email": "Sincere@april.biz",
            "role": "INTERN"
        },
        {
            "id": 2,
            "name": "Steven Gerald",
            "email": "steven@april.biz",
            "role": "INTERN"
        },
        {
            "id": 3,
            "name": "Gregory Ebe",
            "email": "gregory@mail.com",
            "role": "INTERN"
        },
        {
            "id": 4,
            "name": "Cynthia Amankwa",
            "email": "cynthia@april.biz",
            "role": "ADMIN"
        },
        {
            "id": 5,
            "name": "Henry Ojukwu",
            "email": "henry@example.com",
            "role": "ENGINEER"
        }
    ]



    findAll(role?: 'ADMIN' | 'ENGINEER' | 'INTERN') {
        if (role) {
            const rolesArray = this.users.filter(user => user.role === role)
            if (rolesArray.length === 0) throw new NotFoundException("User Role not Found") 
                return rolesArray
        }

        return this.users
    }

    findOne(id: number){
        const user = this.users.find(user => user.id === id)
        if (!user) throw new NotFoundException('User not Found')
        return user
    }

    create(createUserDto: CreateUserDto) {
        const userByHighestOrder = [...this.users].sort((a,b) => b.id - a.id)

        const newUser = {
            id: userByHighestOrder[0].id + 1,
            ...createUserDto
        }
        this.users.push(newUser)
        return newUser
    }

    update(id: number, updateUserDto: UpdateUserDto){
        this.users = this.users.map(user => {
            if (user.id === id) {
                return {...user, ...updateUserDto}
            }
            return user
        })

        return this.findOne(id)
    }

    delete(id: number) {
        const removedUser = this.findOne(id)
        this.users = this.users.filter(user => user.id !== id)

        return removedUser
    }
}
