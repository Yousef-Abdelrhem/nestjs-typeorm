import { IsBoolean, IsOptional, IsString, IsUUID } from "class-validator";


export class UpdatePostDto {   
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    content: string;

    @IsBoolean()
    @IsOptional()
    isPublished: boolean;

    @IsString()
    @IsUUID()
    @IsOptional()
    userId: string;
}