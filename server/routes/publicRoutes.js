import express from 'express';
import CompanyProfile from '../models/CompanyProfile.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Client from '../models/Client.js';
import GalleryItem from '../models/GalleryItem.js';
import Inquiry from '../models/Inquiry.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

const router = express.Router();
const inquiryLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many inquiries submitted from this address. Please try again later.'
});

// GET /api/health
router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Sumrun Infratech API' });
});

// GET /api/company
router.get('/company', async (_req, res, next) => {
  try {
    const profile = await CompanyProfile.findOne({ singletonKey: 'main' }).lean();
    if (!profile) {
      return res.status(404).json({ message: 'Company profile not found' });
    }
    res.json(profile);
  } catch (err) {
    next(err);
  }
});

// GET /api/services
router.get('/services', async (_req, res, next) => {
  try {
    const services = await Service.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
    res.json(services);
  } catch (err) {
    next(err);
  }
});

// GET /api/projects (supports ?status=&state=&search=)
router.get('/projects', async (req, res, next) => {
  try {
    const { status, state, search } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (state && state !== 'All') filter.state = state;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { title: regex },
        { location: regex },
        { state: regex },
        { sector: regex },
        { workPackages: regex }
      ];
    }
    const projects = await Project.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:slug
router.get('/projects/:slug', async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug }).lean();
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (err) {
    next(err);
  }
});

// GET /api/clientele (supports ?category=)
router.get('/clientele', async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    const clients = await Client.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
    res.json(clients);
  } catch (err) {
    next(err);
  }
});

// GET /api/gallery (supports ?site=)
router.get('/gallery', async (req, res, next) => {
  try {
    const { site } = req.query;
    const filter = {};
    if (site && site !== 'All') filter.siteName = site;
    const items = await GalleryItem.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

// POST /api/inquiries
router.post('/inquiries', inquiryLimiter, async (req, res, next) => {
  try {
    const { fullName, organization, email, phone, serviceInterest, projectLocation, message } = req.body;
    if (!fullName || !email || !phone || !serviceInterest || !message) {
      return res.status(400).json({
        message: 'Please provide full name, email, phone number, service interest, and project details.'
      });
    }
    const inquiry = await Inquiry.create({
      fullName: String(fullName).trim(),
      organization: String(organization || '').trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      serviceInterest: String(serviceInterest).trim(),
      projectLocation: String(projectLocation || '').trim(),
      message: String(message).trim()
    });
    res.status(201).json({
      message: 'Your inquiry has been recorded. Our engineering desk will respond shortly.',
      referenceId: inquiry._id,
      inquiry
    });
  } catch (err) {
    next(err);
  }
});

export default router;

