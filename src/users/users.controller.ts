import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { UsersService } from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { CreateUserDto } from "./dto/create-user.dto";


@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Get()
    findAll(@Query('page') page: number, @Query('limit') limit: number) {
        return this.usersService.findAll(page, limit);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.usersService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto : UpdateUserDto){
        return this.usersService.update(id, dto);
    }

    @Post()
    create(@Body() dto : CreateUserDto){
        return this.usersService.create(dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string){
        return this.usersService.remove(id);
    }
}   