import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class LoginDto {
        @ApiProperty({ example: 'secret_password', description: 'The password of the user' })
        @IsString()
        @IsNotEmpty()
        @Length(6, 18)
        @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/, {
            message: 'Password must contain at least one letter and one number',
        })
        password: string;
    
        @ApiProperty({ example: 'john@example.com', description: 'The email of the user' })
        @IsString()
        @IsNotEmpty()
        @IsEmail()
        email: string;
}
