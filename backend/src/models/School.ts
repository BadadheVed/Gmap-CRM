import mongoose, { Document, Schema } from "mongoose";

export type SchoolCategory = "Cold" | "Warm" | "Hot";

export interface IDecisionMaker {
  name: string;
  designation: string;
  contact: string; // email / phone
}

export interface ISchoolDocument {
  filename: string;
  fileUrl: string;
  fileType: string; // pdf, doc, image
  uploadedAt: Date;
  uploadedBy: mongoose.Types.ObjectId;
}

export interface ISchool extends Document {
  name: string;
  address: string;
  geo: {
    lat: number;
    lng: number;
  };
  board?: string;
  grades?: string[];
  trustGroup?: string;

  decisionMakers: IDecisionMaker[];

  phone?: string;
  email?: string;
  contactInfo?: {
    website?: string;
  };

  interests?: string[];
  customFields?: Record<string, any>;

  category: SchoolCategory;
  tags?: string[];
  dynamicLists?: string[];

  documents: ISchoolDocument[];
  photos: ISchoolDocument[];

  createdBy: mongoose.Types.ObjectId;
  isActive: boolean;
}

const schoolSchema = new Schema<ISchool>(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    geo: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    board: { type: String },
    grades: [{ type: String }],
    trustGroup: { type: String },

    decisionMakers: [
      {
        name: String,
        designation: String,
        contact: String,
      },
    ],

    phone: { type: String },
    email: { type: String },

    contactInfo: {
      website: String,
    },

    interests: [{ type: String }],
    customFields: { type: Map, of: Schema.Types.Mixed },

    category: {
      type: String,
      enum: ["Cold", "Warm", "Hot"],
      default: "Cold",
    },
    tags: [{ type: String, default: "Initiated" }],
    dynamicLists: [{ type: String }],

    documents: [
      {
        filename: String,
        fileUrl: String,
        fileType: String,
        uploadedAt: { type: Date, default: Date.now },
        uploadedBy: { type: Schema.Types.ObjectId, ref: "User" },
      },
    ],
    photos: [
      {
        filename: String,
        fileUrl: String,
        fileType: String,
        uploadedAt: { type: Date, default: Date.now },
        uploadedBy: { type: Schema.Types.ObjectId, ref: "User" },
      },
    ],

    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const School = mongoose.model<ISchool>("School", schoolSchema);
export default School;
