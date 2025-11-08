import mongoose from "mongoose";

const matchResultSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    event_id: {
      type: String,
      required: true,
    },
    event_name: {
      type: String,
      required: true,
    },
    market_id: {
      type: String,
      required: true,
    },
    market_name: {
      type: String,
      required: true,
    },
    market_type: {
      type: String,
      required: true,
      enum: ["MATCH_ODDS", "OTHER"], // optional validation
    },
    sport_id: {
      type: Number,
      required: true,
    },
    is_declared: {
      type: Boolean,
      default: false,
    },
    is_roleback: {
      type: Boolean,
      default: false,
    },
    final_result: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

const MatchResult = mongoose.model("MatchResult", matchResultSchema);

export default MatchResult;
