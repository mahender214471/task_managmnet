import { Injectable } from '@nestjs/common';
import { LoginDto, SignUpDto } from './dto/auth.dto';
import { User, UserDocument, UserSchema } from 'src/common/db/User.schem';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import bcript from "bcrypt";
import { JwtService } from '@nestjs/jwt';
type SignupServieResult = { status: boolean, message: string, data: null | UserDocument }
type loginServieResult = { status: boolean, message: string, data: null | { user: UserDocument, accessToken?: string } }


@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
    private jwtService: JwtService
  ) { }
  private readonly hashSalt = 10;
  private async hashPassword(password: string): Promise<string> {
    const passwordHash = await bcript.hash(password, this.hashSalt);
    return passwordHash
  };

  private async comparePassword(password: string, passwordHash): Promise<boolean> {
    const result = await bcript.compare(password, passwordHash);
    return result
  }
  async login(loginData: LoginDto): Promise<loginServieResult> {
    const resultConstat: loginServieResult = { status: false, message: "", data: null }
    const isUserExist = await this.userModel.findOne({ email: loginData.email, isDelete: false }).lean();
    if (!isUserExist) {
      resultConstat.status = false;
      resultConstat.message = 'This email not resisterd with us.'
      resultConstat.data = null;
      return resultConstat
    }
    const isPaswordMatch = await this.comparePassword(loginData.password, isUserExist?.password);
    if (!isPaswordMatch) {
      resultConstat.status = false;
      resultConstat.message = 'Please provide a valid password'
      resultConstat.data = null;
      return resultConstat
    }
    const accessToken = this.jwtService.sign(({ email: isUserExist.email, _id: isUserExist._id, logined: Date.now() }))
    resultConstat.status = true;
    resultConstat.message = 'Login succesfully'
    resultConstat.data = { user: isUserExist, accessToken };
    return resultConstat
  }
  async signup(signup: SignUpDto): Promise<SignupServieResult> {
    const resultConstat: SignupServieResult = { status: false, message: "", data: null }
    const isEmailExist = await this.userModel.findOne({ email: signup.email }).lean();
    if (isEmailExist) {
      resultConstat.status = false;
      resultConstat.message = 'This email already resistred with us.'
      resultConstat.data = null;
      return resultConstat
    };
    const passwordHash = await this.hashPassword(signup.password)
    const user = new this.userModel({ ...signup, password: passwordHash });
    await user.save();
    resultConstat.status = true;
    resultConstat.message = 'Your account has created.please login to access you space.'
    resultConstat.data = user;
    return resultConstat
  }
}
