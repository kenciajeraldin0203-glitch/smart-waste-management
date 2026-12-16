import { Router } from 'express';
import mongoose from 'mongoose';
import WasteReport from '../models/WasteReport.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = Router();
const wasteTypes = ['Household', 'Plastic', 'Construction', 'Other'];
const statuses = ['Reported', 'In Progress', 'Collected'];

router.use(protect);

router.get('/', async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { reportedBy: req.user._id };
    if (req.user.role === 'admin' && req.query.status && statuses.includes(req.query.status)) filter.status = req.query.status;
    const reports = await WasteReport.find(filter).populate('reportedBy', 'name email').sort({ reportedAt: -1 });
    res.json(reports);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { area, landmark, description, wasteType } = req.body;
    if (!area?.trim() || !landmark?.trim() || !description?.trim() || !wasteTypes.includes(wasteType))
      return res.status(400).json({ message: 'Enter all required fields and choose a valid waste type' });
    if (description.trim().length < 10) return res.status(400).json({ message: 'Description must be at least 10 characters' });
    const report = await WasteReport.create({ area, landmark, description, wasteType, reportedBy: req.user._id });
    res.status(201).json(report);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid report ID' });
    const report = await WasteReport.findOne({ _id: req.params.id, reportedBy: req.user._id });
    if (!report) return res.status(404).json({ message: 'Report not found' });
    if (report.status !== 'Reported') return res.status(403).json({ message: 'Only reports with Reported status can be edited' });
    const { area, landmark, description, wasteType } = req.body;
    if (!area?.trim() || !landmark?.trim() || !description?.trim() || description.trim().length < 10 || !wasteTypes.includes(wasteType))
      return res.status(400).json({ message: 'Please provide valid report details' });
    Object.assign(report, { area, landmark, description, wasteType });
    await report.save();
    res.json(report);
  } catch (err) { next(err); }
});

router.patch('/:id/status', adminOnly, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid report ID' });
    if (!statuses.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' });
    const report = await WasteReport.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).populate('reportedBy', 'name email');
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid report ID' });
    const filter = req.user.role === 'admin' ? { _id: req.params.id } : { _id: req.params.id, reportedBy: req.user._id, status: 'Reported' };
    const report = await WasteReport.findOneAndDelete(filter);
    if (!report) return res.status(404).json({ message: 'Report not found or cannot be deleted' });
    res.json({ message: 'Report deleted successfully' });
  } catch (err) { next(err); }
});

export default router;
