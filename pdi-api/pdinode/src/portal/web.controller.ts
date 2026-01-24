import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PortalService } from './portal.service';
import { UserManagementSubmitRequestDto } from './dto/user-management-submit.request.dto';
import { UserManagementSubmitResponseDto } from './dto/user-management-submit.response.dto';

@Controller('portal/web')
export class WebController {

  constructor(private readonly portalService: PortalService) {}

  /**
   * Master data for User Management page
   * (GSS/PSS, Employees, Roles, etc.)
   */
 @Get('user-management/:pageId')
getUserManagementMaster(@Param('pageId') pageId: string) {
  return this.portalService.getUserManagementMaster(pageId);
}


 /**
   * Load employees for dropdown (Update / Inactive)
   */
  @Get('user-management/getemp/:discom')
  getEmployeesByDiscom(
    @Param('discom') discom: string,
  ) {
    return this.portalService.getEmployeesByDiscom(discom);
  }


@Post('user-management/submit')
submitUserManagement(
  @Body() payload: UserManagementSubmitRequestDto,
): Promise<UserManagementSubmitResponseDto> {
  return this.portalService.submitUserManagement(payload);
}




}
