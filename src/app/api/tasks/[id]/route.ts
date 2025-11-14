import { NextResponse } from "next/server";
import { db } from "@/services/firebase";
import {
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

// GET single task
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const taskRef = doc(db, "tasks", params.id);
    const taskDoc = await getDoc(taskRef);

    if (!taskDoc.exists()) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    const data = taskDoc.data();
    const task = {
      id: taskDoc.id,
      projectId: data.projectId,
      title: data.title,
      status: data.status,
      dueDate: data.dueDate || null,
      userId: data.userId,
      createdAt: data.createdAt
        ? (data.createdAt as Timestamp).toDate().toISOString()
        : new Date().toISOString(),
      updatedAt: data.updatedAt
        ? (data.updatedAt as Timestamp).toDate().toISOString()
        : new Date().toISOString(),
    };

    return NextResponse.json({ task }, { status: 200 });
  } catch (error) {
    console.error("Error fetching task:", error);
    return NextResponse.json(
      { error: "Failed to fetch task" },
      { status: 500 }
    );
  }
}

// PUT update task
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { title, status, dueDate } = await request.json();

    const taskRef = doc(db, "tasks", params.id);
    const taskDoc = await getDoc(taskRef);

    if (!taskDoc.exists()) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    const updateData: any = {
      updatedAt: serverTimestamp(),
    };

    if (title !== undefined) updateData.title = title;
    if (status !== undefined) updateData.status = status;
    if (dueDate !== undefined) updateData.dueDate = dueDate;

    await updateDoc(taskRef, updateData);

    const updatedTask = {
      id: params.id,
      ...taskDoc.data(),
      ...updateData,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      { message: "Task updated successfully", task: updatedTask },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating task:", error);
    return NextResponse.json(
      { error: "Failed to update task" },
      { status: 500 }
    );
  }
}

// DELETE task
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const taskRef = doc(db, "tasks", params.id);
    const taskDoc = await getDoc(taskRef);

    if (!taskDoc.exists()) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    await deleteDoc(taskRef);

    return NextResponse.json(
      { message: "Task deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting task:", error);
    return NextResponse.json(
      { error: "Failed to delete task" },
      { status: 500 }
    );
  }
}
