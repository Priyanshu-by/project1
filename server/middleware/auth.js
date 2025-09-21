import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Admin } from '../models/Admin.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    let user = null;
    if (decoded.type === 'user') {
      user = await User.findById(decoded.id).select('-password');
    } else if (decoded.type === 'admin') {
      user = await Admin.findById(decoded.id).select('-password');
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token is not valid.'
      });
    }

  req.user = user;
  req.userType = decoded.type;
  console.log('Authenticated user:', user);
  console.log('User type:', decoded.type);
  next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Token is not valid.'
    });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    console.log('Authorize middleware:', {
      user: req.user,
      userType: req.userType,
      requiredRoles: roles
    });
    if (req.userType === 'user' && !roles.includes('user')) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.'
      });
    }

    if (req.userType === 'admin') {
      if (!roles.includes('admin')) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. Insufficient permissions.'
        });
      }

      // Check for super admin specific routes
      if (roles.includes('superadmin') && req.user.role !== 'main') {
        return res.status(403).json({
          success: false,
          message: 'Access denied. Super admin privileges required.'
        });
      }
    }

    next();
  };
};