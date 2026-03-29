import mongoose, { Schema, Types } from "mongoose";

interface WeatherDocument {
  _id: Types.ObjectId;
  city: string;
  temperature: number;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const mongooseWeatherSchema = new Schema<WeatherDocument>(
  {
    city: { type: String, required: true, unique: true },
    temperature: { type: Number, required: true },
    description: { type: String, required: true },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
    },
  },
);

const WeatherModel = mongoose.model<WeatherDocument>(
  "Weather",
  mongooseWeatherSchema,
);

export { WeatherDocument, WeatherModel };
