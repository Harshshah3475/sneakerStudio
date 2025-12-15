import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Design from "@/models/Design";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const designId = searchParams.get("designId");

    if (designId) {
        // Fetch single design
        await connectDB();
        const design = await Design.findById(designId);
        if (!design) {
            return NextResponse.json({ error: "Design not found" }, { status: 404 });
        }
        return NextResponse.json(design);
    }

    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    await connectDB();
    const designs = await Design.find({ userId }).sort({ createdAt: -1 });

    return NextResponse.json(designs);
  } catch (error) {
    console.error("Error fetching designs:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, productId, customizations, previewImage, text, tags } = body;

    if (!userId || !productId || !customizations) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectDB();

    const newDesign = await Design.create({
      userId,
      productId,
      customizations,
      previewImage,
      text,
      tags,
    });

    return NextResponse.json(newDesign, { status: 201 });
  } catch (error) {
    console.error("Error creating design:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { designId, customizations, text, tags, previewImage } = body;

    if (!designId) {
        return NextResponse.json({ error: "Missing designId" }, { status: 400 });
    }

    await connectDB();
    const updatedDesign = await Design.findByIdAndUpdate(
        designId,
        { customizations, text, tags, previewImage },
        { new: true }
    );

    if (!updatedDesign) {
        return NextResponse.json({ error: "Design not found" }, { status: 404 });
    }

    return NextResponse.json(updatedDesign);
  } catch (error) {
    console.error("Error updating design:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const designId = searchParams.get("designId");

        if (!designId) {
            return NextResponse.json({ error: "Missing designId" }, { status: 400 });
        }

        await connectDB();
        const deletedDesign = await Design.findByIdAndDelete(designId);

        if (!deletedDesign) {
            return NextResponse.json({ error: "Design not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Design deleted" });
    } catch (error) {
      console.error("Error deleting design:", error);
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
