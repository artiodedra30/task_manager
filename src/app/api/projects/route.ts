import { NextResponse } from "next/server";
import { db } from "@/services/firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const projectsRef = collection(db, "projects");
    const q = query(projectsRef, where("userId", "==", userId));
    const querySnapshot = await getDocs(q);

    const projects = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        description: data.description,
        userId: data.userId,
        createdAt: data.createdAt
          ? (data.createdAt as Timestamp).toDate().toISOString()
          : new Date().toISOString(),
        updatedAt: data.updatedAt
          ? (data.updatedAt as Timestamp).toDate().toISOString()
          : new Date().toISOString(),
      };
    });

    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { name, description, userId } = await request.json();

    if (!name || !userId) {
      return NextResponse.json(
        { error: "Name and userId are required" },
        { status: 400 }
      );
    }

    const projectsRef = collection(db, "projects");
    const docRef = await addDoc(projectsRef, {
      name,
      description: description || "",
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const project = {
      id: docRef.id,
      name,
      description: description || "",
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      { message: "Project created successfully", project },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
