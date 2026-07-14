import { Repository } from "typeorm";
import { User } from "./entities/user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import {  Injectable,  } from "@nestjs/common";
import { UpdateUserDto } from "./dto/update-user.dto";
import { CreateUserDto } from "./dto/create-user.dto";



@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>
    ) {} 


   async findAll(page: number , limit: number){
       const [users, total] = await this.userRepository.findAndCount(
            {
                skip: (page -1 ) * limit,
                take: limit,
                relations: {posts: true},
            },
        );
        return {
           users, total
        };
    }
    
    findOne(id : string){
        return this.userRepository.findOneByOrFail({  id  });
    }   
    
 
    create( dto: CreateUserDto){
        const user = this.userRepository.create(dto);
        return this.userRepository.save(user);
    }

    async update(id:string, dto: UpdateUserDto){
        await this.userRepository.update(id, dto)
        return this.userRepository.findOneByOrFail({ id });
    }

    remove(id:string){
        return this.userRepository.delete(id);
    }
}