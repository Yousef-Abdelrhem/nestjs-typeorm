import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Post } from "./entities/post.entity";
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";


@Injectable()
export class PostsService {
    constructor(@InjectRepository(Post) private postRepository: Repository<Post>) {}

    findAll() {
        return this.postRepository.find();
    }

    findOne(id: string) {
        return this.postRepository.findOneByOrFail({id});
    }

     create(dto: CreatePostDto){
        const post =  this.postRepository.create(dto);
        return this.postRepository.save(post );
    }

    async update(id: string, dto: UpdatePostDto){
        const post = await this.postRepository.findOneByOrFail({id});
        this.postRepository.merge(post, dto);
        return this.postRepository.save(post);
    }

    async remove(id: string){
        const post = await this.postRepository.findOneByOrFail({id});
        return this.postRepository.remove(post);
    }
}