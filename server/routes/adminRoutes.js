import express from 'express';
import { requireAdmin } from '../middleware/auth.js';
import CompanyProfile from '../models/CompanyProfile.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Client from '../models/Client.js';
import GalleryItem from '../models/GalleryItem.js';
import Inquiry from '../models/Inquiry.js';

const router = express.Router();
router.use(requireAdmin);

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Dashboard summary
router.get('/overview', async (_req, res, next) => {
  try {
    const [projectsCount, servicesCount, clientsCount, galleryCount, inquiriesCount, newInquiriesCount] =
      await Promise.all([
        Project.countDocuments(),
        Service.countDocuments(),
        Client.countDocuments(),
        GalleryItem.countDocuments(),
        Inquiry.countDocuments(),
        Inquiry.countDocuments({ status: 'New' })
      ]);
    res.json({
      projectsCount,
      servicesCount,
      clientsCount,
      galleryCount,
      inquiriesCount,
      newInquiriesCount
    });
  } catch (err) {
    next(err);
  }
});

// Company profile update
router.put('/company', async (req, res, next) => {
  try {
    const updated = await CompanyProfile.findOneAndUpdate(
      { singletonKey: 'main' },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// Projects CRUD
router.post('/projects', async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (!body.slug) body.slug = slugify(body.title);
    if (Array.isArray(body.workPackages)) {
      body.workPackagesCount = body.workPackages.length;
    }
    const created = await Project.create(body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/projects/:id', async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (Array.isArray(body.workPackages)) {
      body.workPackagesCount = body.workPackages.length;
    }
    const updated = await Project.findByIdAndUpdate(req.params.id, body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Project not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/projects/:id', async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (err) {
    next(err);
  }
});

// Services CRUD
router.post('/services', async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (!body.slug) body.slug = slugify(body.title);
    const created = await Service.create(body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/services/:id', async (req, res, next) => {
  try {
    const updated = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Service not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/services/:id', async (req, res, next) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (err) {
    next(err);
  }
});

// Clientele CRUD
router.post('/clientele', async (req, res, next) => {
  try {
    const created = await Client.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/clientele/:id', async (req, res, next) => {
  try {
    const updated = await Client.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Client entry not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/clientele/:id', async (req, res, next) => {
  try {
    const deleted = await Client.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Client entry not found' });
    res.json({ message: 'Client entry deleted' });
  } catch (err) {
    next(err);
  }
});

// Gallery CRUD
router.post('/gallery', async (req, res, next) => {
  try {
    const created = await GalleryItem.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.delete('/gallery/:id', async (req, res, next) => {
  try {
    const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Gallery photo not found' });
    res.json({ message: 'Gallery photo deleted' });
  } catch (err) {
    next(err);
  }
});

// Inquiries management
router.get('/inquiries', async (_req, res, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
    res.json(inquiries);
  } catch (err) {
    next(err);
  }
});

router.patch('/inquiries/:id', async (req, res, next) => {
  try {
    const { status } = req.body;
    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Inquiry not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/inquiries/:id', async (req, res, next) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Inquiry not found' });
    res.json({ message: 'Inquiry deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;

