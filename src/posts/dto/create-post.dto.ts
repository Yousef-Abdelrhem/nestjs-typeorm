import { IsString, IsOptional, IsBoolean, IsNotEmpty, IsUUID } from 'class-validator';
export class CreatePostDto {   
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsOptional()
    content?: string;

    @IsBoolean()
    @IsOptional()
    isPublished?: boolean;

    @IsUUID()
    @IsNotEmpty()
    userId: string;
}
