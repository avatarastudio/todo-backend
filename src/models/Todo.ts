import mongoose, { type InferSchemaType } from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, maxlength: 200 },
    completed: { type: Boolean, required: true, default: false },
  },
  { timestamps: true },
);

export type Todo = InferSchemaType<typeof todoSchema> & {
  _id: mongoose.Types.ObjectId;
};

type TodoModelType = mongoose.Model<Todo>;

export const TodoModel =
  (mongoose.models.Todo as TodoModelType | undefined) ??
  mongoose.model<Todo>("Todo", todoSchema);

