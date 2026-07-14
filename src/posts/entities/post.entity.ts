import { User } from "src/users/entities/user.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";



@Entity('posts')
export class Post { 
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
    @Column({type: 'uuid'})
    userId: string;

    @Column({type: 'varchar', length: 255})
    title: string;

    @Column({type: 'text', nullable: true})
    content: string;

    @Column({type: 'boolean', default: false})
    isPublished: boolean;

    @ManyToOne(() => User, (user) => user.posts , {onDelete: 'CASCADE'})
    user: User;


}
