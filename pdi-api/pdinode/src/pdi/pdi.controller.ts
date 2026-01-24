import { Controller, Get,Post, UseGuards,Body,Query, HttpStatus, HttpCode } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { MPdiRequestDto } from './dto/m-pdi-request-dto';
import { TAuthenticateUser } from './dto/t-autheticate-dto';
import { MGetTasksPssEquip } from './dto/m-get-tasks-pss-equip-dto';
import { MChangePass } from './dto/m-change-pass-dto';
import { PdiService } from './pdi.service';


@Controller('pdi')
export class PdiController {
  //@UseGuards(AuthGuard)s 
   constructor(private pdiservice:PdiService ) {}
 
 // Health Check API
  @Get('health')
  healthCheck() {
    return { status: 'OK'
     };
  }

// Post task Details
@Post('PostTaskDetails')
createPdi(@Body() dto: MPdiRequestDto) {
  return {
    message: 'PDI received successfully',
    checklistCount: dto.ChecklistData.length,
  };
}
//Login Api
 @Post('api/values/Authenticate')
 @HttpCode(HttpStatus.OK)
  async authenticateUser(@Body() dto: TAuthenticateUser ) {
    const { LoginID, Password, Discom } = dto;
console.log(LoginID);
console.log(Password);
console.log(Discom);
    return await this.pdiservice.authenticateUser(
      LoginID,
      Password,
      Discom,
    );
  }

//Fetch Master
@Get('api/values/GetMaster')
 @HttpCode(HttpStatus.OK)
getMaster( 
  @Query('StrLoginId') loginId: string,
  @Query('Discom') discom: string)
   {
 return this.pdiservice.getMaster(loginId, discom);
}
 
// Get Task Details Task Id Wise
@Get('api/values/GetTaskIdDetails')
@HttpCode(HttpStatus.OK)
getTaskIdDetails( @Query('StrTaskNo') StrTaskNo: string )
{
  return this.pdiservice.getTaskIdDetails(StrTaskNo);
}
 
//Get Task Details Pss Wise
@Post('api/values/GetTasksPssEquipmentWise')
@HttpCode(HttpStatus.OK)
getTasksPssEquipmentWise(@Body() dto: MGetTasksPssEquip) {
  return this.pdiservice.getTasksPssEquipmentWise(dto.FromDate,dto.ToDate,dto.Pss,dto.EquipmentID,dto.Discom);


}

//Fetch Current Version
@Get('api/values/GetCurrentVersion')
@HttpCode(HttpStatus.OK)
getCurrentVersion(@Query('Discom') Discom: string ) {
  return this.pdiservice.getCurrentVersion(Discom);
}

//Change Password
@Post('api/values/ChangePassword')
@HttpCode(HttpStatus.OK)
changePassword(@Body() dto: MChangePass) {
  return {
    message: 'Inside Change pass'
    
  };
}







}
