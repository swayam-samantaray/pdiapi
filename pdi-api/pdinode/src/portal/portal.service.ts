import { Injectable, BadRequestException } from '@nestjs/common';
import { OracleService } from '../database/oracle.service';
import { UserManagementSubmitRequestDto } from './dto/user-management-submit.request.dto';
import { UserManagementSubmitResponseDto } from './dto/user-management-submit.response.dto';

@Injectable()
export class PortalService {

  constructor(
    private readonly oracleService: OracleService,
  ) {}

  /**
   * Generic master loader for User Management & future pages
   * UI calls: /portal/web/user-management/{pageIdentifier}
   */
  async getUserManagementMaster(pageIdentifier: string) {
    switch (pageIdentifier.toLowerCase()) {

      case 'usermaster':
        return this.getUserMasterDummy();

      case 'checklistmaster':
        return this.getChecklistMasterDummy();

      default:
        throw new BadRequestException(
          `Invalid page identifier: ${pageIdentifier}`,
        );
    }
  }

  /**
   * =========================
   * USER MANAGEMENT MASTER
   * =========================
   * Used by:
   * - Add User page
   * - Update User page
   */
  private async getUserMasterDummy() {
    return {
      roles: [
        { code: 'ADMIN', name: 'Administrator' },
        { code: 'USER', name: 'Standard User' },
        { code: 'SUPERVISOR', name: 'Supervisor' },
      ],

      gssPssList: [
        { id: 1, name: 'GSS-101', type: 'GSS' },
        { id: 2, name: 'GSS-203', type: 'GSS' },
        { id: 3, name: 'PSS-001', type: 'PSS' },
        { id: 4, name: 'PSS-412', type: 'PSS' },
      ],
    };
  }

  /**
   * =========================
   * CHECKLIST MASTER (FUTURE)
   * =========================
   * Example for extensibility
   */
  private async getChecklistMasterDummy() {
    return {
      checklistTypes: [
        { code: 'PRE', name: 'Pre Checklist' },
        { code: 'POST', name: 'Post Checklist' },
      ],
      statuses: [
        { code: 'A', name: 'Active' },
        { code: 'I', name: 'Inactive' },
      ],
    };
  }

  /**
   * =========================
   * FUTURE (Oracle Integration)
   * =========================
   *
   * Example of how this will evolve:
   *
   * private async getUserMasterFromDb() {
   *   return this.oracleService.executeProcedureWCursors(
   *     'PKG_PORTAL_USER.GET_USER_MASTER',
   *     {
   *       p_roles_cursor:   { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
   *       p_gsspss_cursor:  { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
   *     },
   * 
   *   */



  /**
 * =========================
 * EMPLOYEE DROPDOWN MASTER
 * =========================
 * Used by:
 * - Update User
 * - Inactivate User
 */
async getEmployeesByDiscom(discom: string) {

  // Dummy data for now
  // Later → Oracle proc call based on discom
  return [
    {
      id: 52299,
      description: 'RAMON',
    },
    {
      id: 52310,
      description: 'AMIT DAS',
    },
    {
      id: 52345,
      description: 'SURESH PATRA',
    },
  ].filter(emp =>
    discom ? true : true, // placeholder, will be DB-driven later
  );
}


async submitUserManagement(
  payload: UserManagementSubmitRequestDto,
): Promise<UserManagementSubmitResponseDto> {
  // validation + oracle call


return{srlno:0,message:'Success',datetime: Date.now().toString()};

}



}
