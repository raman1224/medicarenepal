// // src/controllers/blood.controller.ts
// import { Request, Response } from 'express';
// import BloodRequest from '../models/BloodRequest';
// import User from '../models/User';

// export const getBloodRequests = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { bloodGroup, urgency, province, page = 1, limit = 10 } = req.query;

//     const query: any = { status: 'Pending' };

//     if (bloodGroup) query.bloodGroup = bloodGroup;
//     if (urgency) query.urgency = urgency;
//     if (province) query['location.province'] = province;

//     const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
//     const requests = await BloodRequest.find(query)
//       .populate('patient', 'name avatar')
//       .populate('hospital', 'name address')
//       .sort({ urgency: -1, createdAt: -1 })
//       .skip(skip)
//       .limit(parseInt(limit as string));

//     const total = await BloodRequest.countDocuments(query);

//     res.status(200).json({
//       success: true,
//       count: requests.length,
//       total,
//       data: requests,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const createBloodRequest = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const userId = req.user?.id;
//     const requestData = {
//       ...req.body,
//       patient: userId,
//       status: 'Pending',
//     };

//     const bloodRequest = await BloodRequest.create(requestData);

//     // Notify nearby donors (you can implement push notifications here)
//     // For now, we'll just return the created request

//     res.status(201).json({
//       success: true,
//       data: bloodRequest,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const getBloodRequestById = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const request = await BloodRequest.findById(req.params.id)
//       .populate('patient', 'name avatar phone')
//       .populate('hospital', 'name address contact')
//       .populate('donors', 'name phone bloodGroup');

//     if (!request) {
//       res.status(404).json({
//         success: false,
//         message: 'Blood request not found',
//       });
//       return;
//     }

//     res.status(200).json({
//       success: true,
//       data: request,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const updateBloodRequest = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const request = await BloodRequest.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     );

//     if (!request) {
//       res.status(404).json({
//         success: false,
//         message: 'Blood request not found',
//       });
//       return;
//     }

//     res.status(200).json({
//       success: true,
//       data: request,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const deleteBloodRequest = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const request = await BloodRequest.findById(req.params.id);

//     if (!request) {
//       res.status(404).json({
//         success: false,
//         message: 'Blood request not found',
//       });
//       return;
//     }

//     // Check if user owns the request
//     if (request.patient.toString() !== req.user?.id) {
//       res.status(403).json({
//         success: false,
//         message: 'Not authorized to delete this request',
//       });
//       return;
//     }

//     await request.deleteOne();

//     res.status(200).json({
//       success: true,
//       message: 'Blood request deleted',
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const getDonors = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { bloodGroup, location } = req.query;

//     const query: any = { 
//       role: 'donor',
//       bloodGroup: { $exists: true },
//     };

//     if (bloodGroup) query.bloodGroup = bloodGroup;
//     if (location) query['location.province'] = location;

//     const donors = await User.find(query)
//       .select('name email phone bloodGroup location avatar')
//       .limit(50);

//     res.status(200).json({
//       success: true,
//       count: donors.length,
//       data: donors,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const registerAsDonor = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const userId = req.user?.id;

//     const user = await User.findByIdAndUpdate(
//       userId,
//       {
//         role: 'donor',
//         bloodGroup: req.body.bloodGroup,
//         lastDonation: req.body.lastDonation,
//         donorAvailable: req.body.available || true,
//       },
//       { new: true }
//     );

//     if (!user) {
//       res.status(404).json({
//         success: false,
//         message: 'User not found',
//       });
//       return;
//     }

//     res.status(200).json({
//       success: true,
//       data: user,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const updateDonorStatus = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const userId = req.user?.id;

//     const user = await User.findByIdAndUpdate(
//       userId,
//       { donorAvailable: req.body.available },
//       { new: true }
//     );

//     res.status(200).json({
//       success: true,
//       data: user,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const getDonorStatistics = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const totalDonors = await User.countDocuments({ role: 'donor' });
//     const availableDonors = await User.countDocuments({ 
//       role: 'donor', 
//       donorAvailable: true 
//     });
    
//     const bloodGroups = await User.aggregate([
//       { $match: { role: 'donor', bloodGroup: { $exists: true } } },
//       { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
//     ]);

//     res.status(200).json({
//       success: true,
//       data: {
//         totalDonors,
//         availableDonors,
//         bloodGroups,
//       },
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };

// export const matchDonorsToRequest = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const requestId = req.params.id;
//     const bloodRequest = await BloodRequest.findById(requestId);

//     if (!bloodRequest) {
//       res.status(404).json({
//         success: false,
//         message: 'Blood request not found',
//       });
//       return;
//     }

//     // Find matching donors
//     const matchingDonors = await User.find({
//       role: 'donor',
//       bloodGroup: bloodRequest.bloodGroup,
//       donorAvailable: true,
//       'location.province': bloodRequest.location.province,
//     })
//     .select('name phone email location')
//     .limit(10);

//     res.status(200).json({
//       success: true,
//       data: {
//         request: bloodRequest,
//         matchingDonors,
//         matchCount: matchingDonors.length,
//       },
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//     });
//   }
// };
import { Request, Response } from 'express';
import BloodRequest from '../models/BloodRequest';
import User from '../models/User';

export const getBloodRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const { bloodGroup, urgency, province, page = 1, limit = 10 } = req.query;

    const query: any = { status: 'Pending' };

    if (bloodGroup) query.bloodGroup = bloodGroup;
    if (urgency) query.urgency = urgency;
    if (province) query['location.province'] = province;

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    const requests = await BloodRequest.find(query)
      .populate('patient', 'name avatar')
      .populate('hospital', 'name address')
      .sort({ urgency: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit as string));

    const total = await BloodRequest.countDocuments(query);

    res.status(200).json({
      success: true,
      count: requests.length,
      total,
      data: requests,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const createBloodRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.id; // FIXED: Use type assertion
    const requestData = {
      ...req.body,
      patient: userId,
      status: 'Pending',
    };

    const bloodRequest = await BloodRequest.create(requestData);

    res.status(201).json({
      success: true,
      data: bloodRequest,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const getBloodRequestById = async (req: Request, res: Response): Promise<void> => {
  try {
    const request = await BloodRequest.findById(req.params.id)
      .populate('patient', 'name avatar phone')
      .populate('hospital', 'name address contact')
      .populate('donors', 'name phone bloodGroup');

    if (!request) {
      res.status(404).json({
        success: false,
        message: 'Blood request not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: request,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const updateBloodRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const request = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!request) {
      res.status(404).json({
        success: false,
        message: 'Blood request not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: request,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const deleteBloodRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const request = await BloodRequest.findById(req.params.id);

    if (!request) {
      res.status(404).json({
        success: false,
        message: 'Blood request not found',
      });
      return;
    }

    // Check if user owns the request - FIXED
    const userId = (req as any).user?.id;
    if (request.patient.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: 'Not authorized to delete this request',
      });
      return;
    }

    await request.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Blood request deleted',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const getDonors = async (req: Request, res: Response): Promise<void> => {
  try {
    const { bloodGroup, location } = req.query;

    const query: any = { 
      role: 'donor',
      bloodGroup: { $exists: true },
    };

    if (bloodGroup) query.bloodGroup = bloodGroup;
    if (location) query['location.province'] = location;

    const donors = await User.find(query)
      .select('name email phone bloodGroup location avatar')
      .limit(50);

    res.status(200).json({
      success: true,
      count: donors.length,
      data: donors,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const registerAsDonor = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.id; // FIXED

    const user = await User.findByIdAndUpdate(
      userId,
      {
        role: 'donor',
        bloodGroup: req.body.bloodGroup,
        lastDonation: req.body.lastDonation,
        donorAvailable: req.body.available || true,
      },
      { new: true }
    );

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const updateDonorStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.id; // FIXED

    const user = await User.findByIdAndUpdate(
      userId,
      { donorAvailable: req.body.available },
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const getDonorStatistics = async (req: Request, res: Response): Promise<void> => {
  try {
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const availableDonors = await User.countDocuments({ 
      role: 'donor', 
      donorAvailable: true 
    });
    
    const bloodGroups = await User.aggregate([
      { $match: { role: 'donor', bloodGroup: { $exists: true } } },
      { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalDonors,
        availableDonors,
        bloodGroups,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const matchDonorsToRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const requestId = req.params.id;
    const bloodRequest = await BloodRequest.findById(requestId);

    if (!bloodRequest) {
      res.status(404).json({
        success: false,
        message: 'Blood request not found',
      });
      return;
    }

    // Find matching donors
    const matchingDonors = await User.find({
      role: 'donor',
      bloodGroup: bloodRequest.bloodGroup,
      donorAvailable: true,
      'location.province': bloodRequest.location.province,
    })
    .select('name phone email location')
    .limit(10);

    res.status(200).json({
      success: true,
      data: {
        request: bloodRequest,
        matchingDonors,
        matchCount: matchingDonors.length,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};