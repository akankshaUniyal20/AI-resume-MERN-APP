import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      unique: [true, "username already taken"],
      required: true,
    },

    email: {
      type: String,
      unique: [true, "Account already exists with this email address"],
      required: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const userModel: Model<IUser> = mongoose.model<IUser>("users", userSchema);

export default userModel;
