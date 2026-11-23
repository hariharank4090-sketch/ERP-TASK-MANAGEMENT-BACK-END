import { describe, it, expect, vi } from 'vitest';
import {
  getAllTaskDetails,
  getTaskDetailById,
  updateTaskDetail,
  deleteTaskDetail,
} from '../../../src/controllers/masters/taskManagement/projectScheduleEmp.controller';
import type { Request } from 'express';

const mockResponse = () => {
  const res: any = {
    locals: {},
  };
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

describe('Project Schedule Employee (Task Details) Controller', () => {
  it('exposes task details handlers', () => {
    expect(typeof getAllTaskDetails).toBe('function');
    expect(typeof getTaskDetailById).toBe('function');
    expect(typeof updateTaskDetail).toBe('function');
    expect(typeof deleteTaskDetail).toBe('function');
  });

  it('handles invalid ID in getTaskDetailById', async () => {
    const req = { params: { id: 'invalid' } } as unknown as Request;
    const res = mockResponse();

    await getTaskDetailById(req, res);

    expect([400, 500]).toContain(res.status.mock.calls[0][0]);
  });

  it('filters by camelCase schId in SQL and caches schedule column metadata', async () => {
    const mockQuery = vi.fn().mockImplementation((sql: string) => {
      if (sql.includes('sys.columns')) {
        return Promise.resolve([{ name: 'Ticket_Id' }, { name: 'Update_Date' }]);
      }
      return Promise.resolve([
        {
          Id: 10,
          Project_Id: 1,
          Sch_Id: 55,
          Task_Id: 20,
          Emp_Id: 3,
          Task_Assign_dt: '2026-11-21T00:00:00.000Z',
          Task_Name: 'Sample Task',
        },
      ]);
    });

    const req1 = {
      query: { schId: '55' },
      currentDBName: 'TEST_DB_SCH_FILTER',
      companyDB: { query: mockQuery },
    } as unknown as Request;
    const res1 = mockResponse();

    await getAllTaskDetails(req1, res1);

    expect(res1.status).toHaveBeenCalledWith(200);
    const selectCall = mockQuery.mock.calls.find(c => String(c[0]).includes('FROM tbl_Task_Details'));
    expect(selectCall).toBeDefined();
    expect(String(selectCall![0])).toContain('td.Sch_Id = :Sch_Id');
    expect(selectCall![1].replacements).toMatchObject({ Sch_Id: 55 });

    // Second call with different schId should reuse cached sys.columns flags
    const req2 = {
      query: { schId: '56' },
      currentDBName: 'TEST_DB_SCH_FILTER',
      companyDB: { query: mockQuery },
    } as unknown as Request;
    const res2 = mockResponse();

    await getAllTaskDetails(req2, res2);

    const sysColsCalls = mockQuery.mock.calls.filter(c => String(c[0]).includes('sys.columns'));
    expect(sysColsCalls).toHaveLength(1);
  });
});
