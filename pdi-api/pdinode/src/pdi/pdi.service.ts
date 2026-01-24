import { Injectable } from '@nestjs/common';
import { OracleService } from '../database/oracle.service';
import * as oracledb from 'oracledb';
import { MPdiRequestDto } from './dto/m-pdi-request-dto';

@Injectable()
export class PdiService {
  constructor(private oracle: OracleService) {}

  async postTaskDetails(dto: MPdiRequestDto) {
    const result = await this.oracle.executeProcedure(
      `
      BEGIN
        PKG_PDI.POST_TASK_DETAILS(
          :p_status,
          :p_task_no,
          :p_discom,
          :p_out_cursor
        );
      END;
      `,
      {
        p_status: dto.Status,
        p_task_no: dto.TaskNo,
        p_discom: dto.discom,
        p_out_cursor: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
      },
    );

    const cursor = result.outBinds.p_out_cursor;
    const rows = await cursor.getRows();
    await cursor.close();

    return rows;
  }

 async authenticateUser(
  loginId: string,
  password: string,
  discom: string,
) {
  const result = await this.oracle.executeProcedureWCursors(
  `
  BEGIN
    PKG_PDI_LOGIN.PROC_PDI_LOGIN(
      :p_login_id,
      :p_password,
      :p_discom,
      :p_out_cursor
    );
  END;
  `,
  {
    p_login_id: loginId,
    p_password: password,
    p_discom: discom,
    p_out_cursor: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
  },
);

const rows = result.p_out_cursor || [];

if (rows.length === 0) {
  return { status: 'User ID does not exist' };
}

return {
  status: 'success',
  LoginId: rows[0].LOGIN_ID,
  LoginSrlno: rows[0].LOGINSRLNO,
  UserName: rows[0].USERNAME,
  RoleId: rows[0].ROLEID,
  Discom: rows[0].DISCOM,
  ServerTime: rows[0].SERVERTIME,
};
}


async getMaster(loginId: string, discom: string) {
    const data = await this.oracle.executeProcedureWCursors(
  `
  BEGIN
    PKG_PDI_APP_SERVICE.GET_PDI_MASTER(
      :p_login_id,
      :p_discom,
      :pss_details_ref,
      :equipment_type_details_ref,
      :equipment_name_details_ref,
      :checklist_details,
      :checklist_option_details
    );
  END;
  `,
  {
    p_login_id: loginId,
    p_discom: discom,

    pss_details_ref: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
    equipment_type_details_ref: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
    equipment_name_details_ref: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
    checklist_details: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
    checklist_option_details: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
  },
);

return {
  PssMaster: data.pss_details_ref,
  EquipmentTypeMaster: data.equipment_type_details_ref,
  EquipmentMaster: data.equipment_name_details_ref,
  ChecklistMaster: data.checklist_details,
  ChecklistOptionsMaster: data.checklist_option_details,
};
}

async getTaskIdDetails(taskId:string)
{
const data = await this.oracle.executeProcedureWCursors(
  `
  BEGIN
    PKG_PDI_APP_SERVICE.GET_TASKID_DETAILS(
      :P_TASK_ID,
      :TASK_DETAILS,
      :TASK_CHECKLIST_DETAILS
    );
  END;
  `,
  {
    P_TASK_ID: taskId,
    TASK_DETAILS: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
    TASK_CHECKLIST_DETAILS: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR }
  },
);

return {
  TASK_DETAILS: data.TASK_DETAILS,
  TASK_CHECKLIST_DETAILS: data.TASK_CHECKLIST_DETAILS,
};
}

async getTasksPssEquipmentWise(fromDt:string,toDt:string,pss:string,equipmentId:string,discom:string)
{
  console.log(`${fromDt} || ${toDt}  || ${pss} || ${equipmentId}  || ${discom}`);

  const data = await this.oracle.executeProcedureWCursors(
  `
  BEGIN
    PKG_PDI_APP_SERVICE.GET_TASKS_PSS_EQUIPMENTWISE(
      :P_FROM_DT,
      :P_TO_DT,
      :P_PSS,
      :P_EQUIPMENT_ID,
      :P_DISCOM,
      :P_TASKS_DETAILS
    );
  END;
  `,
  {
    P_FROM_DT: fromDt,
    P_TO_DT: toDt,
    P_PSS:pss,
    P_EQUIPMENT_ID:equipmentId,
    P_DISCOM:discom,
    P_TASKS_DETAILS: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
    
  },
);

return {
  TASK_DETAILS: data.P_TASKS_DETAILS,
};



}

async getCurrentVersion(Discom:string)
{
 const data = await this.oracle.executeProcedureWCursors(
  `
  BEGIN
    PKG_PDI_APP_SERVICE.GET_CURRENT_VERSION(
      :P_DISCOM,
      :P_CURRENT_VERSION
    );
  END;
  `,
  {
    P_DISCOM: Discom,
    P_CURRENT_VERSION: { dir: oracledb.BIND_OUT, type: oracledb.CURSOR },
    
  },
);

return data.P_CURRENT_VERSION;
}

}
