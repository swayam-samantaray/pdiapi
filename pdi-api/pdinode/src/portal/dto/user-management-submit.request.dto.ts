export type UserOperationType = 'ADD' | 'UPDATE' | 'INACTIVE';

export class GssPssMappingDto {
  gsspssCd: number;
}

export class UserManagementSubmitRequestDto {
  /**
   * Operation Type
   * ADD | UPDATE | INACTIVE
   */
  opTyp: UserOperationType;

  /**
   * Mandatory for ADD & UPDATE
   */
  empName: string;

  /**
   * Employee Code / ID
   */
  empID: string;

  /**
   * Email ID
   */
  mailId: string;

  /**
   * Login ID
   */
  loginId: string;

  /**
   * Password
   * Mandatory for ADD
   */
  pass?: string;

  /**
   * Role Code
   */
  role: string;

  /**
   * Expiry Date (ISO or DD-MM-YYYY as agreed)
   */
  expiryDate?: string;

  /**
   * GSS / PSS Access Mapping
   */
  gssPSS: GssPssMappingDto[];

  /**
   * DISCOM Code
   */
  discom: string;

  /**
   * SRLNO
   * Mandatory for UPDATE & INACTIVE
   */
  srlno: number;
}
