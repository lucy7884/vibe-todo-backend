import { Router } from 'express';
import Todo from '../models/Todo.js';

const router = Router();

// 전체 조회
router.get('/', async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});

// 단건 조회
router.get('/:id', async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ error: '할일을 찾을 수 없습니다' });
  res.json(todo);
});

// 생성
router.post('/', async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: '할일 내용은 필수입니다' });
  const todo = await Todo.create({ title });
  res.status(201).json(todo);
});

// 수정 (제목 변경 또는 완료 토글)
router.put('/:id', async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!todo) return res.status(404).json({ error: '할일을 찾을 수 없습니다' });
  res.json(todo);
});

// 삭제
router.delete('/:id', async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ error: '할일을 찾을 수 없습니다' });
  res.json({ deleted: req.params.id });
});

export default router;
