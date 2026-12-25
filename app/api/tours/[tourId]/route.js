import { getBookedDatesByTourId, getTour } from "@/app/_lib/data-service";

export async function GET(request, { params }) {
  const { tourId } = params;

  try {
    const [tour, bookedDates] = await Promise.all([
      getTour(tourId),
      getBookedDatesByTourId(tourId),
    ]);

    return Response.json({ tour, bookedDates });
  } catch {
    return Response.json({ message: "Tour Trip not found", status: 404 } );
  }
}

// export async function POST() {}
// export async function PUT() {}
// export async function PATCH() {}
// export async function DELETE() {}
// export async function ADD() {}
// export async function OPTIONS() {}
