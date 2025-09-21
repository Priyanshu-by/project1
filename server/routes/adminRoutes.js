import express from 'express';
import { Admin } from '../models/Admin.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all admins (Super Admin only)
router.get('/', authenticate, authorize('superadmin'), async (req, res) => {
  try {
    const admins = await Admin.find({ role: 'normal' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      admins
    });
  } catch (error) {
    console.error('Get admins error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch admins'
    });
  }
});

// Remove admin (Super Admin only)
router.delete('/:id', authenticate, authorize('superadmin'), async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findById(id);
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin not found'
      });
    }

    if (admin.role === 'main') {
      return res.status(400).json({
        success: false,
        message: 'Cannot remove super admin'
      });
    }

    await Admin.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Admin removed successfully'
    });
  } catch (error) {
    console.error('Remove admin error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to remove admin'
    });
  }
});

export default router;