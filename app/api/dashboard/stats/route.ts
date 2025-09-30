import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Vehicle from '@/models/Vehicle';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const stats = await Vehicle.aggregate([
      {
        $facet: {
          totalVehicles: [{ $count: 'count' }],
          availableVehicles: [
            { $match: { status: 'available' } },
            { $count: 'count' },
          ],
          soldVehicles: [
            { $match: { status: 'sold' } },
            { $count: 'count' },
          ],
          featuredVehicles: [
            { $match: { isFeatured: true } },
            { $count: 'count' },
          ],
          totalValue: [
            { $match: { status: 'available' } },
            { $group: { _id: null, total: { $sum: '$price' } } },
          ],
          totalViews: [
            { $group: { _id: null, total: { $sum: '$views' } } },
          ],
          totalInquiries: [
            { $group: { _id: null, total: { $sum: '$inquiries' } } },
          ],
          brandDistribution: [
            { $group: { _id: '$brand', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 10 },
          ],
          recentVehicles: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            {
              $project: {
                title: 1,
                brand: 1,
                price: 1,
                status: 1,
                createdAt: 1,
              },
            },
          ],
        },
      },
    ]);

    const data = stats[0];

    return NextResponse.json({
      success: true,
      data: {
        totalVehicles: data.totalVehicles[0]?.count || 0,
        availableVehicles: data.availableVehicles[0]?.count || 0,
        soldVehicles: data.soldVehicles[0]?.count || 0,
        featuredVehicles: data.featuredVehicles[0]?.count || 0,
        totalValue: data.totalValue[0]?.total || 0,
        totalViews: data.totalViews[0]?.total || 0,
        totalInquiries: data.totalInquiries[0]?.total || 0,
        brandDistribution: data.brandDistribution,
        recentVehicles: data.recentVehicles,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
