import mongoose, { Document, Schema } from "mongoose";

export type UserRole =
  | "Admin"
  | "SalesManager"
  | "FieldRep"
  | "Telecaller"
  | "Custom";

export interface IPermission {
  [module: string]: string[];
}

export interface IActivityLog {
  action: string;
  module: string;
  timestamp: Date;
  ip?: string;
  device?: string;
}

export interface ILeave {
  type: "Sick" | "Casual" | "Other";
  from: Date;
  to: Date;
  status: "Pending" | "Approved" | "Rejected";
  approvedBy?: mongoose.Types.ObjectId;
}

export interface IUser extends Document {
  name: string;
  email: string;
  mobile?: string;
  password?: string;
  // otp?: string; // add after adding the SMTP for the OTP
  deviceId?: string;
  is2FAEnabled: boolean;

  role: UserRole;
  permissions: IPermission;

  manager?: mongoose.Types.ObjectId;
  team: mongoose.Types.ObjectId[];

  region: string;
  zone?: string;
  territory?: string;

  activityLogs: IActivityLog[];
  leaves: ILeave[];

  isActive: boolean;
  token: string;

  matchPassword(enteredPassword: string): Promise<boolean>;
}

// ===== Schema =====
const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },

    email: { type: String, unique: true, sparse: true },
    mobile: { type: String, unique: true, sparse: true },
    password: { type: String },
    // otp: { type: String }, // add after adding the SMTP for the OTP
    deviceId: { type: String },
    is2FAEnabled: { type: Boolean, default: false },

    role: {
      type: String,
      enum: ["Admin", "SalesManager", "FieldRep", "Telecaller", "Custom"],
      default: "FieldRep",
    },
    permissions: {
      type: Map,
      of: [String],
      default: {},
    },

    manager: { type: Schema.Types.ObjectId, ref: "User" },
    team: [{ type: Schema.Types.ObjectId, ref: "User" }],

    region: { type: String, required: true },
    zone: { type: String },
    territory: { type: String },

    activityLogs: [
      {
        action: { type: String },
        module: { type: String },
        timestamp: { type: Date, default: Date.now },
        ip: { type: String },
        device: { type: String },
      },
    ],

    leaves: [
      {
        type: {
          type: String,
          enum: ["Sick", "Casual", "Other"],
          default: "Other",
        },
        from: { type: Date },
        to: { type: Date },
        status: {
          type: String,
          enum: ["Pending", "Approved", "Rejected"],
          default: "Pending",
        },
        approvedBy: { type: Schema.Types.ObjectId, ref: "User" },
      },
    ],

    isActive: { type: Boolean, default: true },
    token: { type: String, default: "" },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", userSchema);
