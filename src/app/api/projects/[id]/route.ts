import { NextResponse } from "next/server";
import { db } from "@/services/firebase";
import {
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

// GET single project
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const projectRef = doc(db, "projects", params.id);
    const projectDoc = await getDoc(projectRef);

    if (!projectDoc.exists()) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const data = projectDoc.data();
    const project = {
      id: projectDoc.id,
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

    return NextResponse.json({ project }, { status: 200 });
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

// PUT update project
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { name, description } = await request.json();

    const projectRef = doc(db, "projects", params.id);
    const projectDoc = await getDoc(projectRef);

    if (!projectDoc.exists()) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const updateData: any = {
      updatedAt: serverTimestamp(),
    };

    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;

    await updateDoc(projectRef, updateData);

    const updatedProject = {
      id: params.id,
      ...projectDoc.data(),
      ...updateData,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      { message: "Project updated successfully", project: updatedProject },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

// DELETE project
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const projectRef = doc(db, "projects", params.id);
    const projectDoc = await getDoc(projectRef);

    if (!projectDoc.exists()) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Delete all tasks associated with this project (cascade delete)
    const tasksQuery = query(
      collection(db, "tasks"),
      where("projectId", "==", params.id)
    );
    const tasksSnapshot = await getDocs(tasksQuery);

    // Delete all tasks in parallel
    const deleteTaskPromises = tasksSnapshot.docs.map((taskDoc) =>
      deleteDoc(doc(db, "tasks", taskDoc.id))
    );
    await Promise.all(deleteTaskPromises);

    // Delete the project
    await deleteDoc(projectRef);

    return NextResponse.json(
      {
        message: "Project deleted successfully",
        deletedTasksCount: tasksSnapshot.size,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
