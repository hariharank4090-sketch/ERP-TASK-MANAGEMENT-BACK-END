import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { z, ZodError } from 'zod';
import {
  created,
  updated,
  deleted,
  servError,
  notFound,
} from '../../../responseObject';
import {
  initLeaveModel,
  formatLeaveForResponse,
  leaveCreateSchema,
  permissionCreateSchema,
  leaveUpdateSchema,
  leaveQuerySchema,
  leaveIdSchema,
  LeaveQueryParams,
  formatDateForSQLServer,
  formatDateTimeForSQLServer,
} from '../../../models/masters/leave/leave.model';

// ─── Zod Validation Helper ────────────────────────────────────────────────────
const validateWithZod = <T>(
  schema: any,
  data: any
): { success: boolean; data?: T; errors?: Array<{ field: string; message: string }> } => {
  try {
    const validatedData = schema.parse(data);
    return { success: true, data: validatedData };
  } catch (error: any) {
    if (error instanceof ZodError) {
      const zodIssues = error.issues || (error as any).errors || [];
      return {
        success: false,
        errors: zodIssues.map((err: any) => ({
          field: Array.isArray(err.path) ? err.path.join('.') : String(err.path || 'unknown'),
          message: err.message || 'Validation error',
        })),
      };
    }
    return {
      success: false,
      errors: [{ field: 'unknown', message: 'Validation failed' }],
    };
  }
};

// ─── Model Helper ─────────────────────────────────────────────────────────────
const getLeaveModel = (req: Request) => {
  const sequelize = (req as any).companyDB;
  if (!sequelize) throw new Error('Database connection not available');
  return initLeaveModel(sequelize);
};

// ─── Permission Check ─────────────────────────────────────────────────────────
const checkUserPermission = (req: Request, permission?: string): boolean => {
  const user = (req as any).user;
  if (!user) return false;
  if (user.UserTypeId === 0) return true;

  if (permission === 'create_leave' && !(Number(user.UserTypeId) >= 1)) return false;
  if (permission === 'delete_leave' && user.UserTypeId !== 1) return false;
  if (permission === 'view_leave' && !(Number(user.UserTypeId) >= 1)) return false;
  if (permission === 'approve_leave' && ![1, 2].includes(user.UserTypeId)) return false;

  return true;
};

const handleForbiddenError = (res: Response, msg?: string) =>
  res.status(403).json({
    success: false,
    message: msg || 'Access denied. You do not have permission to perform this action.',
    error: 'FORBIDDEN',
  });

// ─── GET All Leaves ───────────────────────────────────────────────────────────
export const getLeaveList = async (req: Request, res: Response) => {
  try {
    if (!checkUserPermission(req, 'view_leave')) {
      return handleForbiddenError(res, 'You do not have permission to view leave records');
    }

    const Leave = getLeaveModel(req);

    const validation = validateWithZod<LeaveQueryParams>(leaveQuerySchema, req.query);
    if (!validation.success) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const { UserId, UserTypeId, FromDate, ToDate } = validation.data!;

    const whereClause: any = {};

    const user = req.user;
    const isStaff = ![0, 1].includes(Number(user?.UserTypeId));
    if (isStaff) {
      const userId = Number(user?.Global_User_ID);
      if (!Number.isInteger(userId) || userId <= 0) {
        return handleForbiddenError(res, 'A valid user is required to view leave records');
      }
      whereClause[Op.or] = [{ User_Id: userId }, { InCharge: userId }];
    } else if (UserId && UserId !== 0) {
      whereClause.User_Id = UserId;
    }

    if (FromDate) {
      whereClause.FromDate = { [Op.gte]: new Date(FromDate) };
    }
    if (ToDate) {
      whereClause.ToDate = { [Op.lte]: new Date(ToDate) };
    }

    const leaves = await Leave.findAll({
      where: whereClause,
      order: [['Id', 'DESC']],
    });

    const formatted = leaves.map((l) => formatLeaveForResponse(l));

    return res.status(200).json({
      success: true,
      message: 'Leave records retrieved successfully',
      data: formatted,
      totalRecords: formatted.length,
    });
  } catch (error: any) {
    console.error('Error fetching leave list:', error);
    return servError(error, res);
  }
};

// ─── GET Leave By ID ──────────────────────────────────────────────────────────
export const getLeaveById = async (req: Request, res: Response) => {
  try {
    if (!checkUserPermission(req, 'view_leave')) {
      return handleForbiddenError(res, 'You do not have permission to view leave records');
    }

    const Leave = getLeaveModel(req);

    const validation = validateWithZod<{ Id: number }>(leaveIdSchema, { Id: parseInt(req.params.id) });
    if (!validation.success) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const leave = await Leave.findByPk(validation.data!.Id);
    if (!leave) return notFound(res, 'Leave record not found');

    return res.status(200).json({
      success: true,
      message: 'Leave record retrieved successfully',
      data: formatLeaveForResponse(leave),
    });
  } catch (error: any) {
    console.error('Error fetching leave by ID:', error);
    return servError(error, res);
  }
};

// ─── GET Approve Data ─────────────────────────────────────────────────────────
export const getApproveData = async (req: Request, res: Response) => {
  try {
    if (!checkUserPermission(req, 'approve_leave')) {
      return handleForbiddenError(res, 'You do not have permission to view approve data');
    }

    const Leave = getLeaveModel(req);
    const { userId } = req.query;

    if (!userId || isNaN(Number(userId))) {
      return res.status(400).json({ success: false, message: 'Valid userId is required' });
    }

    const leaves = await Leave.findAll({
      where: { InCharge: Number(userId) },
      order: [['Id', 'DESC']],
    });

    const formatted = leaves.map((l) => formatLeaveForResponse(l));

    return res.status(200).json({
      success: true,
      message: 'Approve data retrieved successfully',
      data: formatted,
      totalRecords: formatted.length,
    });
  } catch (error: any) {
    console.error('Error fetching approve data:', error);
    return servError(error, res);
  }
};

// ─── GET Leave Statistics ─────────────────────────────────────────────────────
export const getLeaveStatistics = async (req: Request, res: Response) => {
  try {
    if (!checkUserPermission(req, 'view_leave')) {
      return handleForbiddenError(res, 'You do not have permission to view leave statistics');
    }

    const Leave = getLeaveModel(req);

    const [total, pending, approved, rejected] = await Promise.all([
      Leave.count(),
      Leave.count({ where: { Status: 'Pending' } }),
      Leave.count({ where: { Status: 'Approved' } }),
      Leave.count({ where: { Status: 'Rejected' } }),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Leave statistics retrieved successfully',
      data: {
        total,
        pending: { count: pending, text: 'Pending' },
        approved: { count: approved, text: 'Approved' },
        rejected: { count: rejected, text: 'Rejected' },
      },
    });
  } catch (error: any) {
    console.error('Error fetching leave statistics:', error);
    return servError(error, res);
  }
};

// ─── POST Apply Leave (CORRECTED - Direct data structure) ─────────────────────
export const applyLeave = async (req: Request, res: Response) => {
  try {
    if (!checkUserPermission(req, 'create_leave')) {
      return handleForbiddenError(res, 'You do not have permission to apply leave');
    }

    const sequelize = (req as any).companyDB;
    if (!sequelize) throw new Error('Database connection not available');
    
    const schema = req.body?.Kind === 'Permission' ? permissionCreateSchema : leaveCreateSchema;
    const validation = validateWithZod<z.output<typeof schema>>(schema, req.body);
    if (!validation.success) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const leaveData = validation.data!;
    
    // Format dates properly for SQL Server
    const fromDate = leaveData.FromDate instanceof Date ? formatDateForSQLServer(leaveData.FromDate) : leaveData.FromDate;
    const toDate = leaveData.ToDate instanceof Date ? formatDateForSQLServer(leaveData.ToDate) : leaveData.ToDate;
    const currentDateTime = formatDateTimeForSQLServer(new Date());
    
    // Use raw SQL query with proper parameter names (colon syntax)
    const sqlQuery = `
      INSERT INTO tbl_Leave_Master 
        (User_Id, FromDate, ToDate, Session, NoOfDays, LeaveType_Id, 
         Department, InCharge, Reason, Created_By, Created_At, Status)
      OUTPUT INSERTED.*
      VALUES 
        (:User_Id, :FromDate, :ToDate, :Session, :NoOfDays, :LeaveType_Id,
         :Department, :InCharge, :Reason, :Created_By, :Created_At, :Status)
    `;

    const result = await sequelize.query(sqlQuery, {
      replacements: {
        User_Id: leaveData.User_Id,
        FromDate: fromDate,
        ToDate: toDate,
        Session: leaveData.Session,
        NoOfDays: leaveData.NoOfDays,
        LeaveType_Id: leaveData.LeaveType_Id,
        Department: leaveData.Department,
        InCharge: leaveData.InCharge,
        Reason: leaveData.Reason,
        Created_By: leaveData.Created_By,
        Created_At: currentDateTime,
        Status: leaveData.Status || 'Pending'
      },
      type: sequelize.QueryTypes.INSERT,
      plain: true
    });

    // Get the inserted record (handle both array and object results)
    const insertedRecord = Array.isArray(result) ? result[0] : result;
    
    // Format the record to ensure dates are in ISO format
    const formattedRecord = formatLeaveForResponse(insertedRecord);
    
    // Return response matching GET endpoint structure
    return res.status(201).json({
      success: true,
      message: 'Leave applied successfully',
      data: formattedRecord
    });
  } catch (error: any) {
    console.error('Error applying leave:', error);
    
    // Handle specific database errors
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Database validation error',
        errors: error.errors.map((e: any) => ({ field: e.path, message: e.message }))
      });
    }
    
    if (error.original?.number === 241) {
      return res.status(400).json({
        success: false,
        message: 'Date conversion error: Please check date formats',
        error: 'Invalid date format provided'
      });
    }
    
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid reference: User, LeaveType, or Department does not exist'
      });
    }
    
    return servError(error, res);
  }
};

// ─── PUT Update / Approve Leave (CORRECTED) ───────────────────────────────────
export const updateLeave = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    const role = user?.UserTypeId == null ? NaN : Number(user.UserTypeId);
    const actorId = Number(user?.Global_User_ID);
    if (!Number.isInteger(role) || role < 0 || !Number.isInteger(actorId) || actorId <= 0) {
      return handleForbiddenError(res, 'You do not have permission to update leave');
    }
    const isAdmin = role === 0 || role === 1;

    const sequelize = (req as any).companyDB;
    if (!sequelize) throw new Error('Database connection not available');

    const schema = leaveUpdateSchema.extend({
      Status: z.enum(['Pending', 'Approved', 'Rejected', 'Cancelled']).optional().nullable(),
      Department: z.string().max(100).optional().nullable(),
      Reason: z.string().trim().min(1).max(500).optional(),
    });
    const validation = validateWithZod<z.infer<typeof schema>>(schema, req.body);
    if (!validation.success) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const { Id, LeaveType_Id, InCharge, Approver_Reason, Approved_By, Status, Department, Reason } = validation.data!;

    const localUserId = Number(req.localUserId ?? user?.Local_User_ID);
    const canReviewAssignment = role === 2 && Number.isInteger(localUserId) && localUserId > 0;
    // InCharge is selected from the employee list, which uses company employee IDs.
    const assignmentCondition = `User_Id <> InCharge AND EXISTS (
      SELECT 1 FROM tbl_Employee_Master AS employee
      WHERE employee.Emp_Id = tbl_Leave_Master.InCharge
        AND employee.User_Mgt_Id = :LocalUserId
        AND COALESCE(employee.Del_Flag, 0) = 0
    )`;
    const checkQuery = `SELECT Id, User_Id, Status${canReviewAssignment
      ? `, CASE WHEN ${assignmentCondition} THEN 1 ELSE 0 END AS IsAssignedReviewer`
      : ''} FROM tbl_Leave_Master WHERE Id = :Id`;
    const existingRecord = await sequelize.query(checkQuery, {
      replacements: canReviewAssignment ? { Id, LocalUserId: localUserId } : { Id },
      type: sequelize.QueryTypes.SELECT,
    });

    if (!existingRecord || existingRecord.length === 0) {
      return notFound(res, 'Leave record not found');
    }

    const record = existingRecord[0];
    const currentStatus = (record.Status ?? 'Pending').toLowerCase();
    const isPending = currentStatus === 'pending';
    const isOwner = Number(record.User_Id) === actorId;
    if (Status === 'Cancelled') {
      if (!isOwner) {
        return handleForbiddenError(res, 'Only the requester can cancel this leave request');
      }
      if (currentStatus === 'cancelled') {
        return res.status(200).json({ success: true, message: 'Request cancelled' });
      }
      if (!isPending) {
        return res.status(409).json({ success: false, message: 'Only pending requests can be cancelled' });
      }

      const [, affected] = await sequelize.query(`
        UPDATE tbl_Leave_Master
        SET Status = 'Cancelled'
        WHERE Id = :Id AND User_Id = :ActorId
          AND LOWER(COALESCE(Status, 'Pending')) = 'pending'
      `, {
        replacements: { Id, ActorId: actorId },
        type: sequelize.QueryTypes.UPDATE,
      });

      if (affected === 0) {
        return res.status(409).json({ success: false, message: 'The request changed. Refresh and try again.' });
      }
      return res.status(200).json({ success: true, message: 'Request cancelled' });
    }
    if (currentStatus === 'cancelled') {
      return res.status(409).json({ success: false, message: 'This request has been cancelled' });
    }
    const reviewsAssignedRequest = canReviewAssignment && isPending && Number(record.IsAssignedReviewer) === 1;
    const editsOwnRequest = !isAdmin && !reviewsAssignedRequest && isOwner && isPending;
    if (!isAdmin && !editsOwnRequest && !reviewsAssignedRequest) {
      return handleForbiddenError(res, 'You do not have permission to update leave');
    }
    if (editsOwnRequest && ((Status != null && Status !== 'Pending') || Approved_By != null || Approver_Reason)) {
      return handleForbiddenError(res, 'Only an approver can change the leave decision');
    }

    const updateFields: string[] = [];
    const replacements: Record<string, string | number | null> = { Id };
    if (isAdmin && InCharge !== undefined) {
      updateFields.push('InCharge = :InCharge');
      replacements.InCharge = InCharge;
    }
    if (editsOwnRequest && Department !== undefined) {
      updateFields.push('Department = :Department');
      replacements.Department = Department;
    }
    if (editsOwnRequest && Reason !== undefined) {
      updateFields.push('Reason = :Reason');
      replacements.Reason = Reason;
    }
    if (LeaveType_Id !== undefined && !reviewsAssignedRequest) {
      updateFields.push('LeaveType_Id = :LeaveType_Id');
      replacements.LeaveType_Id = LeaveType_Id;
    }
    if (!editsOwnRequest && Approver_Reason !== undefined) {
      updateFields.push('Approver_Reason = :Approver_Reason');
      replacements.Approver_Reason = Approver_Reason;
    }
    if (!editsOwnRequest && (Approved_By !== undefined || (Status && Status !== 'Pending'))) {
      updateFields.push('Approved_By = :Approved_By');
      replacements.Approved_By = Status === 'Pending' || Status === null ? null : actorId;
    }
    if (!editsOwnRequest && Status !== undefined) {
      updateFields.push('Status = :Status');
      updateFields.push('Approved_At = :Approved_At');
      replacements.Status = Status;
      replacements.Approved_At = formatDateTimeForSQLServer(new Date());
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    let accessCondition = "AND LOWER(COALESCE(Status, 'Pending')) <> 'cancelled'";
    if (reviewsAssignedRequest) {
      replacements.LocalUserId = localUserId;
      accessCondition = `AND ${assignmentCondition} AND LOWER(COALESCE(Status, 'Pending')) = 'pending'`;
    } else if (editsOwnRequest) {
      replacements.ActorId = actorId;
      accessCondition = "AND User_Id = :ActorId AND LOWER(COALESCE(Status, 'Pending')) = 'pending'";
    }

    const updateQuery = `
      UPDATE tbl_Leave_Master 
      SET ${updateFields.join(', ')}
      WHERE Id = :Id ${accessCondition}
    `;

    const [, affected] = await sequelize.query(updateQuery, {
      replacements,
      type: sequelize.QueryTypes.UPDATE
    });

    if (affected === 0) {
      return res.status(409).json({ success: false, message: 'The leave request changed. Refresh and try again.' });
    }

    // Fetch updated record
    const selectQuery = `SELECT * FROM tbl_Leave_Master WHERE Id = :Id`;
    const updatedRecord = await sequelize.query(selectQuery, {
      replacements: { Id },
      type: sequelize.QueryTypes.SELECT,
      plain: true
    });

    // Format the response
    const formattedRecord = formatLeaveForResponse(updatedRecord);

    return res.status(200).json({
      success: true,
      message: 'Leave updated successfully',
      data: formattedRecord,
    });
  } catch (error: any) {
    console.error('Error updating leave:', error);
    return servError(error, res);
  }
};

// ─── DELETE Leave ─────────────────────────────────────────────────────────────
export const deleteLeave = async (req: Request, res: Response) => {
  try {
    if (!checkUserPermission(req, 'delete_leave')) {
      return handleForbiddenError(res, 'You do not have permission to delete leave records');
    }

    const sequelize = (req as any).companyDB;
    if (!sequelize) throw new Error('Database connection not available');

    const validation = validateWithZod<{ Id: number }>(leaveIdSchema, { Id: req.body.Id });
    if (!validation.success) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const { Id } = validation.data!;

    const deleteQuery = `DELETE FROM tbl_Leave_Master WHERE Id = :Id`;
    const result = await sequelize.query(deleteQuery, {
      replacements: { Id },
      type: sequelize.QueryTypes.DELETE
    });

    if (result[1] === 0) {
      return notFound(res, 'Leave record not found');
    }

    return res.status(200).json({
      success: true,
      message: 'Leave record deleted successfully',
    });
  } catch (error: any) {
    console.error('Error deleting leave:', error);
    return servError(error, res);
  }
};

// ─── GET Status Options ───────────────────────────────────────────────────────
export const getStatusOptions = async (req: Request, res: Response) => {
  try {
    const statusOptions = [
      { value: 'Pending', label: 'Pending' },
      { value: 'Approved', label: 'Approved' },
      { value: 'Rejected', label: 'Rejected' },
    ];

    const sessionOptions = [
      { value: 'FN', label: 'FN (Fore Noon)' },
      { value: 'AN', label: 'AN (After Noon)' },
      { value: 'Full', label: 'Full Day' },
    ];

    return res.status(200).json({
      success: true,
      message: 'Status options retrieved successfully',
      data: { statusOptions, sessionOptions },
    });
  } catch (error: any) {
    console.error('Error fetching status options:', error);
    return servError(error, res);
  }
};
