import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, '할일 내용은 필수입니다'],
      trim: true,
      maxlength: [200, '할일은 200자 이내로 입력해주세요'],
    },
    done: {
      type: Boolean,
      default: false,
    },
    doneAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt 자동 생성
  }
);

// 완료 처리 시 doneAt 자동 기록
todoSchema.pre('findOneAndUpdate', function () {
  const update = this.getUpdate();
  if (update.done === true) update.doneAt = new Date();
  if (update.done === false) update.doneAt = null;
});

export default mongoose.model('Todo', todoSchema);
