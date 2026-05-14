import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBlacklistToken extends Document {
  token: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const blacklistTokenSchema: Schema<IBlacklistToken> = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "token is required to be added in blacklist"],
    },
  },
  {
    timestamps: true,
  }
);

const tokenBlacklistModel: Model<IBlacklistToken> = mongoose.model<IBlacklistToken>(
  "blacklistTokens",
  blacklistTokenSchema
);

export default tokenBlacklistModel;