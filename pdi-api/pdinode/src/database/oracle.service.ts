import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import * as oracledb from 'oracledb';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OracleService implements OnModuleInit, OnModuleDestroy {
  private pool: oracledb.Pool;

  constructor(private config: ConfigService) {}

  async onModuleInit() {
    this.pool = await oracledb.createPool({
      user: this.config.get<string>('DB_USER'),
      password: this.config.get<string>('DB_PASSWORD'),
      connectString: this.config.get<string>('DB_CONNECT_STRING'),
      poolMin: 1,
      poolMax: 10,
      poolIncrement: 1,
    });
  }

  async onModuleDestroy() {
    if (this.pool) {
      await this.pool.close(10);
    }
  }

  async executeProcedure(
    procedure: string,
    binds: Record<string, any>,
    options: oracledb.ExecuteOptions = {},
  ) {
    const connection = await this.pool.getConnection();

    try {
      const result = await connection.execute(
        procedure,
        binds,
        {
          autoCommit: false,
          outFormat: oracledb.OUT_FORMAT_OBJECT,
          ...options,
        },
      );

      await connection.commit();
      return result;
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      await connection.close();
    }
  
  
  
  
  
  }


async executeProcedureWithCursor(
  sql: string,
  binds: any,
) {
  const connection = await this.pool.getConnection();

  try {
    const result = await connection.execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
    });

    const cursor = result.outBinds.p_out_cursor;

    if (!cursor) return [];

    const rows = await cursor.getRows(); // fetch ALL
    await cursor.close();

    return rows;
  } finally {
    await connection.close(); // ✅ close AFTER reading
  }
}

async executeProcedureWCursors(
  sql: string,
  binds: any,
): Promise<Record<string, any[]>> {
  const connection = await this.pool.getConnection();

  try {
    const result = await connection.execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
    });

    const out = result.outBinds;
    if (!out) return {};

    const data: Record<string, any[]> = {};

    for (const key of Object.keys(out)) {
      const rs = out[key];

      if (rs && typeof rs.getRows === 'function') {
        const rows = await rs.getRows(1000);
        await rs.close();
        data[key] = rows;
      }
    }

    return data;
  } finally {
    await connection.close();
  }
}





}
